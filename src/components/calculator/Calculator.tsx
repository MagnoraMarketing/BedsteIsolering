"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, Check, CheckCircle2, Database, Home, Info, Leaf, Loader2, Lock, PencilLine, Ruler, ShieldCheck, Sparkles, Users,
} from "lucide-react";
import { AddressAutocomplete } from "./AddressAutocomplete";
import { saveBookingPrefill } from "@/lib/booking/prefill";
import { EnergyLabelCard } from "./EnergyLabelCard";
import type { EnergyLabelData } from "@/lib/energylabel/types";
import { BuildingSketch } from "./BuildingSketch";
import { calculate, type CalcInput, type WallType } from "@/lib/pricing/engine";
import { defaultPricing, type PricingConfig, type ServiceKey } from "@/lib/pricing/config";
import type { AddressSuggestion, BbrLookupResult, BuildingData } from "@/lib/bbr/types";
import type { Assessment } from "@/lib/bbr/assessment";
import { HOUSING_LABELS, WALL_MATERIAL_CODES, type HeatSource, type HousingCategory } from "@/lib/bbr/codes";
import { track } from "@/lib/track";
import { site } from "@/config/site";

type Step = 1 | 2 | 3 | 4 | 5;
const STEPS = ["Adresse", "Din bolig", "Løsning", "Detaljer", "Din pris"];

const kr = (n: number) => `${Math.round(n).toLocaleString("da-DK")} kr.`;
const HEAT_LABELS: Record<HeatSource, string> = { fjernvarme: "Fjernvarme", naturgas: "Naturgas", olie: "Olie", el: "Elvarme (direkte)", varmepumpe: "Varmepumpe", biobraendsel: "Træpiller/biobrændsel" };
const WALL_OPTIONS: { key: WallType; title: string; text: string }[] = [
  { key: "hulmur", title: "Hulmur", text: "Muret ydervæg med hulrum mellem for- og bagmur" },
  { key: "massiv", title: "Massiv mur", text: "Massivt murværk eller bindingsværk uden hulrum" },
  { key: "trae", title: "Træbeklædning", text: "Træ- eller pladefacade (let ydervæg)" },
  { key: "ukendt", title: "Ved ikke", text: "Vi vurderer det ved besigtigelsen" },
];
const SERVICE_INFO: Record<ServiceKey, { title: string; text: string }> = {
  hulmur: { title: "Hulmursisolering", text: "Indblæsning af isolering i ydervæggens hulrum" },
  loft: { title: "Loftisolering", text: "Mere isolering over det øverste loft" },
  efterisolering: { title: "Efterisolering", text: "Ydervægge uden hulmur – udvendigt eller indvendigt" },
};

interface HouseForm {
  address: string;
  addressId?: string;
  postalCode?: string;
  city?: string;
  category: HousingCategory;
  livingArea: string;
  footprintArea: string;
  yearBuilt: string;
  floors: string;
  atticUtilized: boolean;
  heatSource: HeatSource | "";
  wallMaterialCode?: string | null;
  roofCode?: string | null;
  basement?: boolean;
}

const emptyHouse: HouseForm = { address: "", category: "parcelhus", livingArea: "", footprintArea: "", yearBuilt: "", floors: "1", atticUtilized: false, heatSource: "" };
const toNum = (s: string) => (s.trim() === "" || isNaN(Number(s)) ? null : Number(s));

function houseFromBbr(b: BuildingData, a: AddressSuggestion): HouseForm {
  return {
    address: a.text,
    addressId: a.id,
    postalCode: a.postalCode,
    city: a.city,
    category: b.category === "andet" ? "parcelhus" : b.category,
    livingArea: b.livingArea ? String(b.livingArea) : "",
    footprintArea: b.footprintArea ? String(b.footprintArea) : b.totalArea && !b.atticUtilizedArea ? String(b.totalArea) : "",
    yearBuilt: b.yearBuilt ? String(b.yearBuilt) : "",
    floors: b.floors ? String(b.floors) : "1",
    atticUtilized: !!(b.atticUtilizedArea && b.atticUtilizedArea > 0),
    heatSource: b.heatSource ?? "",
    wallMaterialCode: b.wallMaterialCode,
    roofCode: b.roofCode,
    basement: !!(b.basementArea && b.basementArea > 0),
  };
}

export function Calculator({ embedded = false, sourcePath }: { embedded?: boolean; sourcePath?: string }) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [cfg, setCfg] = useState<PricingConfig>(defaultPricing);
  const [step, setStep] = useState<Step>(1);
  const [loadingBbr, setLoadingBbr] = useState(false);
  const [bbr, setBbr] = useState<(BbrLookupResult & { assessment: Assessment | null; imageAvailable: boolean }) | null>(null);
  const [house, setHouse] = useState<HouseForm>(emptyHouse);
  const [manual, setManual] = useState(false);
  const [services, setServices] = useState<ServiceKey[]>(["hulmur"]);
  const [wallType, setWallType] = useState<WallType>("ukendt");
  const [adults, setAdults] = useState(2);
  const [useThickness, setUseThickness] = useState(false);
  const [thickness, setThickness] = useState<Record<ServiceKey, number>>({ ...defaultPricing.thickness.defaultMm });
  const [wallOverride, setWallOverride] = useState("");
  const [atticOverride, setAtticOverride] = useState("");
  const [imgOk, setImgOk] = useState(true);
  const [energyLabel, setEnergyLabel] = useState<EnergyLabelData | null>(null);
  const resultTracked = useRef(false);

  useEffect(() => {
    fetch("/api/pricing")
      .then((r) => r.json())
      .then((j) => {
        if (j.config) {
          setCfg(j.config);
          setThickness({ ...j.config.thickness.defaultMm });
        }
      })
      .catch(() => {});
  }, []);

  // Hero-feltet på forsiden kan sende en valgt adresse hertil
  useEffect(() => {
    const on = (e: Event) => {
      const a = (e as CustomEvent<AddressSuggestion>).detail;
      rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      selectAddress(a);
    };
    window.addEventListener("fi:address", on);
    return () => window.removeEventListener("fi:address", on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function go(s: Step) {
    setStep(s);
    if (!embedded) window.scrollTo({ top: 0, behavior: "smooth" });
    else rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function selectAddress(a: AddressSuggestion) {
    track("calculator_address_selected");
    setLoadingBbr(true);
    setManual(false);
    setImgOk(true);
    setEnergyLabel(null);
    // Energimærke hentes parallelt (vises kun, hvis Energistyrelsens service er sat op)
    fetch(`/api/energy-label?q=${encodeURIComponent(a.text)}`)
      .then((r) => r.json())
      .then((j) => {
        if (j.available && j.label) {
          setEnergyLabel(j.label);
          track("energy_label_found", { label: j.label.currentLabel });
        }
      })
      .catch(() => {});
    try {
      const res = await fetch(`/api/bbr?id=${encodeURIComponent(a.id)}`);
      const json = await res.json();
      setBbr(json);
      if (json.available && json.primary) {
        setHouse(houseFromBbr(json.primary, a));
        const guess: WallType = json.assessment?.wallGuess ?? "ukendt";
        setWallType(guess);
        setServices(guess === "massiv" || guess === "trae" ? ["efterisolering"] : ["hulmur"]);
        setUseThickness(guess === "ukendt");
      } else {
        setHouse({ ...emptyHouse, address: a.text, addressId: a.id, postalCode: a.postalCode, city: a.city });
        setManual(true);
        setUseThickness(true);
      }
    } catch {
      setBbr(null);
      setHouse({ ...emptyHouse, address: a.text, addressId: a.id, postalCode: a.postalCode, city: a.city });
      setManual(true);
      setUseThickness(true);
    } finally {
      setLoadingBbr(false);
      go(2);
    }
  }

  function startManual() {
    setBbr(null);
    setEnergyLabel(null);
    setHouse(emptyHouse);
    setManual(true);
    setUseThickness(true);
    go(2);
  }

  const primary = bbr?.available ? bbr.primary : undefined;
  const assessment = bbr?.assessment ?? null;
  const fromBbr = (v: unknown) => !!primary && v !== null && v !== undefined && v !== "";
  const wallServices = services.some((s) => s !== "loft");
  // Tykkelse vises automatisk, når BBR ikke kan bestemme væg/isolering
  const thicknessRelevant = manual || !primary || wallType === "ukendt" || !house.yearBuilt;

  const input: CalcInput = useMemo(
    () => ({
      services,
      wallType: wallServices ? wallType : "ukendt",
      category: house.category,
      yearBuilt: toNum(house.yearBuilt),
      floors: toNum(house.floors) ?? 1,
      footprintArea: toNum(house.footprintArea),
      livingArea: toNum(house.livingArea),
      atticUtilized: house.atticUtilized,
      wallAreaOverride: toNum(wallOverride),
      atticAreaOverride: toNum(atticOverride),
      heatSource: house.heatSource || null,
      adults,
      thicknessMm: useThickness ? (Object.fromEntries(services.map((s) => [s, thickness[s]])) as Partial<Record<ServiceKey, number>>) : undefined,
    }),
    [services, wallType, wallServices, house, wallOverride, atticOverride, adults, useThickness, thickness],
  );
  const result = useMemo(() => calculate(cfg, input), [cfg, input]);

  const houseValid = !!(toNum(house.livingArea) || toNum(house.footprintArea)) && !!house.address.trim();

  useEffect(() => {
    if (step === 5 && !resultTracked.current) {
      resultTracked.current = true;
      track("calculator_result", { services: services.join(","), value: result.totalMid });
    }
  }, [step, services, result.totalMid]);

  const set = <K extends keyof HouseForm>(k: K, v: HouseForm[K]) => setHouse((h) => ({ ...h, [k]: v }));

  return (
    <div ref={rootRef} className="scroll-mt-24">
      {/* Fremdrift */}
      <ol className="mb-6 flex items-center gap-1.5 overflow-x-auto pb-1" aria-label="Trin i beregneren">
        {STEPS.map((label, i) => {
          const n = (i + 1) as Step;
          const done = n < step;
          const cur = n === step;
          return (
            <li key={label} className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                disabled={!done}
                onClick={() => done && go(n)}
                aria-current={cur ? "step" : undefined}
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition ${cur ? "bg-forest-800 text-white" : done ? "bg-forest-100 text-forest-800 hover:bg-forest-200" : "bg-white text-stone-700/60 ring-1 ring-forest-900/10"}`}
              >
                <span className={`grid h-5 w-5 place-items-center rounded-full text-[11px] ${cur ? "bg-white/20" : done ? "bg-forest-700 text-white" : "bg-sand-100"}`}>{done ? <Check size={12} /> : n}</span>
                {label}
              </button>
              {i < STEPS.length - 1 && <span className="h-px w-4 bg-forest-900/15" aria-hidden />}
            </li>
          );
        })}
      </ol>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="card p-6 md:p-9">
          {/* TRIN 1 – adresse */}
          {step === 1 && (
            <div className="animate-fade-up">
              <h3 className="text-2xl text-forest-900 md:text-3xl">Hvor ligger boligen?</h3>
              <p className="mt-2 text-stone-700">Vi henter boligens oplysninger fra BBR (Bygnings- og Boligregistret), så du ikke skal gætte på kvadratmeter.</p>
              <div className="mt-6">
                <AddressAutocomplete onSelect={selectAddress} onFocusStart={() => track("calculator_start")} buttonLabel="Find bolig" />
              </div>
              {loadingBbr && (
                <p className="mt-5 inline-flex items-center gap-2 text-forest-700"><Loader2 className="animate-spin" size={18} /> Henter BBR-oplysninger…</p>
              )}
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-stone-700">
                <span className="inline-flex items-center gap-1.5"><Database size={15} className="text-forest-500" /> Officielle BBR-data</span>
                <span className="inline-flex items-center gap-1.5"><Lock size={15} className="text-forest-500" /> Ingen login</span>
                <span className="inline-flex items-center gap-1.5"><ShieldCheck size={15} className="text-forest-500" /> Uforpligtende</span>
              </div>
              <button type="button" onClick={startManual} className="mt-6 text-sm font-medium text-forest-700 underline decoration-forest-300 underline-offset-4 hover:decoration-forest-700">
                Kan du ikke finde adressen? Udfyld oplysningerne manuelt
              </button>
            </div>
          )}

          {/* TRIN 2 – bolig */}
          {step === 2 && (
            <div className="animate-fade-up">
              <h3 className="text-2xl text-forest-900 md:text-3xl">{manual ? "Fortæl os om boligen" : "Stemmer oplysningerne?"}</h3>
              {primary ? (
                <p className="mt-2 text-stone-700">Vi har fundet din bolig i BBR. Ret gerne felterne, hvis du ved bedre – BBR er ikke altid opdateret.</p>
              ) : (
                <div className="mt-3 flex gap-3 rounded-2xl bg-sand-100 p-4 text-sm text-stone-700">
                  <Info size={18} className="mt-0.5 shrink-0 text-clay-600" />
                  <p>
                    {bbr?.reason === "not_found"
                      ? "BBR har ingen boligoplysninger på adressen. Udfyld felterne herunder – så beregner vi alligevel en vejledende pris."
                      : bbr?.reason === "quota" || bbr?.reason === "error"
                        ? "Vi kunne ikke hente BBR-data lige nu. Udfyld felterne herunder – så beregner vi alligevel en vejledende pris."
                        : "Udfyld felterne herunder, så beregner vi en vejledende pris."}
                  </p>
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="c-address">Adresse</label>
                  <input id="c-address" className="input" value={house.address} onChange={(e) => set("address", e.target.value)} readOnly={!!primary} placeholder="Vej, nr., postnr. og by" />
                </div>
                <Field label="Boligtype" bbr={fromBbr(primary?.usageCode)}>
                  <select className="input" value={house.category} onChange={(e) => set("category", e.target.value as HousingCategory)}>
                    {(Object.keys(HOUSING_LABELS) as HousingCategory[]).filter((k) => k !== "andet").map((k) => (
                      <option key={k} value={k}>{HOUSING_LABELS[k]}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Byggeår" bbr={fromBbr(primary?.yearBuilt)}>
                  <input className="input" inputMode="numeric" value={house.yearBuilt} onChange={(e) => set("yearBuilt", e.target.value.replace(/\D/g, "").slice(0, 4))} placeholder="fx 1965" />
                </Field>
                <Field label="Boligareal (m²)" bbr={fromBbr(primary?.livingArea)}>
                  <input className="input" inputMode="numeric" value={house.livingArea} onChange={(e) => set("livingArea", e.target.value.replace(/[^\d]/g, ""))} placeholder="fx 130" />
                </Field>
                <Field label="Bebygget areal / grundplan (m²)" bbr={fromBbr(primary?.footprintArea)} hint="Husets fodaftryk. Kendes det ikke, beregnes det ud fra boligarealet.">
                  <input className="input" inputMode="numeric" value={house.footprintArea} onChange={(e) => set("footprintArea", e.target.value.replace(/[^\d]/g, ""))} placeholder="fx 130" />
                </Field>
                <Field label="Antal etager (uden kælder og tagetage)" bbr={fromBbr(primary?.floors)}>
                  <select className="input" value={house.floors} onChange={(e) => set("floors", e.target.value)}>
                    {[1, 2, 3].map((n) => <option key={n} value={n}>{n}</option>)}
                  </select>
                </Field>
                <Field label="Varmekilde" bbr={fromBbr(primary?.heatSource)}>
                  <select className="input" value={house.heatSource} onChange={(e) => set("heatSource", e.target.value as HeatSource)}>
                    <option value="">Ved ikke</option>
                    {(Object.keys(HEAT_LABELS) as HeatSource[]).map((k) => <option key={k} value={k}>{HEAT_LABELS[k]}</option>)}
                  </select>
                </Field>
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-forest-900/10 bg-sand-50 px-4 py-3 sm:col-span-2">
                  <input type="checkbox" className="h-4 w-4 accent-forest-700" checked={house.atticUtilized} onChange={(e) => set("atticUtilized", e.target.checked)} />
                  <span className="text-[15px] text-forest-900">Tagetagen er udnyttet (værelser på 1. sal under taget)</span>
                  {primary && primary.atticUtilizedArea ? <BbrChip /> : null}
                </label>
              </div>

              {primary && (
                <dl className="mt-6 grid gap-x-6 gap-y-2 rounded-2xl bg-forest-50/70 p-5 text-sm sm:grid-cols-2">
                  <Row k="Ydervæg (BBR)" v={primary.wallMaterialText ?? "Ikke registreret"} />
                  <Row k="Tag (BBR)" v={primary.roofText ?? "Ikke registreret"} />
                  <Row k="Varmeinstallation" v={[primary.heatingText, primary.heatingMediumText].filter(Boolean).join(" · ") || "Ikke registreret"} />
                  <Row k="Om-/tilbygget" v={primary.yearRebuilt ? String(primary.yearRebuilt) : "–"} />
                  {assessment && <Row k="Sandsynlig hulmur" v={assessment.cavityInsulation} />}
                  {assessment && <Row k="Typisk loftisolering" v={assessment.atticInsulation} />}
                  {!!bbr?.others.length && <Row k="Øvrige bygninger" v={bbr.others.map((o) => o.usageText ?? "Bygning").join(", ")} />}
                </dl>
              )}
              {energyLabel && <EnergyLabelCard label={energyLabel} />}
              {assessment?.notes.length ? (
                <ul className="mt-4 space-y-2 text-sm text-stone-700">
                  {assessment.notes.map((n) => <li key={n} className="flex gap-2"><Info size={16} className="mt-0.5 shrink-0 text-forest-500" /> {n}</li>)}
                </ul>
              ) : null}

              <Nav onBack={() => go(1)} onNext={() => go(3)} nextDisabled={!houseValid} nextHint={!houseValid ? "Angiv adresse og boligareal for at fortsætte" : undefined} />
            </div>
          )}

          {/* TRIN 3 – løsning */}
          {step === 3 && (
            <div className="animate-fade-up">
              <h3 className="text-2xl text-forest-900 md:text-3xl">Hvad vil du gerne have isoleret?</h3>
              <p className="mt-2 text-stone-700">Vælg én eller flere løsninger. Vælger du flere, giver vi {cfg.discounts.comboPct} % kombirabat.</p>
              <div className="mt-6 grid gap-3">
                {(Object.keys(SERVICE_INFO) as ServiceKey[]).filter((k) => cfg.services[k].enabled).map((k) => {
                  const on = services.includes(k);
                  const notSuitable = k === "hulmur" && (wallType === "massiv" || wallType === "trae") && assessment?.wallConfidence !== "lav";
                  const recommended = energyLabel?.proposals.some((p) => p.service === k);
                  return (
                    <button
                      key={k}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setServices((s) => (on ? s.filter((x) => x !== k) : [...s, k]))}
                      className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition ${on ? "border-forest-600 bg-forest-50 ring-2 ring-forest-600/20" : "border-forest-900/10 bg-white hover:border-forest-400"}`}
                    >
                      <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border ${on ? "border-forest-700 bg-forest-700 text-white" : "border-forest-900/25"}`}>{on && <Check size={15} />}</span>
                      <span>
                        <span className="block text-[17px] font-semibold text-forest-900">{SERVICE_INFO[k].title}</span>
                        <span className="block text-sm text-stone-700">{SERVICE_INFO[k].text}</span>
                        {notSuitable && <span className="mt-1 block text-sm font-medium text-clay-700">BBR tyder på, at huset ikke har hulmur – se efterisolering.</span>}
                        {recommended && <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-2.5 py-0.5 text-xs font-semibold text-forest-800"><Leaf size={12} /> Anbefalet i husets energimærke</span>}
                      </span>
                    </button>
                  );
                })}
              </div>
              <Nav onBack={() => go(2)} onNext={() => go(4)} nextDisabled={!services.length} nextHint={!services.length ? "Vælg mindst én løsning" : undefined} />
            </div>
          )}

          {/* TRIN 4 – detaljer */}
          {step === 4 && (
            <div className="animate-fade-up space-y-8">
              {wallServices && (
                <section>
                  <h3 className="text-2xl text-forest-900 md:text-3xl">Hvilken type ydervæg har huset?</h3>
                  {assessment && primary && (
                    <p className="mt-2 flex gap-2 text-sm text-stone-700">
                      <Sparkles size={16} className="mt-0.5 shrink-0 text-clay-600" />
                      <span>
                        <strong className="text-forest-900">Vores vurdering ud fra BBR:</strong> {assessment.wallReason}
                        {assessment.wallGuess !== "ukendt" && <> (sikkerhed: {assessment.wallConfidence})</>}
                      </span>
                    </p>
                  )}
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {WALL_OPTIONS.map((o) => (
                      <button
                        key={o.key}
                        type="button"
                        aria-pressed={wallType === o.key}
                        onClick={() => {
                          setWallType(o.key);
                          if (o.key === "ukendt") setUseThickness(true);
                        }}
                        className={`rounded-2xl border p-4 text-left transition ${wallType === o.key ? "border-forest-600 bg-forest-50 ring-2 ring-forest-600/20" : "border-forest-900/10 hover:border-forest-400"}`}
                      >
                        <span className="flex items-center justify-between text-[16px] font-semibold text-forest-900">
                          {o.title}
                          {assessment?.wallGuess === o.key && primary && <span className="chip">Forslag fra BBR</span>}
                        </span>
                        <span className="mt-1 block text-sm text-stone-700">{o.text}</span>
                      </button>
                    ))}
                  </div>
                </section>
              )}

              <section>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="flex items-center gap-2 text-xl text-forest-900"><Ruler size={20} className="text-forest-500" /> Ønsket isoleringstykkelse</h3>
                  {!thicknessRelevant && (
                    <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-forest-800">
                      <input type="checkbox" className="h-4 w-4 accent-forest-700" checked={useThickness} onChange={(e) => setUseThickness(e.target.checked)} />
                      Angiv selv tykkelse
                    </label>
                  )}
                </div>
                {thicknessRelevant && !useThickness ? (
                  <button type="button" onClick={() => setUseThickness(true)} className="mt-2 text-sm font-medium text-forest-700 underline">Angiv ønsket tykkelse i mm</button>
                ) : null}
                {useThickness ? (
                  <>
                    <p className="mt-2 text-sm text-stone-700">
                      {thicknessRelevant ? "Vi kan ikke aflæse væg/isolering sikkert i BBR. " : ""}
                      Angiv den ønskede isoleringstykkelse – prisen beregnes ud fra {cfg.thickness.pricePerM2Per100mm} kr./m² pr. 100 mm.
                    </p>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      {services.map((s) => (
                        <div key={s}>
                          <label className="label" htmlFor={`t-${s}`}>{SERVICE_INFO[s].title} (mm)</label>
                          <div className="flex items-center gap-3">
                            <input
                              id={`t-${s}`}
                              type="range"
                              min={cfg.thickness.minMm}
                              max={s === "loft" ? cfg.thickness.maxMm : Math.min(300, cfg.thickness.maxMm)}
                              step={25}
                              value={thickness[s]}
                              onChange={(e) => setThickness((t) => ({ ...t, [s]: Number(e.target.value) }))}
                              className="flex-1 accent-forest-700"
                            />
                            <input
                              className="input !w-24 text-center"
                              inputMode="numeric"
                              aria-label={`${SERVICE_INFO[s].title} i mm`}
                              value={thickness[s]}
                              onChange={(e) => setThickness((t) => ({ ...t, [s]: Number(e.target.value.replace(/\D/g, "")) || 0 }))}
                            />
                          </div>
                          <p className="mt-1 text-xs text-stone-700/80">{s === "hulmur" ? "Hulrum er typisk 75–125 mm" : s === "loft" ? "Anbefalet 250–300 mm" : "Typisk 100–200 mm"}</p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  !thicknessRelevant && <p className="mt-2 text-sm text-stone-700">Vi bruger standardløsningen for din bolig. Du kan også selv angive tykkelsen.</p>
                )}
              </section>

              <section>
                <h3 className="flex items-center gap-2 text-xl text-forest-900"><Users size={20} className="text-forest-500" /> Antal voksne over 18 år i husstanden</h3>
                <p className="mt-1 text-sm text-stone-700">Bruges til at beregne jeres håndværkerfradrag ({kr(cfg.fradrag.maxPerAdult)} pr. voksen i {cfg.fradrag.year}).</p>
                <div className="mt-3 flex gap-2">
                  {[1, 2, 3, 4].map((n) => (
                    <button key={n} type="button" aria-pressed={adults === n} onClick={() => setAdults(n)} className={`h-12 w-14 rounded-xl border text-lg font-semibold transition ${adults === n ? "border-forest-700 bg-forest-800 text-white" : "border-forest-900/15 bg-white text-forest-900 hover:border-forest-400"}`}>
                      {n}{n === 4 ? "+" : ""}
                    </button>
                  ))}
                </div>
              </section>

              <details className="group rounded-2xl border border-forest-900/10 p-4">
                <summary className="flex cursor-pointer items-center gap-2 text-[15px] font-semibold text-forest-900"><PencilLine size={17} /> Kender du de præcise arealer? (valgfrit)</summary>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {wallServices && (
                    <div>
                      <label className="label" htmlFor="o-wall">Ydervæg ekskl. vinduer (m²)</label>
                      <input id="o-wall" className="input" inputMode="numeric" value={wallOverride} onChange={(e) => setWallOverride(e.target.value.replace(/\D/g, ""))} placeholder={`Estimeret: ${result.wallAreaM2}`} />
                    </div>
                  )}
                  {services.includes("loft") && (
                    <div>
                      <label className="label" htmlFor="o-attic">Loftareal (m²)</label>
                      <input id="o-attic" className="input" inputMode="numeric" value={atticOverride} onChange={(e) => setAtticOverride(e.target.value.replace(/\D/g, ""))} placeholder={`Estimeret: ${result.atticAreaM2}`} />
                    </div>
                  )}
                </div>
              </details>

              <Nav onBack={() => go(3)} onNext={() => go(5)} nextLabel="Beregn min pris" />
            </div>
          )}

          {/* TRIN 5 – resultat + lead */}
          {step === 5 && <ResultStep result={result} cfg={cfg} house={house} input={input} bbr={primary} onBack={() => go(4)} router={router} sourcePath={sourcePath} />}
        </div>

        {/* Sidepanel */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card overflow-hidden">
            <div className="relative aspect-[4/3] bg-forest-50">
              {bbr?.imageAvailable && primary?.lat && imgOk ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={`/api/house-image?lat=${primary.lat}&lon=${primary.lon}`} alt={`Billede af ${house.address}`} className="h-full w-full object-cover" onError={() => setImgOk(false)} />
              ) : (
                <BuildingSketch
                  floors={toNum(house.floors)}
                  wallCode={house.wallMaterialCode ?? (wallType === "trae" ? "5" : wallType === "hulmur" || wallType === "massiv" ? "1" : null)}
                  roofCode={house.roofCode}
                  atticUtilized={house.atticUtilized}
                  basement={house.basement}
                  focusWall={step >= 3 && wallServices}
                  focusAttic={step >= 3 && services.includes("loft")}
                />
              )}
              {primary && <span className="chip absolute left-3 top-3 bg-white/90 backdrop-blur"><Database size={12} /> BBR-data</span>}
            </div>
            <div className="p-5">
              <p className="flex items-center gap-2 text-sm font-semibold text-forest-900"><Home size={16} className="text-forest-500" /> {house.address || "Din bolig"}</p>
              {(house.livingArea || house.yearBuilt) && (
                <p className="mt-1 text-sm text-stone-700">
                  {[HOUSING_LABELS[house.category], house.livingArea && `${house.livingArea} m²`, house.yearBuilt && `opført ${house.yearBuilt}`, house.wallMaterialCode && WALL_MATERIAL_CODES[house.wallMaterialCode]?.toLowerCase()].filter(Boolean).join(" · ")}
                </p>
              )}
            </div>
          </div>
          <div className="rounded-3xl bg-forest-800 p-5 text-sm text-white/80">
            <p className="flex items-center gap-2 font-semibold text-white"><ShieldCheck size={16} /> Ærlig, vejledende pris</p>
            <p className="mt-1.5">Vi bruger kun officielle data og dine egne svar. Den endelige pris får du i et skriftligt tilbud efter en faglig vurdering.</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, bbr, hint, children }: { label: string; bbr?: boolean; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-forest-900">{label}</span>
        {bbr ? <BbrChip /> : null}
      </div>
      {children}
      {hint && <p className="mt-1 text-xs text-stone-700/75">{hint}</p>}
    </div>
  );
}

const BbrChip = () => <span className="chip !px-2 !py-0.5 text-[11px]"><Database size={11} /> BBR</span>;

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-forest-900/5 py-1.5 last:border-0">
      <dt className="text-stone-700/80">{k}</dt>
      <dd className="text-right font-medium text-forest-900">{v}</dd>
    </div>
  );
}

function Nav({ onBack, onNext, nextDisabled, nextLabel = "Fortsæt", nextHint }: { onBack?: () => void; onNext: () => void; nextDisabled?: boolean; nextLabel?: string; nextHint?: string }) {
  return (
    <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-forest-900/10 pt-6">
      {onBack ? <button type="button" onClick={onBack} className="btn-ghost !px-5"><ArrowLeft size={17} /> Tilbage</button> : <span />}
      <div className="flex items-center gap-3">
        {nextHint && <span className="hidden text-sm text-stone-700/70 sm:inline">{nextHint}</span>}
        <button type="button" onClick={onNext} disabled={nextDisabled} className="btn-primary">{nextLabel} <ArrowRight size={17} /></button>
      </div>
    </div>
  );
}

function ResultStep({
  result, cfg, house, input, bbr, onBack, router, sourcePath,
}: {
  result: ReturnType<typeof calculate>;
  cfg: PricingConfig;
  house: HouseForm;
  input: CalcInput;
  bbr?: BuildingData;
  onBack: () => void;
  router: ReturnType<typeof useRouter>;
  sourcePath?: string;
}) {
  const [form, setForm] = useState({ phone: "", email: "", marketing: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const startedAt = useRef(Date.now());
  const billable = result.lines.filter((l) => l.eligible && l.areaM2 > 0);
  const consentText = `Ja tak, ${site.name} må sende mig nyheder og gode råd om energiforbedring på e-mail. Samtykket kan altid trækkes tilbage.`;
  void cfg; // prisparametre bruges ikke længere i visningen – prisen sendes ikke til kunden på siden

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setErr(null);
    setErrors({});
    const utm = Object.fromEntries([...new URLSearchParams(window.location.search)].filter(([k]) => k.startsWith("utm_") || k === "gclid"));
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: form.phone,
          email: form.email,
          address: house.address || undefined,
          addressId: house.addressId,
          postalCode: house.postalCode,
          city: house.city,
          source: "beregner",
          pagePath: sourcePath ?? window.location.pathname,
          calc: input,
          bbrConfirmed: { ...house, bbrSource: bbr?.source, bbrBuildingId: bbr?.buildingId },
          marketingConsent: form.marketing,
          consentText: form.marketing ? consentText : undefined,
          utm: Object.keys(utm).length ? utm : undefined,
          website: form.website || undefined,
          startedAt: startedAt.current,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrors(json.fields ?? {});
        setErr(json.error ?? "Noget gik galt. Prøv igen.");
        return;
      }
      track("generate_lead", { source: "beregner", value: result.totalMid, services: input.services.join(",") });
      saveBookingPrefill({ leadId: json.id, email: form.email, phone: form.phone, address: house.address || undefined });
      router.push(`/tak?kilde=beregner`);
    } catch {
      setErr("Vi kunne ikke sende din forespørgsel. Tjek din forbindelse og prøv igen.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="animate-fade-up">
      <p className="eyebrow"><CheckCircle2 size={15} /> Din beregning er klar</p>
      <h3 className="mt-3 font-display text-3xl leading-tight text-forest-900 md:text-4xl">Hvor skal vi sende din pris hen?</h3>
      <p className="mt-2 text-stone-700">Vi har beregnet en vejledende pris ud fra BBR-data og dine svar. Indtast din e-mail og dit telefonnummer for at få den.</p>

      {/* Hvad der er beregnet – uden beløb */}
      <div className="mt-6 divide-y divide-forest-900/10 rounded-2xl border border-forest-900/10">
        {result.lines.map((l) => (
          <div key={l.key} className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="font-semibold text-forest-900">{l.label}</p>
              <p className="text-sm text-stone-700">
                {l.eligible ? `ca. ${l.areaM2} ${l.areaLabel}${l.thicknessMm ? ` · ${l.thicknessMm} mm` : ""}` : "Ikke mulig ud fra den valgte vægtype"}
              </p>
            </div>
            {l.eligible && l.areaM2 > 0 && (
              <span aria-hidden className="select-none rounded-lg bg-forest-50 px-3 py-1 font-semibold text-forest-900/70 blur-[5px]">000.000 kr.</span>
            )}
          </div>
        ))}
      </div>
      {billable.length > 0 && (
        <ul className="mt-4 grid gap-2 text-sm text-stone-700 sm:grid-cols-3">
          <li className="flex items-center gap-2"><Check size={16} className="text-forest-600" /> Pris inkl. moms</li>
          {result.fradrag.enabled && <li className="flex items-center gap-2"><Check size={16} className="text-forest-600" /> Håndværkerfradrag</li>}
          {result.savings.annualKr > 0 && <li className="flex items-center gap-2"><Check size={16} className="text-forest-600" /> Årlig besparelse</li>}
        </ul>
      )}

      {/* Leadformular */}
      <form onSubmit={submit} noValidate className="mt-8 rounded-3xl bg-sand-100/70 p-5 md:p-7">
        <p className="flex items-center gap-2 text-lg font-semibold text-forest-900"><Lock size={18} /> Få din pris</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Input id="l-email" label="E-mail" type="email" value={form.email} error={errors.email} autoComplete="email" onChange={(v) => setForm({ ...form, email: v })} />
          <Input id="l-phone" label="Telefon" type="tel" value={form.phone} error={errors.phone} autoComplete="tel" onChange={(v) => setForm({ ...form, phone: v })} />
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} className="hidden" aria-hidden />
        </div>
        <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-stone-700">
          <input type="checkbox" className="mt-0.5 h-4 w-4 accent-forest-700" checked={form.marketing} onChange={(e) => setForm({ ...form, marketing: e.target.checked })} />
          <span>{consentText}</span>
        </label>
        <p className="mt-3 text-xs text-stone-700/80">
          Vi bruger dine oplysninger og boligens BBR-data til at give dig en pris og kontakte dig om et tilbud. Vi videresælger aldrig dine data. Læs vores <Link href="/privatlivspolitik" className="underline">privatlivspolitik</Link>.
        </p>
        {err && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">{err}</p>}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={onBack} className="btn-ghost !px-5"><ArrowLeft size={17} /> Ret oplysninger</button>
          <button type="submit" disabled={sending} className="btn-primary">
            {sending ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={18} />} Send og få min pris
          </button>
        </div>
      </form>
    </div>
  );
}

function Input({ id, label, value, onChange, error, type = "text", autoComplete }: { id: string; label: string; value: string; onChange: (v: string) => void; error?: string; type?: string; autoComplete?: string }) {
  return (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <input id={id} type={type} required autoComplete={autoComplete} className={`input ${error ? "!border-red-400" : ""}`} value={value} onChange={(e) => onChange(e.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-e` : undefined} />
      {error && <p id={`${id}-e`} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}
