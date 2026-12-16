import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Calculator as CalcIcon, ClipboardCheck, FileText, Hammer, HandCoins, Handshake, Home, Leaf, MessagesSquare, Phone, Receipt, Ruler, ShieldCheck, Star, ThermometerSun, Wallet,
} from "lucide-react";
import { Calculator } from "@/components/calculator/Calculator";
import { ProjectsStrip } from "@/components/projects/ProjectsStrip";
import { SavingsCalculator } from "@/components/calculator/SavingsCalculator";
import { HeroAddress } from "@/components/home/HeroAddress";
import { ContactForm } from "@/components/forms/ContactForm";
import { Faq, faqSchema, type FaqItem } from "@/components/ui/Faq";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Visual } from "@/components/ui/Visual";
import { phoneHref, site } from "@/config/site";
import { trust } from "@/config/trust";
import { prisma } from "@/lib/db";
import { defaultPricing } from "@/lib/pricing/config";

export const revalidate = 600;

export const metadata: Metadata = {
  title: { absolute: `Hulmursisolering & loftisolering – beregn din pris | ${site.name}` },
  description: "Få et varmere hjem og spar på varmeregningen. Beregn en vejledende pris på hulmursisolering og loftisolering ud fra BBR-data om din bolig – inkl. håndværkerfradrag.",
  alternates: { canonical: "/" },
};

const solutions = [
  { href: "/hulmursisolering", title: "Hulmursisolering", text: "Indblæsning i ydervæggens hulrum. Typisk én dags arbejde og usynligt bagefter.", tag: "Mest populær" },
  { href: "/loftisolering", title: "Loftisolering", text: "Op til 300 mm på uudnyttede lofter – eller skunk og skråvægge ved udnyttet tagetage." },
  { href: "/efterisolering", title: "Efterisolering", text: "Massive mure, træhuse og lette facader. Løsninger der er fugtteknisk forsvarlige." },
  { href: "/isolering-af-aeldre-huse", title: "Ældre huse", text: "Murermestervillaer og huse fra før 1960 kræver respekt for konstruktionen." },
];

const why = [
  { icon: Home, title: "Dansk udført arbejde", text: "Vores egne folk udfører arbejdet – vi kender danske huse og byggeskik." },
  { icon: Ruler, title: "Faglighed før salg", text: "Boreprøve og vurdering før tilbud. Er huset ikke egnet, siger vi det." },
  { icon: Receipt, title: "Gennemsigtige tilbud", text: "Fast pris, materialer og arbejdsløn opgjort separat – klar til fradraget." },
  { icon: MessagesSquare, title: "Professionel rådgivning", text: "Vi forklarer muligheder og rækkefølge, så du investerer rigtigt." },
  { icon: FileText, title: "Dokumenteret arbejde", text: "Du får dokumentation for udført arbejde og de betingelser, der gælder." },
  { icon: Handshake, title: "Ordentlig kommunikation", text: "Aftalte tider holdes, og du ved altid, hvad der sker." },
  { icon: Wallet, title: "Fokus på din økonomi", text: "Vi anbefaler det, der giver mest for pengene – ikke det dyreste." },
];

const steps = [
  { icon: CalcIcon, title: "Beregn prisen", text: "Indtast adressen. Vi henter BBR-data og giver et vejledende prisinterval." },
  { icon: MessagesSquare, title: "Vi ringer dig op", text: "Vi gennemgår dine ønsker og aftaler en besigtigelse." },
  { icon: ClipboardCheck, title: "Besigtigelse", text: "Boreprøve, kamera i hulrummet og opmåling af huset." },
  { icon: FileText, title: "Skriftligt tilbud", text: "Fast pris med materialer og arbejdsløn – ingen skjulte tillæg." },
  { icon: Hammer, title: "Udførelse", text: "Typisk 1 dag. Vi rydder op og lukker borehuller i fugefarve." },
];

const faq: FaqItem[] = [
  { q: "Hvordan kan I beregne prisen ud fra min adresse?", a: "Vi slår adressen op i BBR (Bygnings- og Boligregistret) og henter bl.a. bebygget areal, etager, byggeår og ydervæggens materiale. Ud fra det estimerer vi vægareal og loftareal. Prisen er vejledende og bekræftes ved besigtigelse." },
  { q: "Er mit hus egnet til hulmursisolering?", a: "De fleste murede huse fra ca. 1930–1979 har en hulmur, der kan isoleres. Massive mure og træhuse kan ikke hulmursisoleres – her anbefaler vi andre løsninger. Beregneren giver et skøn, og vi bekræfter det med en boreprøve." },
  { q: "Hvor lang tid tager det?", a: "Hulmursisolering af et almindeligt parcelhus tager typisk én arbejdsdag. Loftisolering tager en halv til en hel dag." },
  { q: "Får jeg håndværkerfradrag?", a: `Ja, arbejdslønnen ved isolering er omfattet af den grønne del af håndværkerfradraget – i ${defaultPricing.fradrag.year} op til ${defaultPricing.fradrag.maxPerAdult.toLocaleString("da-DK")} kr. pr. voksen. Beregneren viser din pris før og efter fradrag.` },
  { q: "Koster besigtigelsen noget?", a: "Nej, besigtigelse og tilbud er gratis og uforpligtende." },
  { q: "Videresælger I mine oplysninger?", a: "Nej. Dine oplysninger bruges kun til at behandle din henvendelse og give dig et tilbud. Læs mere i vores privatlivspolitik." },
];

type ShownReview = { id: string; author: string; city: string | null; rating: number; text: string; source: string; sourceUrl: string | null; reviewDate: Date };

/** Anmeldelser kopieret ordret fra kundens Google-profil (kunde.json → google.anmeldelser). */
const googleReviews: ShownReview[] = site.google.anmeldelser.map((r, i) => ({
  id: `google-${i}`,
  author: r.forfatter,
  city: null,
  rating: r.bedoemmelse,
  text: r.tekst,
  source: r.kilde,
  sourceUrl: r.link ?? site.google.mapsUrl ?? null,
  reviewDate: new Date(r.dato.length === 7 ? `${r.dato}-01` : r.dato),
}));

async function getDbReviews(): Promise<ShownReview[]> {
  try {
    return await prisma.review.findMany({ where: { verified: true, published: true }, orderBy: { reviewDate: "desc" }, take: 6 });
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const reviews = [...googleReviews, ...(await getDbReviews())].slice(0, 6);
  const g = site.google;
  const tel = phoneHref();
  const f = defaultPricing.fradrag;

  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-cream">
        <div aria-hidden className="absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-forest-100/70 blur-3xl" />
        <div className="container-x relative grid grid-cols-1 items-center gap-12 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
          <div className="min-w-0 animate-fade-up">
            <p className="eyebrow"><Leaf size={14} /> Isolering af danske boliger</p>
            <h1 className="mt-4 text-[2.6rem] leading-[1.04] text-forest-900 sm:text-5xl lg:text-[4rem]">
              Få et varmere hjem – <em className="font-normal italic text-clay-600">og spar</em> på varmeregningen
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-700">
              Professionel isolering af danske boliger. Få et uforpligtende prisoverslag på din bolig, og find ud af, hvor meget du kan spare.
            </p>
            <div className="mt-8 max-w-xl">
              <HeroAddress />
              <p className="mt-3 text-sm text-stone-700/80">Vi henter boligens data fra BBR – svar på under et minut.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="#beregner" className="btn-dark">Beregn din isoleringspris <ArrowRight size={17} /></Link>
              <Link href="#tilbud" className="btn-ghost">Få et gratis og uforpligtende tilbud</Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-700">
              <li className="inline-flex items-center gap-1.5"><BadgeCheck size={16} className="text-forest-600" /> Gratis besigtigelse</li>
              <li className="inline-flex items-center gap-1.5"><BadgeCheck size={16} className="text-forest-600" /> Fast pris i tilbuddet</li>
              <li className="inline-flex items-center gap-1.5"><BadgeCheck size={16} className="text-forest-600" /> Håndværkerfradrag</li>
              {g.bedoemmelse && g.antalAnmeldelser && g.mapsUrl && (
                <li><a href={g.mapsUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 hover:underline"><Star size={16} className="text-clay-500" fill="currentColor" /> {g.bedoemmelse.toLocaleString("da-DK")} på Google ({g.antalAnmeldelser} anmeldelser)</a></li>
              )}
            </ul>
          </div>
          <div className="relative animate-fade-up [animation-delay:120ms]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2.25rem] shadow-lift">
              <Visual k="hero" priority />
            </div>
            <div className="absolute -bottom-6 left-4 hidden w-64 rounded-2xl bg-white p-4 shadow-lift sm:block md:-left-8">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-600"><ThermometerSun size={15} /> Typisk hus fra 1965</p>
              <p className="mt-1 font-display text-2xl text-forest-900">≈ 2.650 kWh/år</p>
              <p className="text-sm text-stone-700">mindre varmetab ved hulmursisolering af 100 m² ydervæg</p>
            </div>
            <div className="absolute -top-5 right-4 hidden rounded-2xl bg-forest-800 px-4 py-3 text-white shadow-lift sm:block">
              <p className="text-xs text-white/70">Håndværkerfradrag {f.year}</p>
              <p className="font-display text-xl">{f.maxPerAdult.toLocaleString("da-DK")} kr. pr. voksen</p>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO – derfor kan det betale sig */}
      <section className="bg-forest-50/70 py-16 md:py-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow">Derfor kan det betale sig</p>
            <h2 className="mt-3 text-4xl leading-tight text-forest-900 md:text-5xl">Hold på varmen – og på pengene</h2>
            <p className="mt-4 text-lg text-stone-700">Energipriserne stiger, og i mange huse siver varmen ud gennem vægge og loft. Med hulmurs- og loftisolering falder varmeregningen, du får håndværkerfradrag for arbejdslønnen, og indeklimaet bliver bedre.</p>
            <a href="#beregner" className="btn-primary mt-6">Beregn din pris <ArrowRight size={17} /></a>
          </Reveal>
          <Reveal delay={80}>
            {site.video ? (
              <video
                className="aspect-video w-full rounded-3xl bg-forest-900 shadow-xl"
                controls
                playsInline
                preload="metadata"
                poster={site.video.poster}
                aria-label="Video: derfor kan det betale sig at isolere"
              >
                <source src={site.video.mp4} type="video/mp4" />
              </video>
            ) : (
              <div className="relative aspect-video overflow-hidden rounded-3xl shadow-xl"><Visual k="besparelse" /></div>
            )}
          </Reveal>
        </div>
      </section>

      {/* 2. PRISBEREGNER */}
      <section id="beregner" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-x">
          <Reveal className="mb-10 max-w-3xl">
            <p className="eyebrow"><CalcIcon size={14} /> Prisberegner med BBR-opslag</p>
            <h2 className="mt-3 text-4xl leading-tight text-forest-900 md:text-5xl">Beregn din pris på under et minut</h2>
            <p className="mt-4 text-lg text-stone-700">Vi henter areal, etager, byggeår og ydervæg fra BBR. Du bekræfter eller retter – og får et vejledende prisinterval inkl. håndværkerfradrag og forventet besparelse.</p>
          </Reveal>
          <Calculator embedded sourcePath="/" />
        </div>
      </section>

      {/* 3. LØSNINGER */}
      <section className="bg-forest-950 py-16 text-white md:py-24">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow !text-forest-300">Vores isoleringsløsninger</p>
              <h2 className="mt-3 text-4xl leading-tight md:text-5xl">Den rigtige løsning til netop din bolig</h2>
            </div>
            <Link href="/energioptimering" className="btn border border-white/20 text-white hover:bg-white/10">Hvor skal jeg starte? <ArrowRight size={17} /></Link>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s, i) => (
              <Reveal key={s.href} delay={i * 80}>
                <Link href={s.href} className="group flex h-full flex-col rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/[0.1]">
                  <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-2xl bg-forest-50">
                    <Visual k={s.href === "/loftisolering" ? "loft" : s.href === "/hulmursisolering" ? "hulmur" : s.href === "/efterisolering" ? "efter" : "aeldre"} />
                  </div>
                  {s.tag && <span className="mb-2 w-fit rounded-full bg-clay-600 px-2.5 py-0.5 text-xs font-semibold">{s.tag}</span>}
                  <h3 className="text-2xl">{s.title}</h3>
                  <p className="mt-2 flex-1 text-white/70">{s.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-semibold text-clay-500">Læs mere <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HVORFOR */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Hvorfor {site.name}?</p>
            <h2 className="mt-3 text-4xl leading-tight text-forest-900 md:text-5xl">Ærlig rådgivning og en pris, der holder</h2>
            <p className="mt-5 text-lg text-stone-700">Vi vil hellere sige nej til en opgave end udføre en løsning, der ikke passer til dit hus. Det er hele idéen bag navnet.</p>
            <Link href="/om-os" className="btn-ghost mt-8">Mød {site.name} <ArrowRight size={17} /></Link>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={(i % 2) * 80} className={`card p-6 ${i === why.length - 1 ? "sm:col-span-2" : ""}`}>
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest-50 text-forest-700"><w.icon size={21} /></span>
                <h3 className="mt-4 font-sans text-lg font-semibold text-forest-900">{w.title}</h3>
                <p className="mt-1.5 text-stone-700">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROCES */}
      <section className="bg-cream py-16 md:py-24">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Sådan foregår det</p>
            <h2 className="mt-3 text-4xl leading-tight text-forest-900 md:text-5xl">Fra adresse til varmere hjem i fem trin</h2>
          </Reveal>
          <ol className="relative mt-12 grid gap-6 md:grid-cols-5">
            <div aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-forest-900/15 md:block" />
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 90} className="relative">
                <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-forest-800 text-white shadow-soft"><s.icon size={22} /></span>
                <p className="mt-5 text-sm font-semibold text-clay-600">Trin {i + 1}</p>
                <h3 className="mt-1 font-sans text-lg font-semibold text-forest-900">{s.title}</h3>
                <p className="mt-1.5 text-[15px] text-stone-700">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. BESPARELSE */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <Reveal className="mb-10 max-w-3xl">
            <p className="eyebrow"><ThermometerSun size={14} /> Besparelsespotentiale</p>
            <h2 className="mt-3 text-4xl leading-tight text-forest-900 md:text-5xl">Hvor meget kan du spare?</h2>
            <p className="mt-4 text-lg text-stone-700">En gennemsigtig beregning baseret på U-værdier, danske graddage og din varmekilde – ingen løse løfter. <Link href="/besparelse-ved-isolering" className="font-medium text-forest-700 underline underline-offset-4">Se hvordan vi regner</Link>.</p>
          </Reveal>
          <SavingsCalculator />
        </div>
      </section>

      {/* 7. FRADRAG & TILSKUD */}
      <section className="bg-forest-50/70 py-16 md:py-24">
        <div className="container-x">
          <Reveal className="max-w-3xl">
            <p className="eyebrow"><HandCoins size={14} /> Håndværkerfradrag og energitilskud</p>
            <h2 className="mt-3 text-4xl leading-tight text-forest-900 md:text-5xl">Udnyt mulighederne for energiforbedringer i {f.year}</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <Reveal className="card p-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-forest-600">Håndværkerfradrag</p>
              <p className="mt-3 font-display text-4xl text-forest-900">{f.maxPerAdult.toLocaleString("da-DK")} kr.</p>
              <p className="text-stone-700">pr. voksen i {f.year} for arbejdsløn ved isolering. Skatteværdi ca. {f.taxValuePct} %.</p>
              <Link href="/haandvaerkerfradrag-isolering" className="mt-5 inline-flex items-center gap-1.5 font-semibold text-forest-700">Regler og betingelser <ArrowRight size={16} /></Link>
            </Reveal>
            <Reveal delay={80} className="card p-7">
              <p className="text-sm font-semibold uppercase tracking-wider text-forest-600">Energitilskud</p>
              <p className="mt-3 font-display text-2xl text-forest-900">Statslige puljer</p>
              <p className="mt-1 text-stone-700">Energirenoveringspuljen har været åben i ansøgningsrunder. Der skal søges, før arbejdet går i gang.</p>
              <Link href="/tilskud-til-isolering" className="mt-5 inline-flex items-center gap-1.5 font-semibold text-forest-700">Se dine muligheder for tilskud <ArrowRight size={16} /></Link>
            </Reveal>
            <Reveal delay={160} className="rounded-3xl bg-forest-800 p-7 text-white">
              <p className="text-sm font-semibold uppercase tracking-wider text-forest-200">Vigtigt at vide</p>
              <p className="mt-3 text-white/85">Tilskud, fradrag og de gamle energispareordninger er tre forskellige ting. Vi lover aldrig et tilskud, der ikke er dokumenteret – og vi henviser altid til den officielle kilde.</p>
              <Link href="#beregner" className="btn-primary mt-6">Få undersøgt din bolig <ArrowRight size={17} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. GARANTI & KVALITET */}
      <section className="py-16 md:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-forest-50 shadow-soft">
            <Visual k="hulmur" />
          </Reveal>
          <Reveal>
            <p className="eyebrow"><ShieldCheck size={14} /> Garanti og kvalitet</p>
            <h2 className="mt-3 text-4xl leading-tight text-forest-900 md:text-5xl">Kvalitet, du kan se dokumenteret</h2>
            <ul className="mt-8 space-y-4">
              {[
                ["Forundersøgelse før tilbud", "Boreprøve og kamera i hulrummet, så vi ved, hvad vi lover."],
                ["Skriftligt tilbud med fast pris", "Alt er beskrevet – materialer, mængder, arbejdsløn og oprydning."],
                [trust.guaranteeYears ? `${trust.guaranteeYears} års garanti` : "Garantibetingelser på skrift", trust.guaranteeYears ? "Garantien fremgår af tilbuddet og fakturaen." : "Gældende garanti og betingelser fremgår altid af dit tilbud."],
                ["Kontrol af fyldningsgrad", "Vi kontrollerer under indblæsningen, at hulrummet fyldes helt ud."],
                ...trust.certifications.map((c) => [c, "Dokumentation kan forevises."]),
                ...(trust.insurance ? [[trust.insurance, "Arbejdet er dækket."]] : []),
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4">
                  <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-forest-800 text-white"><BadgeCheck size={15} /></span>
                  <span><span className="block font-semibold text-forest-900">{t}</span><span className="text-stone-700">{d}</span></span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Udførte opgaver – kun med kundens samtykke */}
      <ProjectsStrip featured title="Før og efter: Udførte opgaver" intro="Se huse, vi har isoleret – med billeder, husets data og kundens egne ord." />

      {/* 9. KUNDEUDTALELSER – kun verificerede */}
      {reviews.length > 0 && (
        <section className="bg-cream py-16 md:py-24">
          <div className="container-x">
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow"><Star size={14} /> Kundeudtalelser</p>
                <h2 className="mt-3 text-4xl text-forest-900 md:text-5xl">Det siger vores kunder</h2>
                <p className="mt-2 text-sm text-stone-700">Kun verificerede anmeldelser med link til kilden.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {g.mapsUrl && <a href={g.mapsUrl} target="_blank" rel="noopener" className="btn-ghost">{g.bedoemmelse && g.antalAnmeldelser ? `${g.bedoemmelse.toLocaleString("da-DK")} ★ · ${g.antalAnmeldelser} anmeldelser på Google` : "Se alle på Google"}</a>}
                {trust.trustpilotUrl && <a href={trust.trustpilotUrl} target="_blank" rel="noopener" className="btn-ghost">Se alle på Trustpilot</a>}
              </div>
            </Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {reviews.map((r) => (
                <figure key={r.id} className="card flex flex-col p-6">
                  <div className="flex gap-0.5 text-clay-500" aria-label={`${r.rating} ud af 5 stjerner`}>
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={17} fill={i < r.rating ? "currentColor" : "none"} />)}
                  </div>
                  <blockquote className="mt-4 flex-1 text-stone-700">“{r.text}”</blockquote>
                  <figcaption className="mt-5 text-sm">
                    <span className="font-semibold text-forest-900">{r.author}</span>{r.city ? `, ${r.city}` : ""}
                    <span className="block text-stone-700/70">
                      {r.sourceUrl ? <a href={r.sourceUrl} target="_blank" rel="noopener" className="underline">{r.source}</a> : r.source} · {r.reviewDate.toLocaleDateString("da-DK", { month: "long", year: "numeric" })}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. FAQ */}
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 className="mt-3 text-4xl leading-tight text-forest-900 md:text-5xl">Spørgsmål vi ofte får</h2>
            <p className="mt-4 text-stone-700">Find flere svar i vores <Link href="/viden" className="font-medium text-forest-700 underline underline-offset-4">videnscenter</Link>.</p>
          </Reveal>
          <Faq items={faq} />
        </div>
      </section>

      {/* 11. AFSLUTTENDE LEADFORMULAR */}
      <section id="tilbud" className="container-x scroll-mt-20 pb-20 md:pb-28">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-forest-900 text-white">
          <div aria-hidden className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-forest-600/40 blur-3xl" />
          <div aria-hidden className="absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-clay-600/25 blur-3xl" />
          <div className="relative grid gap-10 p-6 md:p-12 lg:grid-cols-[1fr_1.15fr] lg:p-16">
            <div>
              <p className="eyebrow !text-forest-300">Gratis og uforpligtende</p>
              <h2 className="mt-3 text-4xl leading-tight md:text-5xl">Få vurderet din bolig – og et tilbud med fast pris</h2>
              <p className="mt-5 text-lg text-white/75">Skriv til os, så ringer vi dig op og aftaler en besigtigelse. Det tager to minutter, og du forpligter dig ikke til noget.</p>
              <ul className="mt-8 space-y-3 text-white/85">
                <li className="flex items-center gap-3"><BadgeCheck size={18} className="text-clay-500" /> Svar typisk inden for én hverdag</li>
                <li className="flex items-center gap-3"><BadgeCheck size={18} className="text-clay-500" /> Vi videresælger aldrig dine oplysninger</li>
                <li className="flex items-center gap-3"><BadgeCheck size={18} className="text-clay-500" /> Arbejdsløn opgjort til håndværkerfradrag</li>
              </ul>
              {tel && <a href={tel} className="mt-8 inline-flex items-center gap-2 text-lg font-semibold text-white hover:underline"><Phone size={20} /> {site.phone}</a>}
            </div>
            <div className="rounded-3xl bg-white p-6 text-ink md:p-8">
              <ContactForm source="forside" />
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={faqSchema(faq)} />
    </>
  );
}
