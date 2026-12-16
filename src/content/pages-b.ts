import type { ServicePage } from "./types";
import { site } from "@/config/site";

export const aeldreHuse: ServicePage = {
  showVideo: true,
  path: "/isolering-af-aeldre-huse",
  metaTitle: "Isolering af ældre huse – murermestervilla, 30'er-hus m.m.",
  metaDescription: "Sådan isolerer du et ældre hus korrekt: massive mure, hulmur fra 30'erne, udnyttet tagetage og fugt. Få en faglig vurdering af dit hus.",
  eyebrow: "Ældre huse",
  h1: "Isolering af ældre huse – med respekt for konstruktionen",
  lead: "Huse fra før 1960 er bygget med andre materialer og principper end i dag. Den rigtige isolering giver et markant varmere hus. Den forkerte kan give fugtproblemer. Derfor starter vi altid med at forstå huset.",
  illustration: "aeldre",
  serviceType: "Efterisolering",
  highlights: [
    { title: "Byggeskik først", text: "Vi identificerer vægtype, hulrum og materialer, før vi anbefaler noget." },
    { title: "Fugtsikkert", text: "Diffusionsåbne materialer, der lader konstruktionen ånde." },
    { title: "Bevarer udtrykket", text: "Løsninger, der ikke ødelægger husets arkitektur." },
  ],
  sections: [
    {
      h2: "Hvad kendetegner ældre danske huse?",
      body: `- **Før ca. 1900:** Massive mure, ofte 1½–2 sten tykke, kalkmørtel og ingen isolering.
- **Ca. 1900–1930:** Overgangsperiode. Både massive mure og tidlige hulmure med mange bindersten forekommer.
- **Ca. 1930–1960:** Murermestervillaer og tidlige parcelhuse med hulmur, typisk uden isolering. Udnyttet tagetage er udbredt.

BBR registrerer opførelsesår og ydervæggens materiale, men ikke om muren er massiv eller hul. Prisberegneren giver derfor et kvalificeret skøn ud fra byggeåret, og vi bekræfter det altid med en boreprøve.`,
    },
    {
      h2: "Typiske løsninger til ældre huse",
      body: `1. **Hulmursisolering**, hvis muren har et sammenhængende hulrum. Det er ofte tilfældet i huse fra 1930'erne og frem.
2. **Loftisolering** og isolering af skunkrum og hanebåndsloft ved udnyttet tagetage.
3. **Isolering af gulv mod krybekælder** eller kældergulv.
4. **Udvendig eller indvendig efterisolering** af massive mure. Det gælder kun med diffusionsåbne systemer og efter en fugtvurdering.`,
    },
    {
      h2: "Pas på fugt",
      body: `Ældre konstruktioner er ofte afhængige af at kunne tørre ud. Isolerer man med dampspærrende materialer på den forkerte side, kan fugt ophobes i muren. Vi:

- måler fugt i murværket ved tvivl
- vurderer facadens fuger og regnskærm
- vælger materialer, der er dokumenteret til den konkrete konstruktion
- fortæller dig, hvis der er noget, der skal udbedres først

Det er bedre at sige nej til en opgave end at udføre en løsning, der skader huset.`,
    },
  ],
  faq: [
    { q: "Kan en murermestervilla hulmursisoleres?", a: "Ofte ja, hvis den har sammenhængende hulmur. Nogle er dog muret med mange bindersten eller massivt. En boreprøve afgør det." },
    { q: "Hvad med bevaringsværdige huse?", a: "Udvendige ændringer kan kræve tilladelse. Hulmursisolering og loftisolering ændrer sjældent udseendet og er derfor ofte gode løsninger." },
    { q: "Skal jeg isolere loftet eller væggene først?", a: "Det afhænger af huset. Loftet er ofte billigst pr. sparet kWh, men en uisoleret hulmur er også meget rentabel. Vi foreslår den rigtige rækkefølge ved besigtigelsen." },
  ],
  related: ["/hulmursisolering", "/efterisolering", "/loftisolering", "/energioptimering"],
  cta: { title: "Få dit ældre hus vurderet", text: "Start med adressen. Vi henter byggeår og materialer fra BBR og vurderer, hvad der giver mening." },
};

export const energioptimering: ServicePage = {
  showVideo: true,
  path: "/energioptimering",
  metaTitle: "Energioptimering af bolig – den rigtige rækkefølge",
  metaDescription: "Energioptimering af dit hus: Isolering, tætning, varmekilde og vinduer i den rigtige rækkefølge. Få overblik og beregn din besparelse.",
  eyebrow: "Energioptimering",
  h1: "Energioptimering af din bolig – i den rigtige rækkefølge",
  lead: "Den billigste kWh er den, du ikke bruger. Start med at holde på varmen, og vælg derefter den rigtige varmekilde. Så får du mest ud af hver krone.",
  illustration: "energi",
  serviceType: "Energirådgivning",
  highlights: [
    { title: "Klimaskærm først", text: "Isolering og tætning reducerer behovet for varme." },
    { title: "Derefter varmekilden", text: "En varmepumpe kan være mindre, når huset er isoleret." },
    { title: "Mål og prioritér", text: "Brug energimærke og BBR-data til at prioritere." },
  ],
  sections: [
    {
      h2: "Princippet: Reducér, effektivisér, forsyn",
      body: `1. **Reducér behovet:** Isolér loft, hulmur og gulv, og tætn utætheder ved vinduer, døre og loftlem.
2. **Effektivisér:** Indregulér radiatorer og gulvvarme, isolér rør, og overvej nye vinduer, når de gamle alligevel skal skiftes.
3. **Forsyn smartere:** Vælg en varmekilde, der passer til det nye, lavere varmebehov – fx fjernvarme eller varmepumpe.

Isolerer du først, kan en ny varmepumpe ofte dimensioneres mindre. Det sparer både på anskaffelse og drift.`,
    },
    {
      h2: "Hvor taber huset mest varme?",
      body: `I et typisk uisoleret parcelhus fra 1960'erne går varmetabet især gennem:

- ydervægge (særligt uisoleret hulmur)
- loft og tag
- vinduer og døre
- gulv og fundament
- utætheder og ventilation

Fordelingen varierer fra hus til hus. Et **energimærke** giver et godt overblik, og vores [besparelsesberegning](/besparelse-ved-isolering) viser potentialet for isolering af vægge og loft ud fra husets BBR-data.`,
    },
    {
      h2: "Hurtige gevinster",
      body: `- Isolér loftlemmen og tætn den med en gummiliste.
- Tætn fuger omkring vinduer og døre.
- Isolér varmerør i uopvarmede rum.
- Sænk fremløbstemperaturen, når huset er efterisoleret.

De store gevinster kommer dog fra [hulmursisolering](/hulmursisolering) og [loftisolering](/loftisolering).`,
    },
  ],
  faq: [
    { q: "Skal jeg isolere før jeg får varmepumpe?", a: "Det anbefales. Et lavere varmebehov betyder, at varmepumpen kan være mindre og kører mere effektivt med lavere fremløbstemperatur." },
    { q: "Hvad er et energimærke?", a: "En energimærkning er en vurdering af husets energiforbrug med forslag til forbedringer. Den udarbejdes af en certificeret energikonsulent og er obligatorisk ved salg." },
    { q: "Hvad giver den største besparelse?", a: "Det afhænger af huset. I huse med uisoleret hulmur og tyndt loft giver isolering af netop disse to dele ofte den bedste økonomi." },
  ],
  related: ["/besparelse-ved-isolering", "/hulmursisolering", "/loftisolering", "/tilskud-til-isolering"],
  cta: { title: "Start med at se dit hus' potentiale", text: "Beregneren viser varmekilde, byggeår og konstruktion fra BBR og estimerer din besparelse." },
};

export const tilskud: ServicePage = {
  path: "/tilskud-til-isolering",
  metaTitle: "Tilskud til isolering 2026 – hvilke ordninger findes?",
  metaDescription: "Overblik over tilskud til isolering: Energirenoveringspuljen, håndværkerfradrag og kommunale ordninger. Hvad gælder, og hvad skal du være opmærksom på?",
  eyebrow: "Tilskud til isolering",
  h1: "Tilskud til isolering – hvad kan du reelt få?",
  lead: "Der florerer mange løfter om \"energitilskud\". Her får du et ærligt overblik over de ordninger, der findes – og forskellen på tilskud, fradrag og gamle ordninger, der ikke længere eksisterer.",
  illustration: "fradrag",
  highlights: [
    { title: "Tilskud ≠ fradrag", text: "Et tilskud søges før arbejdet. Et fradrag fås efterfølgende via skat." },
    { title: "Søg før du starter", text: "Puljer kræver typisk tilsagn, før arbejdet sættes i gang." },
    { title: "Vi lover kun det, der findes", text: "Vi henviser altid til den officielle kilde." },
  ],
  sections: [
    {
      h2: "Tre forskellige ting: Tilskud, fradrag og energispareordninger",
      body: `| Ordning | Hvad er det? | Hvornår? |
|---|---|---|
| **Statslige tilskudspuljer** (fx Energirenoveringspuljen) | Et kontant tilskud fra staten til konkrete energiforbedringer | Søges **før** arbejdet påbegyndes og kun i åbne ansøgningsrunder |
| **Håndværkerfradrag** | Et skattefradrag for arbejdslønnen | Indberettes til Skattestyrelsen **efter** arbejdet er betalt |
| **Energiselskabernes energispareordning** | Tidligere tilskud fra energiselskaber | Ordningen blev **afskaffet med udgangen af 2020** |

Vær kritisk over for tilbud, der lover "energitilskud" uden at henvise til en konkret ordning.`,
    },
    {
      h2: "Energirenoveringspuljen",
      body: `Energistyrelsens Energirenoveringspulje har i de seneste år givet tilskud til energiforbedringer i helårsboliger – bl.a. isolering af tag og loft, ydervægge og terrændæk samt udskiftning af vinduer. Puljen har været åbnet i ansøgningsrunder med et fast budget efter først-til-mølle-princippet, og tilskuddet beregnes efter faste satser for de enkelte tiltag.

**Vigtigt:**

- Du skal søge og have tilsagn, **før** arbejdet sættes i gang.
- Puljen er kun åben i perioder, og midlerne kan hurtigt blive opbrugt.
- Satser og betingelser ændres fra runde til runde.

Følg den aktuelle status på [sparenergi.dk](https://sparenergi.dk) og [ens.dk](https://ens.dk). Vi hjælper gerne med den dokumentation, du skal bruge til en ansøgning, når en pulje er åben.`,
    },
    {
      h2: "Håndværkerfradrag – den sikre gevinst",
      body: `Uanset puljer kan arbejdslønnen ved isolering give **håndværkerfradrag**. Fradraget er ikke et tilskud, men en reduktion af din skat. Læs alt om reglerne på vores side om [håndværkerfradrag ved isolering](/haandvaerkerfradrag-isolering).

Bemærk: Har du fået offentligt tilskud til et arbejde, kan du som udgangspunkt ikke også få fradrag for den del, tilskuddet dækker. Tjek altid de gældende regler på skat.dk.`,
    },
    {
      h2: "Andre muligheder",
      body: `- **Kommunale ordninger:** Enkelte kommuner har periodevis puljer til fx bygningsforbedring i bestemte områder. Spørg din kommune.
- **Grønne boliglån:** Flere banker og realkreditinstitutter tilbyder lån med favorable vilkår til energiforbedringer.
- **Energimærke:** Et energimærke kan dokumentere forbedringen og løfte husets værdi ved salg.`,
    },
  ],
  faq: [
    { q: "Kan jeg få tilskud til hulmursisolering i 2026?", a: "Det afhænger af, om der er åbne statslige puljer, når du søger. Følg sparenergi.dk. Håndværkerfradraget for arbejdslønnen kan du derimod få, når betingelserne er opfyldt." },
    { q: "Hvad skete der med Bygningspuljen?", a: "Bygningspuljen blev i 2023 opdelt i Varmepumpepuljen og Energirenoveringspuljen. Den eksisterer ikke længere under det gamle navn." },
    { q: "Får jeg tilskud fra mit energiselskab?", a: "Nej, energiselskabernes energispareordning blev afskaffet med udgangen af 2020." },
    { q: "Kan jeg få både tilskud og fradrag?", a: "Som udgangspunkt ikke for den samme udgift. Tjek de aktuelle regler hos Skattestyrelsen og tilskudsgiveren." },
  ],
  related: ["/haandvaerkerfradrag-isolering", "/besparelse-ved-isolering", "/hulmursisolering/pris", "/energioptimering"],
  cta: { title: "Udnyt mulighederne for energiforbedringer i 2026 – få undersøgt din bolig", text: "Beregneren viser din pris før og efter håndværkerfradrag. Vi hjælper med dokumentation til tilskud, når der er åbne puljer.", button: "Se dine muligheder for tilskud" },
};

export const fradrag: ServicePage = {
  showVideo: true,
  path: "/haandvaerkerfradrag-isolering",
  metaTitle: "Håndværkerfradrag 2026 ved isolering – regler & beløb",
  metaDescription: "Håndværkerfradrag 2026 for isolering: beløbsgrænse pr. person, hvilke arbejder der er omfattet, krav til faktura og betaling, og hvad fradraget er værd.",
  eyebrow: "Håndværkerfradrag 2026",
  h1: "Håndværkerfradrag ved isolering i 2026",
  lead: "Hulmursisolering, loftisolering og efterisolering er omfattet af den grønne del af håndværkerfradraget. Her er reglerne, beløbene og de faldgruber, du skal undgå.",
  illustration: "fradrag",
  highlights: [
    { title: "9.000 kr. pr. person (2026)", text: "Beløbsgrænse for den grønne del pr. voksen. Tjek altid skat.dk." },
    { title: "Kun arbejdsløn", text: "Materialer og kørsel er ikke omfattet." },
    { title: "Digital betaling", text: "Betal via bankoverførsel eller kort – aldrig kontant." },
  ],
  sections: [
    {
      h2: "Hvor meget kan du trække fra i 2026?",
      body: `Ifølge de gældende regler kan hver person over 18 år i 2026 trække op til **9.000 kr.** fra for grønne håndværkerydelser som isolering. Er I to voksne i husstanden, der begge opfylder betingelserne, kan I samlet trække op til **18.000 kr.** fra.

Fradraget er et **ligningsmæssigt fradrag** med en skatteværdi på ca. **25–26 %**. Et fuldt udnyttet fradrag på 9.000 kr. giver altså en skattebesparelse på omkring 2.300 kr. pr. person.

_Beløbsgrænser og satser kan ændres politisk. Se altid de gældende regler på [skat.dk](https://skat.dk)._

I [prisberegneren](/prisberegner) kan du angive antallet af voksne i husstanden, så viser vi et skøn over dit fradrag og prisen efter fradrag.`,
    },
    {
      h2: "Hvilke isoleringsarbejder er omfattet?",
      body: `Den grønne del af håndværkerfradraget omfatter bl.a.:

- isolering af ydervægge, herunder **hulmursisolering**
- isolering af **tag og loft**
- isolering af **gulve og fundamenter**
- udskiftning af vinduer og døre (med krav til energiklasse)

Kun **arbejdslønnen** er fradragsberettiget – ikke materialer, maskinleje eller kørsel. Derfor skal arbejdslønnen stå separat på fakturaen.`,
    },
    {
      h2: "Betingelser og dokumentation",
      body: `- Du skal være **fyldt 18 år** og være fuldt skattepligtig i Danmark.
- Arbejdet skal udføres på din **helårsbolig eller sommerhus**, som du ejer eller bor i.
- Fakturaen skal være **betalt digitalt** (bankoverførsel, MobilePay, kort) – kontant betaling giver ikke fradrag.
- Fakturaen skal indeholde **arbejdslønnen opgjort separat**, firmaets CVR-nummer og adressen, hvor arbejdet er udført.
- Fradraget gives i det **år, arbejdet er betalt**.
- Gem faktura og betalingsdokumentation – Skattestyrelsen kan bede om den.

Fradraget indberettes på **skat.dk** under håndværkerfradrag, når du har betalt fakturaen.`,
    },
    {
      h2: `Sådan hjælper ${site.name}`,
      body: `Vores fakturaer opgør altid arbejdsløn og materialer hver for sig, så du nemt kan indberette fradraget. Har I mulighed for at fordele betalingen på to voksne, kan det være en fordel – spørg din bank eller revisor, hvis du er i tvivl om din konkrete situation.`,
    },
  ],
  faq: [
    { q: "Hvor meget er håndværkerfradraget i 2026?", a: "Den grønne del udgør op til 9.000 kr. pr. person over 18 år i 2026 ifølge de gældende regler. Tjek altid skat.dk for de aktuelle beløb." },
    { q: "Er hulmursisolering omfattet af håndværkerfradraget?", a: "Ja, isolering af ydervægge – herunder hulmursisolering – er omfattet. Kun arbejdslønnen kan trækkes fra." },
    { q: "Kan vi være to om fradraget?", a: "Ja, hver voksen, der opfylder betingelserne, har sin egen beløbsgrænse." },
    { q: "Hvad er fradraget værd i kroner?", a: "Skatteværdien er ca. 25–26 % af fradraget. Et fradrag på 9.000 kr. svarer til en skattebesparelse på ca. 2.300 kr." },
    { q: "Hvornår skal jeg indberette fradraget?", a: "Når fakturaen er betalt. Du indberetter på skat.dk, og fradraget indgår i årsopgørelsen for det år, du har betalt." },
  ],
  related: ["/tilskud-til-isolering", "/hulmursisolering/pris", "/besparelse-ved-isolering", "/hulmursisolering"],
  cta: { title: "Se din pris efter håndværkerfradrag", text: "Angiv antal voksne i husstanden i beregneren, så viser vi prisen før og efter fradrag." },
};

export const besparelse: ServicePage = {
  showVideo: true,
  path: "/besparelse-ved-isolering",
  metaTitle: "Hvor meget kan man spare ved isolering? Beregn det her",
  metaDescription: "Beregn hvor meget du kan spare ved hulmursisolering og loftisolering. Gennemsigtig beregning ud fra U-værdier, graddage og din varmekilde.",
  eyebrow: "Besparelse",
  h1: "Hvor meget kan du spare ved at isolere?",
  lead: "Besparelsen afhænger af husets konstruktion, nuværende isolering og din varmepris. Vi viser dig en ærlig beregning med alle forudsætninger lagt frem – ingen løse løfter om \"op til 70 %\".",
  illustration: "besparelse",
  showSavings: true,
  highlights: [
    { title: "Fysik, ikke reklame", text: "Beregningen bygger på U-værdier og danske graddage." },
    { title: "Din varmekilde", text: "Fjernvarme, gas, olie, el eller varmepumpe giver forskellig besparelse." },
    { title: "Komfort oveni", text: "Varmere vægge betyder mindre træk og bedre indeklima." },
  ],
  sections: [
    {
      h2: "Sådan beregner vi besparelsen",
      body: `Varmetabet gennem en bygningsdel afhænger af dens **U-værdi** (W/m²K), dens **areal** og **temperaturforskellen** mellem ude og inde over året. Temperaturforskellen udtrykkes i **graddage** – et normalår i Danmark har ca. 2.900 graddage.

**Årlig besparelse (kWh) = (U-før − U-efter) × areal × graddage × 24 / 1000**

| Bygningsdel | U-værdi før (typisk) | U-værdi efter |
|---|---|---|
| Uisoleret hulmur (før 1960) | ca. 1,4–1,5 | ca. 0,4 |
| Delvist isoleret hulmur (1960–79) | ca. 0,8 | ca. 0,4 |
| Loft med 50 mm | ca. 0,75 | ca. 0,12 (300 mm) |
| Loft med 100 mm | ca. 0,4 | ca. 0,12 (300 mm) |

Besparelsen i kroner = kWh × din varmepris pr. leveret kWh.`,
    },
    {
      h2: "Eksempel: Parcelhus fra 1965",
      body: `100 m² delvist isoleret hulmur: (0,8 − 0,42) × 100 × 2.906 × 24 / 1000 ≈ **2.650 kWh om året**.

- Med fjernvarme (ca. 0,75 kr./kWh): ca. **2.000 kr./år**
- Med naturgas (ca. 1,05 kr./kWh): ca. **2.800 kr./år**
- Med olie (ca. 1,45 kr./kWh): ca. **3.850 kr./år**

Er hulmuren helt uisoleret (hus fra før 1960), er besparelsen typisk mere end dobbelt så stor.

_Varmepriserne er vejledende gennemsnit. Brug din egen pris for det mest præcise resultat._`,
    },
    {
      h2: "Komfort tæller også",
      body: `En isoleret ydervæg har en varmere indvendig overflade. Det betyder mindre kuldenedfald og træk ved vinduer, mindre risiko for kondens og skimmel i hjørner og et mere jævnt indeklima. Mange oplever, at de kan skrue en grad ned på termostaten og stadig have det varmere end før.`,
    },
  ],
  faq: [
    { q: "Hvor meget sparer man ved hulmursisolering?", a: "For et typisk parcelhus ofte mellem 2.000 og 7.000 kr. om året afhængigt af hulmurens nuværende stand, husets størrelse og varmekilde. Brug beregneren for dit eget hus." },
    { q: "Hvor lang er tilbagebetalingstiden?", a: "For uisoleret hulmur ofte 3–8 år, for loftisolering typisk 5–12 år. Det afhænger især af varmeprisen." },
    { q: "Er besparelsen garanteret?", a: "Nej. Beregningen er et skøn ud fra typiske værdier. Dit faktiske forbrug afhænger af vaner, indetemperatur og vejret." },
  ],
  related: ["/hulmursisolering/pris", "/loftisolering", "/energioptimering", "/haandvaerkerfradrag-isolering"],
  cta: { title: "Beregn din egen besparelse", text: "Indtast adressen, og se pris, besparelse og tilbagebetalingstid for dit hus." },
};
