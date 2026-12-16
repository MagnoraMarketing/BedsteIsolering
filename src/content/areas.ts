import type { FaqItem } from "@/components/ui/Faq";
import { kunde } from "@/config/kunde";

/**
 * Geografiske landingssider. Hvert område har unikt indhold om lokal byggeskik og forhold,
 * så siderne ikke bliver tynde "doorway pages". Hvilke områder der vises, styres af omraader.landingssider i /kunde.json, så de matcher kundens reelle serviceområde.
 */
export interface Area {
  slug: string;
  name: string;
  longName: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  housing: { title: string; text: string }[];
  local: string;
  towns: string[];
  faq: FaqItem[];
}

const allAreas: Area[] = [
  {
    slug: "koebenhavn",
    name: "København",
    longName: "København, Frederiksberg og omegn",
    metaTitle: "Hulmursisolering i København & omegn – beregn pris",
    metaDescription: "Isolering af villaer og rækkehuse i København, Frederiksberg og omegn. Beregn en vejledende pris ud fra BBR og få en faglig vurdering af dit hus.",
    intro:
      "Hovedstadsområdet har en af landets mest varierede boligmasser – fra murermestervillaer i Valby og Brønshøj til parcelhuskvartererne i Rødovre, Hvidovre og Gladsaxe. Netop de mange huse fra 1930'erne til 1970'erne er ofte velegnede til hulmursisolering, fordi de er muret med hulmur, men opført før der kom skrappe krav til isolering.",
    housing: [
      { title: "Murermestervillaer (ca. 1920–1940)", text: "Kendetegnet ved rødt eller gult blankmurværk, kælder og udnyttet tagetage. Mange har hulmur, men nogle er muret massivt eller med bindere, der lukker hulrummet. Her starter vi altid med en boreprøve, før vi lover noget." },
      { title: "Parcelhuse fra 1950'erne–60'erne", text: "Typisk i ét plan med 30–40 cm ydervæg og et uisoleret eller sparsomt isoleret hulrum. Det er her, hulmursisolering ofte giver den hurtigste tilbagebetaling." },
      { title: "Rækkehuse og dobbelthuse", text: "Deler vægge med naboen, så kun facader og gavle isoleres. Beregneren tager højde for det, når BBR registrerer huset som række- eller dobbelthus." },
    ],
    local:
      "I tæt bebyggede kvarterer er adgangsforhold og parkering en del af planlægningen. Vi aftaler på forhånd, hvor bil og udstyr kan stå, og arbejdet udføres udefra, så I kan bo i huset imens. Ligger huset i et område med bevarende lokalplan, skal facaden fremstå uændret – fugerne lukkes derfor med mørtel, der matcher den eksisterende.",
    towns: ["Valby", "Vanløse", "Brønshøj", "Frederiksberg", "Rødovre", "Hvidovre", "Gladsaxe", "Herlev", "Glostrup", "Tårnby"],
    faq: [
      { q: "Må jeg hulmursisolere et hus i et område med bevarende lokalplan?", a: "Som udgangspunkt ja, fordi hulmursisolering ikke ændrer facadens udseende. Hullerne bores i fugerne og lukkes med farvetilpasset mørtel. Er bygningen udpeget som bevaringsværdig, anbefaler vi at tjekke lokalplanen eller spørge kommunen først." },
      { q: "Kan I isolere en murermestervilla med kælder og udnyttet tagetage?", a: "Ja, men det kræver en grundig forundersøgelse. Hulrummet kan være afbrudt ved etageadskillelser og vinduer, og tagetagen isoleres typisk separat i skunk og hanebåndsloft." },
    ],
  },
  {
    slug: "nordsjaelland",
    name: "Nordsjælland",
    longName: "Nordsjælland",
    metaTitle: "Isolering i Nordsjælland – hulmur, loft og sommerhuse",
    metaDescription: "Hulmursisolering og loftisolering i Nordsjælland. Vi kender både villakvartererne og de ældre sommerhuse. Beregn din pris på under et minut.",
    intro:
      "Nordsjælland spænder fra parcelhuskvarterer i Allerød, Hillerød og Helsingør til ældre sommerhuse ved kysten, der i dag bruges som helårsboliger. Det giver vidt forskellige isoleringsopgaver – og derfor er en individuel vurdering vigtigere end en standardpris.",
    housing: [
      { title: "Villaer fra 1960'erne–70'erne", text: "Mange murede parcelhuse med hulmur og lav taghældning. Loftet er ofte isoleret med 75–100 mm, som i dag med fordel kan suppleres til 250–300 mm." },
      { title: "Sommerhuse og fritidshuse", text: "Ofte træhuse uden hulmur. Her er loft- og gulvisolering samt udvendig efterisolering af lette ydervægge de relevante løsninger – hulmursisolering er ikke mulig." },
      { title: "Ældre landsbyhuse", text: "Bindingsværk og massive mure kræver diffusionsåbne materialer og omtanke for fugt. Vi anbefaler ikke indblæsning i konstruktioner, der ikke er beregnet til det." },
    ],
    local:
      "Kystnære huse er udsat for slagregn og salt. Før hulmursisolering vurderer vi facadens stand og fuger, og på udsatte facader anbefaler vi et vandskyende granulat, der ikke trækker fugt ind mod bagmuren.",
    towns: ["Hillerød", "Helsingør", "Allerød", "Fredensborg", "Hørsholm", "Gribskov", "Frederikssund", "Halsnæs"],
    faq: [
      { q: "Kan mit sommerhus hulmursisoleres?", a: "Kun hvis det er muret med hulmur. De fleste sommerhuse er træhuse, og her giver loftisolering og efterisolering af ydervæggene mest mening. Beregneren foreslår automatisk den rigtige løsning ud fra BBR's oplysninger om ydervæggens materiale." },
      { q: "Får jeg håndværkerfradrag for isolering af et sommerhus?", a: "Håndværkerfradraget gælder også for sommerhuse, du ejer og bruger. Læs betingelserne på vores side om håndværkerfradrag og tjek altid de gældende regler på skat.dk." },
    ],
  },
  {
    slug: "aarhus",
    name: "Aarhus",
    longName: "Aarhus og Østjylland",
    metaTitle: "Hulmursisolering i Aarhus & Østjylland – beregn pris",
    metaDescription: "Isolering af villaer, rækkehuse og ældre huse i Aarhus og Østjylland. Få en vejledende pris ud fra BBR-data og en faglig vurdering.",
    intro:
      "I Aarhus og omegn finder man store villakvarterer fra mellemkrigstiden i fx Højbjerg og Risskov og parcelhuskvarterer fra 1960'erne og 70'erne i forstæderne. Begge typer rummer et betydeligt potentiale for at spare på varmen med relativt enkle tiltag.",
    housing: [
      { title: "Villaer fra 1920'erne–40'erne", text: "Ofte i to plan med kælder. Hulmuren kan være smal, og der kan være murbindere og mørtelrester i hulrummet. En kameraundersøgelse viser, om indblæsning giver mening." },
      { title: "Parcelhuse fra 1960'erne–70'erne", text: "Typisk 1 plan, mursten og hulmur med begrænset isolering. God kandidat til både hulmursisolering og supplerende loftisolering." },
      { title: "Tæt-lav bebyggelse", text: "Rækkehuse og kædehuse, hvor kun facader og gavle er udvendige. Det giver et mindre vægareal – og dermed en lavere pris – end et fritliggende hus." },
    ],
    local:
      "Østjyllands kuperede terræn betyder, at mange huse har høj sokkel eller kælder på den ene side. Vi måler vægarealet op ved besigtigelsen, så det endelige tilbud passer til jeres hus og ikke kun til et estimat.",
    towns: ["Højbjerg", "Risskov", "Viby J", "Brabrand", "Lystrup", "Skanderborg", "Hinnerup", "Odder"],
    faq: [
      { q: "Hvor lang tid tager det at hulmursisolere et parcelhus i Aarhus-området?", a: "Selve arbejdet tager typisk én arbejdsdag for et almindeligt parcelhus. Større eller mere komplicerede huse kan tage to dage." },
      { q: "Skal vi være hjemme, mens I arbejder?", a: "Nej, arbejdet foregår udefra. Vi aftaler adgang til facaden og strøm, og I får besked, når vi er færdige." },
    ],
  },
  {
    slug: "odense",
    name: "Odense & Fyn",
    longName: "Odense og Fyn",
    metaTitle: "Isolering i Odense & på Fyn – hulmur og loft",
    metaDescription: "Hulmursisolering, loftisolering og efterisolering i Odense og på Fyn. Beregn en vejledende pris ud fra din adresse og BBR.",
    intro:
      "Fyn har mange murede parcelhuse og ældre bymidte-huse, og på landet er der stuehuse og husmandssteder, der over tid er bygget om og til. Det betyder, at samme adresse kan rumme flere byggeperioder – og flere isoleringsløsninger.",
    housing: [
      { title: "Parcelhuse i Odenses forstæder", text: "Kvarterer fra 1960'erne og 70'erne med gule og røde murstenshuse, hvor hulmuren sjældent er fuldt isoleret." },
      { title: "Stuehuse og landejendomme", text: "Ofte massive mure i den oprindelige del og hulmur i tilbygninger. BBR viser kun én ydervæg pr. bygning, så vi vurderer hver del for sig." },
      { title: "Byhuse", text: "Ældre byhuse med massive mure, hvor indvendig eller udvendig efterisolering kan være relevant – men kun efter en grundig fugtvurdering." },
    ],
    local:
      "Har jeres ejendom en tilbygning, kan den have en helt anden konstruktion end det oprindelige hus. Beregneren viser om- og tilbygningsår fra BBR, så vi tidligt kan spotte, hvor der skal kigges ekstra efter.",
    towns: ["Odense", "Nyborg", "Svendborg", "Middelfart", "Faaborg", "Assens", "Kerteminde", "Bogense"],
    faq: [
      { q: "Mit stuehus har både gamle og nye mure – kan det isoleres?", a: "Ofte ja, men med forskellige metoder. Hulmuren i tilbygningen kan typisk hulmursisoleres, mens den massive del kræver en anden løsning. Vi gennemgår huset og laver ét samlet tilbud." },
      { q: "Kører I ud på hele Fyn?", a: "Ja, vi dækker Odense og resten af Fyn. Indtast din adresse i beregneren, så vender vi tilbage med en konkret vurdering." },
    ],
  },
  {
    slug: "aalborg",
    name: "Aalborg & Nordjylland",
    longName: "Aalborg og Nordjylland",
    metaTitle: "Hulmursisolering i Aalborg & Nordjylland – pris",
    metaDescription: "Isolering af murede huse i Aalborg og Nordjylland – med fokus på vejrlig og slagregn. Beregn en vejledende pris ud fra BBR.",
    intro:
      "Nordjyske huse er udsat for blæst og slagregn, og det stiller krav til både materialevalg og udførelse. Til gengæld er gevinsten ved at lukke kuldebroer og utætheder ofte ekstra mærkbar i et blæsende klima.",
    housing: [
      { title: "Murede parcelhuse", text: "Mange huse fra 1950'erne–70'erne i Aalborg, Nørresundby og oplandet har hulmur, der kan isoleres ved indblæsning." },
      { title: "Huse med vindeksponerede facader", text: "Facader mod vest og nordvest får meget slagregn. Her bruger vi vandskyende granulat og kontrollerer fugernes stand før indblæsning." },
      { title: "Ældre huse i landsbyer", text: "Massive mure og kalkede facader kræver diffusionsåbne løsninger. Vi fraråder løsninger, der kan give fugtproblemer på sigt." },
    ],
    local:
      "I et vindeksponeret klima er tæthed lige så vigtig som isoleringstykkelse. Ved loftisolering tjekker vi derfor dampspærre og tætning omkring loftlemme og gennemføringer, så den nye isolering virker efter hensigten.",
    towns: ["Aalborg", "Nørresundby", "Hjørring", "Frederikshavn", "Brønderslev", "Hobro", "Thisted", "Skagen"],
    faq: [
      { q: "Kan hulmursisolering give fugtproblemer i et blæsende klima?", a: "Ikke når facaden er i god stand, og der bruges et egnet, vandskyende materiale. Er fugerne nedbrudte, eller er der tegn på fugt, skal facaden udbedres først. Det vurderer vi ved besigtigelsen." },
      { q: "Hvad koster hulmursisolering i Nordjylland?", a: "Prisen afhænger af vægareal, etager og adgangsforhold – ikke af landsdelen. Brug beregneren til et vejledende prisinterval for netop jeres hus." },
    ],
  },
  {
    slug: "trekantomraadet",
    name: "Trekantområdet",
    longName: "Vejle, Kolding og Fredericia",
    metaTitle: "Isolering i Vejle, Kolding & Fredericia – beregn pris",
    metaDescription: "Hulmursisolering og loftisolering i Trekantområdet. Beregn en vejledende pris ud fra BBR, og få en ærlig vurdering af dit hus.",
    intro:
      "Trekantområdet har mange parcelhuskvarterer fra efterkrigstiden og en stor andel huse med fjernvarme. Selv med en lav varmepris kan isolering betale sig – især i huse med uisoleret hulmur og et tyndt isoleret loft.",
    housing: [
      { title: "Efterkrigstidens parcelhuse", text: "Murede huse i ét plan, ofte med 75–100 mm loftisolering og en hulmur, der sjældent er fyldt helt ud." },
      { title: "Huse på skrånende grunde", text: "Vejle og Kolding har mange huse med høj sokkel eller fuld kælder på den ene side, hvilket øger vægarealet." },
      { title: "Rækkehuse fra 1970'erne", text: "Ofte med lette facadepartier af træ mellem murede gavle. Her kan løsningen være en kombination af hulmursisolering og efterisolering af de lette partier." },
    ],
    local:
      "Har I fjernvarme, er den økonomiske besparelse pr. kWh lavere end ved olie eller elvarme. Til gengæld får I et mærkbart bedre indeklima uden kolde vægge og træk. Beregneren viser besparelsen ud fra jeres registrerede varmekilde, så forventningerne er realistiske fra start.",
    towns: ["Vejle", "Kolding", "Fredericia", "Middelfart", "Børkop", "Give", "Christiansfeld", "Lunderskov"],
    faq: [
      { q: "Kan det betale sig at isolere, når vi har fjernvarme?", a: "Ofte ja, men tilbagebetalingstiden er længere end ved dyrere varmekilder. Beregneren viser et realistisk skøn ud fra jeres varmekilde, så I kan tage stilling på et oplyst grundlag." },
      { q: "Isolerer I også rækkehuse med lette facader?", a: "Ja. Murede gavle kan typisk hulmursisoleres, mens lette facadepartier kræver efterisolering. Vi giver ét samlet tilbud på begge dele." },
    ],
  },
];

/** Kun de områder, kunden faktisk dækker (rækkefølge som i kunde.json). */
export const areas: Area[] = kunde.omraader.landingssider
  .map((slug) => allAreas.find((a) => a.slug === slug))
  .filter((a): a is Area => Boolean(a));

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);
