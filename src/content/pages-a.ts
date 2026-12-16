import type { ServicePage } from "./types";
import { site } from "@/config/site";

export const hulmursisolering: ServicePage = {
  showVideo: true,
  path: "/hulmursisolering",
  metaTitle: "Hulmursisolering – pris, metode og egnethed (2026)",
  metaDescription: "Hulmursisolering af murede huse: Sådan foregår det, hvilke huse er egnede, og hvad koster det? Beregn en vejledende pris ud fra din adresse.",
  eyebrow: "Hulmursisolering",
  h1: "Hulmursisolering, der holder varmen inde – i mange år",
  lead: "Har dit hus en uisoleret eller delvist isoleret hulmur, er hulmursisolering en af de mest rentable energiforbedringer. Arbejdet tager typisk én dag, og facaden ser bagefter ud, som den altid har gjort.",
  illustration: "hulmur",
  serviceType: "Hulmursisolering",
  highlights: [
    { title: "Typisk én arbejdsdag", text: "Arbejdet udføres udefra – I kan bo i huset imens." },
    { title: "Usynligt bagefter", text: "Hullerne bores i fugerne og lukkes med farvetilpasset mørtel." },
    { title: "Grundig forundersøgelse", text: "Vi tjekker hulrum, murbindere og facadens stand, før vi går i gang." },
  ],
  sections: [
    {
      h2: "Hvad er hulmursisolering?",
      body: `En hulmur består af to murvanger – en formur udvendigt og en bagmur indvendigt – med et hulrum imellem. I mange huse opført mellem ca. 1930 og 1979 er hulrummet tomt eller kun delvist isoleret. Luften i hulrummet bevæger sig og fører varmen ud, og det mærkes som kolde ydervægge og en højere varmeregning.

Ved hulmursisolering blæses et løst isoleringsmateriale ind i hulrummet gennem små huller i fugerne. Materialet fylder hulrummet helt ud og stopper luftbevægelsen. Resultatet er en markant lavere varmetransmission gennem ydervæggen.`,
    },
    {
      h2: "Er mit hus egnet til hulmursisolering?",
      body: `De fleste murede huse fra 1930'erne til 1970'erne er gode kandidater. Huset er typisk egnet, når:

- ydervæggen er muret med **hulmur** (registreret som mursten eller letbeton i BBR)
- hulrummet er mindst ca. 5 cm og ikke fyldt med mørtelrester eller byggeaffald
- facaden og fugerne er i rimelig stand, så regnvand ikke trænger ind
- murbinderne (forbindelsen mellem for- og bagmur) er intakte

Hulmursisolering er **ikke** mulig i massive mure, bindingsværk eller træhuse. Huse fra før ca. 1920 er ofte muret massivt, og huse fra efter 1979 er som regel isoleret allerede ved opførelsen. Er du i tvivl, viser vores [prisberegner](/prisberegner) den sandsynlige vægtype ud fra BBR – og vi bekræfter den altid ved en besigtigelse.`,
    },
    {
      h2: "Sådan foregår hulmursisolering trin for trin",
      body: `1. **Forundersøgelse:** Vi borer et par prøvehuller og ser ind i hulrummet med et endoskop. Vi måler hulrummets bredde og tjekker for murbindere, mørtelbroer og eventuel eksisterende isolering.
2. **Afdækning:** Vinduer, døre og ventilationsåbninger tjekkes, så materialet ikke kan løbe ud de forkerte steder.
3. **Boring:** Der bores huller på ca. 20–25 mm i fugerne efter et fast mønster, så hele hulrummet fyldes.
4. **Indblæsning:** Isoleringen blæses ind under tryk, indtil hulrummet er fyldt. Vi kontrollerer fyldningsgraden løbende.
5. **Lukning og oprydning:** Hullerne lukkes med mørtel, der matcher fugerne, og vi rydder op efter os.`,
    },
    {
      h2: "Hvilke materialer bruges?",
      body: `| Materiale | Egenskaber | Velegnet til |
|---|---|---|
| Mineraluldsgranulat (sten- eller glasuld) | Ubrændbart, vandskyende, diffusionsåbent | De fleste murede hulmure – også vejrudsatte facader |
| EPS-kugler (polystyren) | Let, vandafvisende, høj isoleringsevne pr. mm | Smalle hulrum og facader med god stand |

Vi vælger materialet ud fra hulrummets bredde, facadens eksponering og husets stand – ikke ud fra hvad der er billigst for os. Materialevalget fremgår altid af tilbuddet.`,
    },
    {
      h2: "Hvad koster hulmursisolering?",
      body: `Prisen afhænger primært af **ydervæggens areal** (minus vinduer og døre), antallet af etager og adgangsforholdene. Et typisk parcelhus i ét plan med 100–130 m² boligareal har ofte 80–120 m² ydervæg.

Se en uddybning på siden [pris på hulmursisolering](/hulmursisolering/pris), eller få et vejledende prisinterval for dit hus med det samme i [prisberegneren](/prisberegner). Arbejdslønnen er omfattet af [håndværkerfradraget](/haandvaerkerfradrag-isolering).`,
    },
  ],
  faq: [
    { q: "Hvor lang tid tager hulmursisolering?", a: "For et almindeligt parcelhus tager selve indblæsningen typisk én arbejdsdag. Større huse i flere plan kan tage to dage." },
    { q: "Kan man se, at huset er hulmursisoleret?", a: "Næsten ikke. Hullerne bores i fugerne og lukkes med mørtel, der tilpasses farven på de eksisterende fuger." },
    { q: "Kan hulmursisolering give fugt i væggen?", a: "Ikke når facaden er tæt, og der bruges et vandskyende og diffusionsåbent materiale. Er facaden nedbrudt, eller er der tegn på opstigende fugt, skal det udbedres først. Det vurderer vi ved forundersøgelsen." },
    { q: "Er hulmursisolering omfattet af håndværkerfradrag?", a: "Ja, isolering af ydervægge er omfattet af den grønne del af håndværkerfradraget. Fradraget gælder arbejdslønnen, ikke materialerne." },
    { q: "Hvad hvis mit hus allerede er hulmursisoleret?", a: "Ældre hulmursisolering kan være sunket sammen eller ufuldstændig. Ved en boreprøve kan vi se, om der er hulrum, der kan efterfyldes. Er huset fuldt isoleret, siger vi det ærligt." },
  ],
  related: ["/hulmursisolering/pris", "/gratis-besigtigelse", "/loftisolering", "/haandvaerkerfradrag-isolering"],
  cta: { title: "Er dit hus egnet til hulmursisolering?", text: "Indtast adressen, og se BBR-data, sandsynlig vægtype og et vejledende prisinterval på under et minut." },
};

export const hulmurPris: ServicePage = {
  showVideo: true,
  path: "/hulmursisolering/pris",
  metaTitle: "Pris på hulmursisolering 2026 – hvad koster det?",
  metaDescription: "Hvad koster hulmursisolering i 2026? Se hvad der bestemmer prisen, eksempler pr. m² og beregn et vejledende prisinterval for dit eget hus.",
  eyebrow: "Pris på hulmursisolering",
  h1: "Hvad koster hulmursisolering i 2026?",
  lead: "Prisen på hulmursisolering afhænger af ydervæggens areal, husets højde og hulrummets bredde. Her får du en gennemsigtig forklaring – og et prisinterval for netop din bolig.",
  illustration: "pris",
  serviceType: "Hulmursisolering",
  showCalculator: true,
  highlights: [
    { title: "Pris pr. m² ydervæg", text: "Prisen beregnes ud fra nettoarealet uden vinduer og døre." },
    { title: "Fradrag for arbejdsløn", text: "Arbejdslønnen er omfattet af håndværkerfradraget." },
    { title: "Kort tilbagebetalingstid", text: "Uisolerede hulmure har ofte en af de korteste tilbagebetalingstider." },
  ],
  sections: [
    {
      h2: "Hvad bestemmer prisen?",
      body: `- **Vægareal:** Prisen beregnes pr. m² ydervæg. Jo større hus, jo lavere bliver prisen typisk pr. m², fordi opstartsomkostningerne fordeles på flere kvadratmeter.
- **Antal etager:** Huse i flere plan kræver lift eller stillads og tager længere tid.
- **Hulrummets bredde:** Et bredt hulrum kræver mere materiale – men giver også en større besparelse.
- **Materialevalg:** Mineraluldsgranulat og EPS har forskellig pris og forskellige egenskaber.
- **Husets alder og stand:** Ældre facader kræver mere omhu ved boring og lukning.
- **Adgangsforhold:** Tæt beplantning, udestuer og tilbygninger kan gøre arbejdet mere tidskrævende.`,
    },
    {
      h2: "Prisniveau pr. m²",
      body: `Danske boligejere betaler typisk et sted mellem ca. **150 og 400 kr. pr. m² ydervæg** inkl. moms for hulmursisolering. Det svarer for et almindeligt parcelhus ofte til en samlet pris på **10.000–35.000 kr.** – afhængigt af størrelse og forhold. Spændet er stort, fordi husene er forskellige.

Vores [prisberegner](/prisberegner) henter boligens bebyggede areal, etager og byggeår fra BBR og beregner et estimeret vægareal. Du kan selv rette tallene, hvis du kender dem bedre. Prisen er vejledende – den endelige pris står altid i et skriftligt tilbud efter besigtigelse.`,
    },
    {
      h2: "Regneeksempel",
      body: `Et murstenshus fra 1965 i ét plan med 127 m² bebygget areal har ca. 100 m² ydervæg, når vinduer og døre er trukket fra. Prisen for hulmursisolering vil typisk ligge i intervallet **20.000–30.000 kr.** inkl. moms.

Med to voksne i husstanden kan arbejdslønsdelen give et håndværkerfradrag, der reducerer udgiften med et par tusinde kroner. Med fjernvarme kan den årlige besparelse ofte ligge på flere tusinde kroner – mere med olie, gas eller elvarme. Se [hvor meget du kan spare](/besparelse-ved-isolering).

_Eksemplet er illustrativt. Brug beregneren for et interval baseret på dit eget hus._`,
    },
    {
      h2: "Sådan undgår du skjulte ekstraregninger",
      body: `Bed altid om et skriftligt tilbud, der som minimum indeholder:

- isoleringsmateriale og forventet mængde
- areal og antal etager
- lukning af borehuller med farvetilpasset mørtel
- oprydning og bortkørsel
- eventuelle tillæg (lift, stillads, særlige facader)
- arbejdsløn opgjort separat – det skal du bruge til håndværkerfradraget

Hos ${site.name} er alle punkter med i tilbuddet, og prisen ændrer sig ikke undervejs, medmindre I selv ønsker ændringer.`,
    },
  ],
  faq: [
    { q: "Hvad koster hulmursisolering pr. m²?", a: "Typisk mellem ca. 150 og 400 kr. pr. m² ydervæg inkl. moms. Prisen afhænger af areal, etager, materiale og adgangsforhold." },
    { q: "Hvorfor kan I give en pris ud fra min adresse?", a: "Vi henter bygningens areal, etager, byggeår og ydervægsmateriale fra BBR. Ud fra det estimerer vi vægarealet. Prisen er vejledende og bekræftes ved besigtigelse." },
    { q: "Er der minimumspris på hulmursisolering?", a: "Ja, små opgaver har en minimumspris, fordi opstart, kørsel og forundersøgelse koster det samme uanset størrelsen. Beregneren tager højde for det." },
    { q: "Hvor meget kan jeg trække fra i skat?", a: "Arbejdslønnen er omfattet af håndværkerfradraget med et loft pr. voksen. Fradragsværdien er ca. 25–26 %. Beregneren viser et skøn for din husstand." },
  ],
  related: ["/hulmursisolering", "/besparelse-ved-isolering", "/haandvaerkerfradrag-isolering", "/tilskud-til-isolering"],
  cta: { title: "Få din personlige pris på hulmursisolering", text: "Prisberegneren bruger BBR-data om netop din bolig. Det tager under et minut og er helt uforpligtende." },
};

export const loftisolering: ServicePage = {
  showVideo: true,
  path: "/loftisolering",
  metaTitle: "Loftisolering – pris, tykkelse og besparelse (2026)",
  metaDescription: "Loftisolering med indblæsning eller måtter. Se hvor meget isolering dit loft bør have, hvad det koster, og beregn din pris ud fra BBR.",
  eyebrow: "Loftisolering",
  h1: "Loftisolering – den nemmeste vej til et varmere hus",
  lead: "Varm luft stiger op, og i mange huse forsvinder en stor del af varmen gennem et for tyndt isoleret loft. Med 250–300 mm isolering på et uudnyttet loft får du lavere varmeregning og et mere jævnt indeklima.",
  illustration: "loft",
  serviceType: "Loftisolering",
  highlights: [
    { title: "250–300 mm anbefales", text: "Svarer til BR18's krav ved renovering af lofter." },
    { title: "Indblæsning eller måtter", text: "Vi vælger metoden efter loftets konstruktion og adgang." },
    { title: "Tæthed tjekkes", text: "Dampspærre og loftlem gennemgås, så isoleringen virker." },
  ],
  sections: [
    {
      h2: "Hvor meget isolering skal der være på loftet?",
      body: `Huse fra før 1960'erne har ofte under 50 mm isolering på loftet, og huse fra 1960'erne–70'erne typisk 50–100 mm. I dag anbefales **250–300 mm**, som også er niveauet i bygningsreglementets krav ved renovering.

| Opførelsesperiode | Typisk eksisterende isolering | Potentiale |
|---|---|---|
| Før 1961 | 0–50 mm | Meget stort |
| 1961–1977 | 50–100 mm | Stort |
| 1978–1997 | 100–150 mm | Middel |
| 1998–2009 | ca. 200 mm | Mindre |
| 2010– | 250–300 mm | Lille |

Tabellen viser typiske niveauer. Dit loft kan sagtens være efterisoleret tidligere – det tjekker vi ved besigtigelsen.`,
    },
    {
      h2: "Indblæsning eller isoleringsmåtter?",
      body: `- **Indblæst granulat** (mineraluld eller papiruld) lægger sig tæt omkring spær, kabler og rør og er ideel på lofter med lav højde eller dårlig adgang. Det er hurtigt og efterlader få kuldebroer.
- **Måtter/batts** bruges på lofter med god gangbarhed og hvor der skal kunne færdes eller opbevares ting bagefter (evt. på et hævet gangbræt).

Har dit hus udnyttet tagetage, isoleres skunkrum, skråvægge og hanebåndsloft hver for sig. Det er mere komplekst – derfor tillægger beregneren en ekstra usikkerhed, når BBR viser en udnyttet tagetage.`,
    },
    {
      h2: "Husk dampspærren og ventilationen",
      body: `Mere isolering gør loftsrummet koldere. Derfor er det vigtigt, at:

- **dampspærren** under isoleringen er tæt, så fugtig indeluft ikke kondenserer på loftet
- **loftlemmen** isoleres og tætnes
- **tagrummet ventileres**, så eventuel fugt kan komme ud

Vi gennemgår alle tre punkter, før vi isolerer – og fortæller dig, hvis noget bør udbedres først.`,
    },
    {
      h2: "Pris på loftisolering",
      body: `Loftisolering prissættes pr. m² loft og afhænger af den ønskede tykkelse, metoden og adgangsforholdene. Kender du ikke den nuværende isolering, kan du i [prisberegneren](/prisberegner) selv angive, hvor mange millimeter du ønsker – så beregnes prisen ud fra tykkelsen.

Loftisolering er omfattet af [håndværkerfradraget](/haandvaerkerfradrag-isolering), og kombineres den med [hulmursisolering](/hulmursisolering), giver vi kombirabat.`,
    },
  ],
  faq: [
    { q: "Hvor tyk skal loftisoleringen være?", a: "På et uudnyttet loft anbefales 250–300 mm. Har du i dag 100 mm, kan du typisk supplere med 150–200 mm ovenpå." },
    { q: "Skal den gamle isolering fjernes?", a: "Som regel ikke. Er den tør og intakt, lægges den nye isolering ovenpå. Er den fugtskadet eller forurenet, anbefaler vi at fjerne den." },
    { q: "Hvor lang tid tager loftisolering?", a: "Et almindeligt loft kan typisk isoleres på en halv til én dag." },
    { q: "Kan man isolere et fladt tag?", a: "Ja, ofte ved indblæsning i tagkonstruktionen. Det kræver en vurdering af ventilation og konstruktion. Beregneren markerer, når BBR registrerer taget som tagpap med lille hældning." },
  ],
  related: ["/hulmursisolering", "/efterisolering", "/loftisolering/pris", "/haandvaerkerfradrag-isolering"],
  cta: { title: "Hvad koster det at isolere dit loft?", text: "Beregneren henter loftets areal fra BBR. Du kan selv vælge den ønskede tykkelse i millimeter." },
};

export const efterisolering: ServicePage = {
  showVideo: true,
  path: "/efterisolering",
  metaTitle: "Efterisolering af hus – ydervægge, loft og gulv",
  metaDescription: "Efterisolering af ydervægge, lette facader, loft og gulv. Få overblik over metoderne, hvornår de giver mening, og beregn en vejledende pris.",
  eyebrow: "Efterisolering",
  h1: "Efterisolering – den rigtige løsning til netop din konstruktion",
  lead: "Ikke alle huse kan hulmursisoleres. Massive mure, træhuse og lette facader kræver andre metoder. Vi hjælper dig med at vælge den løsning, der giver mest varme for pengene – uden at gå på kompromis med fugtsikkerheden.",
  illustration: "efter",
  serviceType: "Efterisolering",
  highlights: [
    { title: "Udvendig efterisolering", text: "Ny facade udenpå den gamle – den mest effektive løsning." },
    { title: "Lette ydervægge", text: "Træ- og pladefacader kan efterisoleres ved udskiftning af beklædning." },
    { title: "Fugtsikre valg", text: "Vi anbefaler kun løsninger, der er fugtteknisk forsvarlige." },
  ],
  sections: [
    {
      h2: "Hvornår skal man vælge efterisolering frem for hulmursisolering?",
      body: `Efterisolering er relevant, når:

- huset har **massive mure** uden hulrum (typisk huse fra før ca. 1920)
- ydervæggen er af **træ**, bindingsværk eller lette plader
- hulmuren **allerede er isoleret**, men huset stadig er koldt
- facaden alligevel skal **renoveres**, og man vil udnytte stilladset

Efterisolering er en større investering end hulmursisolering, men kan til gengæld løfte husets energiniveau markant.`,
    },
    {
      h2: "Metoder til efterisolering af ydervægge",
      body: `**Udvendig efterisolering** (fx 100–200 mm isolering med ny puds eller skalmur) er den mest effektive metode, fordi den lukker kuldebroer ved etageadskillelser og vægge. Den ændrer facadens udseende og kan kræve tilladelse i områder med lokalplan.

**Indvendig efterisolering** bevarer facaden, men tager plads indendørs og kræver stor omhu med fugt. Vi anbefaler kun diffusionsåbne systemer, der er dokumenteret til formålet.

**Lette ydervægge** (træ, fibercement) efterisoleres typisk ved at fjerne beklædningen, isolere og montere ny beklædning med vindspærre.`,
    },
    {
      h2: "Andre steder i huset",
      body: `- **Loft:** Ofte den billigste og hurtigste gevinst – se [loftisolering](/loftisolering).
- **Gulv og krybekælder:** Isolering under gulvet giver varmere fødder og mindre træk.
- **Kælderydervægge:** Kan isoleres udvendigt i forbindelse med omfangsdræn.

Den rigtige rækkefølge afhænger af huset. Se vores guide til [energioptimering](/energioptimering).`,
    },
    {
      h2: "Pris på efterisolering",
      body: `Efterisolering af ydervægge er en større opgave og prissættes efter besigtigelse. Beregneren giver et bredt vejledende interval, så du kan se størrelsesordenen. Arbejdslønnen er omfattet af [håndværkerfradraget](/haandvaerkerfradrag-isolering).`,
    },
  ],
  faq: [
    { q: "Kræver udvendig efterisolering byggetilladelse?", a: "Udvendig efterisolering ændrer facaden og kan derfor være omfattet af lokalplaner eller kræve kommunens accept. Vi hjælper med at afklare det inden opstart." },
    { q: "Er indvendig efterisolering en god idé?", a: "Det kan være det eneste mulige i bevaringsværdige huse, men det skal udføres korrekt for at undgå fugtproblemer. Vi anbefaler det kun efter en grundig vurdering." },
    { q: "Hvad giver mest: loft eller vægge?", a: "Loftisolering er ofte billigst pr. sparet kWh. Har huset uisoleret hulmur, er hulmursisolering også meget rentabel. Efterisolering af massive vægge er dyrere, men kan give stor komfortforbedring." },
  ],
  related: ["/isolering-af-aeldre-huse", "/loftisolering", "/efterisolering/pris", "/tilskud-til-isolering"],
  cta: { title: "Få vurderet dit hus", text: "Beregneren viser ydervæggens materiale fra BBR og foreslår den rigtige løsning." },
};
