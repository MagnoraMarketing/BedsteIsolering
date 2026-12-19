"use client";
import { useRef, useState, useTransition } from "react";
import { Loader2, Save, Upload } from "lucide-react";
import { uploadProjectImage, type ProjectFormState } from "./actions";

type ProjectLike = {
  title: string; slug: string; summary: string; body: string | null; city: string; areaSlug: string | null; houseType: string | null;
  yearBuilt: number | null; services: string[]; wallAreaM2: number | null; atticAreaM2: number | null; insulationMm: number | null;
  material: string | null; durationText: string | null; priceText: string | null; savingsText: string | null;
  energyBefore: string | null; energyAfter: string | null; quote: string | null; quoteAuthor: string | null;
  completedAt: string; featured: boolean; published: boolean; customerConsent: boolean; imagesText: string;
};

const LABELS = ["A2020", "A2015", "A2010", "B", "C", "D", "E", "F", "G"];
const SERVICES: [string, string][] = [["hulmur", "Hulmursisolering"], ["loft", "Loftisolering"], ["efterisolering", "Efterisolering"]];

export function ProjectForm({ action, project: p, areas, blobUpload }: {
  action: (s: ProjectFormState, f: FormData) => Promise<ProjectFormState>; project?: ProjectLike; areas: { slug: string; name: string }[]; blobUpload: boolean;
}) {
  // Manuel submit i stedet for <form action>, så felterne ikke nulstilles ved valideringsfejl
  const [state, setState] = useState<ProjectFormState>(undefined);
  const [pending, startTransition] = useTransition();
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    startTransition(async () => setState(await action(undefined, fd)));
  };
  const imagesRef = useRef<HTMLTextAreaElement>(null);
  const [upKind, setUpKind] = useState("efter");
  const [upMsg, setUpMsg] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  async function upload(file?: File) {
    if (!file) return;
    setUploading(true); setUpMsg(null);
    const fd = new FormData(); fd.set("file", file);
    const r = await uploadProjectImage(fd).catch(() => ({ error: "Upload fejlede." } as { url?: string; error?: string }));
    setUploading(false);
    if (r.error || !r.url) return setUpMsg(r.error ?? "Upload fejlede.");
    const ta = imagesRef.current!;
    ta.value = [ta.value.trim(), `${upKind} | ${r.url} | `].filter(Boolean).join("\n");
    setUpMsg("Billedet er uploadet – skriv en kort alt-tekst sidst på linjen.");
  }

  const input = (name: keyof ProjectLike, label: string, opts: { type?: string; placeholder?: string } = {}) => (
    <div><label className="label" htmlFor={name}>{label}</label><input id={name} name={name} type={opts.type ?? "text"} placeholder={opts.placeholder} className="input" defaultValue={(p?.[name] as string | number | null) ?? ""} /></div>
  );

  return (
    <form onSubmit={onSubmit} className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <div className="space-y-5">
        <div className="card space-y-4 p-5">
          <div><label className="label" htmlFor="title">Titel</label><input id="title" name="title" required className="input" placeholder="Hulmursisolering af murermestervilla fra 1938" defaultValue={p?.title} /></div>
          <div><label className="label" htmlFor="summary">Kort resumé (vises på kortet)</label><textarea id="summary" name="summary" rows={2} required className="input" defaultValue={p?.summary} /></div>
          <div><label className="label" htmlFor="body">Historien (Markdown – udfordring, løsning, resultat)</label><textarea id="body" name="body" rows={12} className="input font-mono text-sm" defaultValue={p?.body ?? ""} /></div>
        </div>
        <div className="card space-y-3 p-5">
          <label className="label" htmlFor="images">Billeder – én pr. linje: <code>før | URL | alt-tekst</code> (eller <code>efter</code> / <code>undervejs</code>). Første før- og efterbillede bliver til sammenligningen.</label>
          <textarea ref={imagesRef} id="images" name="images" rows={6} className="input font-mono text-xs" defaultValue={p?.imagesText} placeholder={"før | https://…/facade-foer.jpg | Facaden før isolering\nefter | https://…/facade-efter.jpg | Facaden efter isolering"} />
          {blobUpload ? (
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <select value={upKind} onChange={(e) => setUpKind(e.target.value)} className="input !w-auto"><option value="før">Før</option><option value="efter">Efter</option><option value="undervejs">Undervejs</option></select>
              <label className="btn-ghost cursor-pointer !py-2 text-sm">
                {uploading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />} Upload billede
                <input type="file" accept="image/jpeg,image/png,image/webp,image/avif" className="sr-only" onChange={(e) => upload(e.target.files?.[0])} />
              </label>
              {upMsg && <span className="text-stone-700">{upMsg}</span>}
            </div>
          ) : (
            <p className="text-xs text-stone-700">Tip: Tilføj Vercel Blob (BLOB_READ_WRITE_TOKEN) for at uploade billeder direkte herfra.</p>
          )}
        </div>
        <div className="card grid gap-4 p-5 sm:grid-cols-2">
          {input("houseType", "Hustype", { placeholder: "Murermestervilla" })}
          {input("yearBuilt", "Opført år", { type: "number" })}
          {input("wallAreaM2", "Isoleret facade (m²)", { type: "number" })}
          {input("atticAreaM2", "Isoleret loft (m²)", { type: "number" })}
          {input("material", "Materiale", { placeholder: "Granuleret stenuld" })}
          {input("insulationMm", "Tykkelse (mm)", { type: "number" })}
          {input("durationText", "Varighed", { placeholder: "1 dag" })}
          {input("priceText", "Pris (valgfrit)", { placeholder: "ca. 18.000 kr. før fradrag" })}
          {input("savingsText", "Besparelse (valgfrit)", { placeholder: "ca. 4.500 kr. om året" })}
          <div className="grid grid-cols-2 gap-3">
            {(["energyBefore", "energyAfter"] as const).map((k) => (
              <div key={k}><label className="label" htmlFor={k}>{k === "energyBefore" ? "Energimærke før" : "Energimærke efter"}</label>
                <select id={k} name={k} className="input" defaultValue={p?.[k] ?? ""}><option value="">–</option>{LABELS.map((l) => <option key={l}>{l}</option>)}</select></div>
            ))}
          </div>
          <div className="sm:col-span-2"><label className="label" htmlFor="quote">Kundens udtalelse (ordret, kræver samtykke)</label><textarea id="quote" name="quote" rows={2} className="input" defaultValue={p?.quote ?? ""} /></div>
          {input("quoteAuthor", "Udtalelse af", { placeholder: "Mette, Roskilde" })}
        </div>
      </div>
      <aside className="space-y-5">
        <div className="card space-y-4 p-5">
          <label className="flex items-start gap-2.5 text-sm font-semibold text-forest-900"><input type="checkbox" name="customerConsent" defaultChecked={p?.customerConsent} className="mt-0.5 h-4 w-4 accent-forest-700" /> Kunden har givet skriftligt samtykke til billeder og omtale</label>
          <label className="flex items-center gap-2.5 text-sm font-semibold text-forest-900"><input type="checkbox" name="published" defaultChecked={p?.published} className="h-4 w-4 accent-forest-700" /> Udgivet</label>
          <label className="flex items-center gap-2.5 text-sm text-forest-900"><input type="checkbox" name="featured" defaultChecked={p?.featured} className="h-4 w-4 accent-forest-700" /> Fremhæv på forsiden</label>
          <fieldset>
            <legend className="label">Ydelser</legend>
            {SERVICES.map(([k, l]) => (
              <label key={k} className="flex items-center gap-2.5 py-1 text-sm"><input type="checkbox" name="services" value={k} defaultChecked={p?.services.includes(k)} className="h-4 w-4 accent-forest-700" /> {l}</label>
            ))}
          </fieldset>
          {input("city", "By (vis ikke gadenavn)", { placeholder: "Roskilde" })}
          <div><label className="label" htmlFor="areaSlug">Områdeside</label>
            <select id="areaSlug" name="areaSlug" className="input" defaultValue={p?.areaSlug ?? ""}><option value="">Ingen</option>{areas.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}</select></div>
          {input("completedAt", "Udført dato", { type: "date" })}
          {input("slug", "URL (slug) – udfyldes automatisk")}
          {state?.error && <p role="alert" className="text-sm text-red-700">{state.error}</p>}
          <button disabled={pending} className="btn-dark w-full justify-center">{pending ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Gem opgave</button>
        </div>
      </aside>
    </form>
  );
}
