import type { ServicePage } from "./types";

export const loftPris: ServicePage = {
  showVideo: true,
  path: "/loftisolering/pris",
  metaTitle: "Pris på loftisolering 2026 – hvad koster det pr. m²?",
  metaDescription: "Hvad koster loftisolering i 2026? Se prisniveau pr. m², hvad der påvirker prisen, regneeksempel og hvor meget du sparer. Få din pris ud fra BBR.",
  eyebrow: "Pris på loftisolering",
  h1: "Hvad koster loftisolering i 2026?",
  lead: "Loftisolering er en af de billigste energiforbedringer pr. sparet kWh. Prisen afhænger især af loftets areal, den isoleringstykkelse du ønsker, og hvor nemt der er adgang til loftrummet.",
  illustration: "loft",
  serviceType: "Loftisolering",
  showCalculator: true,
  highlights: [
    { title: "Pris pr. m² loft", text: "Prisen beregnes ud fra loftets areal og den ønskede tykkelse." },
    { title: "Typisk én arbejdsdag", text: "Et almindeligt parcelhus kan isoleres på få timer." },
    { title: "Fradrag for arbejdsløn", text: "Arbejdslønnen er omfattet af håndværkerfradraget." },
  ],
  sections: [
    {
      h2: "Hvad bestemmer prisen på loftisolering?",
      body: `- **Loftets areal:** Prisen beregnes pr. m² loft. Det svarer typisk til husets bebyggede areal.
- **Tykkelse:** Bygningsreglementet anbefaler 250–300 mm. Har du 100 mm i dag, skal der typisk lægges 150–200 mm ekstra på.
- **Metode:** Indblæst granulat er hurtigt og fylder alle hjørner ud. Måtter/batts bruges, hvor der skal gås på loftet.
- **Adgang:** En lille loftlem, lav taghøjde eller gangbro, der skal hæves, gør arbejdet mere tidskrævende.
- **Udnyttet tagetage:** Skråvægge, skunkrum og hanebånd i en udnyttet tagetage koster mere pr. m² end et koldt loft.
- **Dampspærre og ventilation:** Mangler der dampspærre, eller er tagrummet dårligt ventileret, skal det løses først.`,
    },
    {
      h2: "Prisniveau pr. m²",
      body: `For efterisolering af et koldt loft med indblæst isolering betaler boligejere typisk ca. **200–450 kr. pr. m²** inkl. moms, afhængigt af tykkelse og adgang. For et parcelhus med 120–150 m² loft svarer det ofte til **25.000–55.000 kr.**

Udnyttede tagetager med skråvægge og skunkrum ligger højere, fordi arbejdet foregår fra flere sider og ofte kræver demontering.

Vores [prisberegner](/prisberegner) henter boligens bebyggede areal og tagetage fra BBR og beregner loftarealet. Du kan selv vælge tykkelsen.`,
    },
    {
      h2: "Regneeksempel",
      body: `Et parcelhus fra 1972 med 140 m² bebygget areal og ca. 100 mm eksisterende isolering får lagt 200 mm indblæst granulat oven på. Prisen vil typisk ligge omkring **35.000–48.000 kr.** inkl. moms.

Med naturgas eller olie kan den årlige besparelse ofte være flere tusinde kroner, og med håndværkerfradraget for arbejdslønnen bliver nettoprisen lavere. Se [hvor meget du kan spare](/besparelse-ved-isolering).

_Eksemplet er illustrativt. Brug beregneren for et interval baseret på dit eget hus._`,
    },
    {
      h2: "Kan det betale sig at isolere loftet?",
      body: `Varm luft stiger op, og et dårligt isoleret loft er derfor ofte husets største varmetab. Huse fra før 1980 har typisk kun 50–150 mm isolering på loftet. At gå fra 100 til 300 mm kan reducere varmetabet gennem loftet med over halvdelen.

Tilbagebetalingstiden er ofte kort – især hvis du opvarmer med olie, gas eller direkte el. Kombinerer du loftisolering med [hulmursisolering](/hulmursisolering), deler du opstartsomkostningerne og får en samlet rabat.`,
    },
  ],
  faq: [
    { q: "Hvad koster loftisolering pr. m²?", a: "Typisk ca. 200–450 kr. pr. m² inkl. moms for et koldt loft med indblæst isolering. Udnyttede tagetager koster mere." },
    { q: "Hvor tykt skal loftet isoleres?", a: "Anbefalingen er 250–300 mm samlet. Har du allerede noget isolering, lægges der ekstra oven på." },
    { q: "Skal den gamle isolering fjernes?", a: "Som regel ikke. Er den tør og intakt, kan den blive liggende, og den nye isolering lægges oven på." },
    { q: "Kan jeg få fradrag for loftisolering?", a: "Ja, arbejdslønnen er omfattet af håndværkerfradraget med et loft pr. voksen i husstanden." },
  ],
  related: ["/loftisolering", "/hulmursisolering/pris", "/besparelse-ved-isolering", "/haandvaerkerfradrag-isolering"],
  cta: { title: "Få din pris på loftisolering", text: "Beregneren bruger BBR-data om netop din bolig. Det tager under et minut og er helt uforpligtende." },
};

export const efterPris: ServicePage = {
  showVideo: true,
  path: "/efterisolering/pris",
  metaTitle: "Pris på efterisolering af ydervægge 2026 – udvendig og indvendig",
  metaDescription: "Hvad koster efterisolering af ydervægge i 2026? Se priser pr. m² for udvendig og indvendig efterisolering, hvad der påvirker prisen og hvad du sparer.",
  eyebrow: "Pris på efterisolering",
  h1: "Hvad koster efterisolering af ydervægge?",
  lead: "Har huset massive mure, bindingsværk eller en let facade, kan det ikke hulmursisoleres. Her er efterisolering løsningen – udvendigt eller indvendigt. Det er en større investering, og derfor er en grundig vurdering vigtig.",
  illustration: "efter",
  serviceType: "Efterisolering",
  showCalculator: true,
  highlights: [
    { title: "Udvendig eller indvendig", text: "Valget afhænger af facaden, lokalplanen og pladsen indenfor." },
    { title: "Altid besigtigelse", text: "Vi giver først fast pris, når vi har set huset." },
    { title: "Ny facade som bonus", text: "Udvendig efterisolering giver også en ny, vedligeholdelsesfri overflade." },
  ],
  sections: [
    {
      h2: "Udvendig eller indvendig efterisolering?",
      body: `| | Udvendig | Indvendig |
|---|---|---|
| Typisk pris inkl. moms | ca. 1.200–2.200 kr. pr. m² | ca. 900–1.600 kr. pr. m² |
| Effekt | Bedst – fjerner kuldebroer | God, men kuldebroer ved dæk og skillevægge |
| Påvirker | Facadens udseende | Boligareal (typisk 10–15 cm pr. væg) |
| Kræver | Ofte tilladelse/lokalplan | Flytning af el, radiatorer og lister |

Udvendig efterisolering er den mest effektive løsning og giver samtidig en ny facade – men kræver ofte tilladelse fra kommunen. Indvendig efterisolering er billigere pr. m², men koster boligareal og kræver omhyggelig udførelse for at undgå fugt.`,
    },
    {
      h2: "Hvad påvirker prisen?",
      body: `- **Vægareal ekskl. vinduer og døre**
- **Facadeoverflade:** Puds, skalmur eller træbeklædning har meget forskellige priser.
- **Stillads:** Huse i flere plan kræver stillads, som typisk udgør en væsentlig del af prisen.
- **Vinduesfalse og sålbænke:** Ved udvendig isolering skal vinduer og afslutninger tilpasses.
- **Fugt og stand:** Fugtige eller skadede mure skal udbedres først.`,
    },
    {
      h2: "Regneeksempel",
      body: `Et 1920'er-murstenshus med massive mure og ca. 130 m² ydervæg efterisoleres udvendigt med 150 mm isolering og ny pudset overflade. Prisen vil typisk ligge omkring **160.000–250.000 kr.** inkl. moms, inkl. stillads.

Besparelsen er stor i huse med massive mure, fordi de i dag isolerer meget dårligt. Med håndværkerfradraget og evt. [tilskud](/tilskud-til-isolering) reduceres nettoprisen.

_Eksemplet er illustrativt. Den endelige pris kræver altid en besigtigelse._`,
    },
  ],
  faq: [
    { q: "Hvad koster udvendig efterisolering pr. m²?", a: "Typisk ca. 1.200–2.200 kr. pr. m² inkl. moms afhængigt af facadetype, tykkelse og stillads." },
    { q: "Kræver udvendig efterisolering byggetilladelse?", a: "Det afhænger af lokalplan og bevaringsværdi. Vi hjælper med at undersøge det før tilbuddet." },
    { q: "Hvorfor kan I ikke give en fast pris med det samme?", a: "Efterisolering afhænger af murens stand, fugt og detaljer omkring vinduer. Derfor giver vi en vejledende pris først og en fast pris efter besigtigelse." },
  ],
  related: ["/efterisolering", "/isolering-af-aeldre-huse", "/tilskud-til-isolering", "/gratis-besigtigelse"],
  cta: { title: "Få en vurdering af dit hus", text: "Beregn en vejledende pris ud fra BBR – vi kontakter dig og aftaler en gratis besigtigelse." },
};

export const besigtigelse: ServicePage = {
  path: "/gratis-besigtigelse",
  metaTitle: "Gratis besigtigelse af isolering – sådan foregår kundebesøget",
  metaDescription: "Få en gratis og uforpligtende besigtigelse af dit hus. Se hvordan kundebesøget foregår: endoskop i hulmuren, tjek af loftet og et skriftligt tilbud med fast pris.",
  eyebrow: "Gratis besigtigelse",
  h1: "Gratis besigtigelse – sådan foregår vores kundebesøg",
  lead: "Før du får en fast pris, kommer en af vores isoleringsfolk ud og kigger på huset. Besøget tager typisk 30–45 minutter, er helt gratis og forpligter dig ikke til noget.",
  illustration: "hulmur",
  highlights: [
    { title: "30–45 minutter", text: "Vi kommer på et tidspunkt, der passer dig – også sidst på eftermiddagen." },
    { title: "Kamera i hulmuren", text: "Du ser selv på skærmen, hvordan din væg ser ud indvendigt." },
    { title: "Fast pris bagefter", text: "Du får et skriftligt tilbud – ingen overraskelser senere." },
  ],
  sections: [
    {
      h2: "Før besøget: din vejledende pris",
      body: `Det starter i vores [prisberegner](/prisberegner). Du indtaster adressen, og vi henter boligens oplysninger fra BBR: byggeår, areal, etager, ydervægsmateriale og opvarmning. En rådgiver gennemgår beregningen og ringer dig op med din vejledende pris – og aftaler et tidspunkt for besøget, hvis du vil gå videre.`,
    },
    {
      h2: "Under besøget – trin for trin",
      body: `1. **Vi går en tur rundt om huset** og ser på facade, fuger, sokkel og tagudhæng.
2. **Endoskop i hulmuren:** Vi borer et lille hul i en fuge og ser ind i hulrummet med et kamera. Du kan se med på skærmen. Vi måler hulrummets bredde og tjekker for gammel isolering, mørtelrester og murbindere.
3. **Tjek af loftet:** Vi måler den eksisterende isolering, ser på dampspærre og ventilation og vurderer adgangen.
4. **Opmåling:** Vi måler ydervæg og loft op, så tilbuddet bygger på de rigtige arealer.
5. **Dine spørgsmål:** Vi gennemgår mulighederne, forventet besparelse og håndværkerfradrag – uden salgspres.
6. **Hullet lukkes** med mørtel, inden vi kører.`,
    },
    {
      h2: "Efter besøget: skriftligt tilbud med fast pris",
      body: `Inden for få dage får du et skriftligt tilbud med fast pris, materialevalg, arealer og arbejdsløn opgjort separat (til [håndværkerfradraget](/haandvaerkerfradrag-isolering)). Prisen ændrer sig ikke, medmindre du selv ønsker ændringer. Siger du ja, aftaler vi en dato – hulmursisolering tager typisk kun én dag.`,
    },
    {
      h2: "Hvorfor besigtigelse er vigtig",
      body: `BBR giver et godt billede af huset, men ikke af alt. Hulrummet kan være smallere end forventet, delvist isoleret eller fyldt med mørtel. Facaden kan have revner, der skal udbedres først. En kort besigtigelse sikrer, at du får den rigtige løsning – og at prisen holder.`,
    },
  ],
  faq: [
    { q: "Koster besigtigelsen noget?", a: "Nej, besigtigelsen er gratis og uforpligtende." },
    { q: "Skal jeg være hjemme?", a: "Det er en fordel, så vi kan komme på loftet og svare på dine spørgsmål. Facaden kan vi dog se på uden dig." },
    { q: "Laver I hul i min facade?", a: "Vi borer et lille hul i en fuge til kameraet og lukker det med mørtel, inden vi går." },
    { q: "Hvor hurtigt kan I komme?", a: "Typisk inden for en til to uger, ofte hurtigere." },
  ],
  related: ["/hulmursisolering", "/hulmursisolering/pris", "/loftisolering/pris", "/haandvaerkerfradrag-isolering"],
  cta: { title: "Book din gratis besigtigelse", text: "Start med en vejledende pris ud fra din adresse – vi ringer dig op og aftaler et besøg." },
};
