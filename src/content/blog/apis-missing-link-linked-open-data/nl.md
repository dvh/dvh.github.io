---
title: "Waarom API's de ontbrekende ‘link’ zijn in Linked Open Data"
isOriginal: false
---

![](./image-1.jpg)

Zo'n elf jaar geleden werkte ik bij een startup in Nederland die mensen een eenvoudige manier wilde bieden om andere mensen te vinden in de groeiende jungle van sociale netwerken. Friendster, ICQ, Orkut, Wayn en MySpace (Facebook bestond nog niet) waren maar een paar van de vele online mogelijkheden om in contact te komen met vrienden die je in jaren niet had gezien. Omdat er destijds bijna geen API's beschikbaar waren, moesten we workarounds vinden om de gewenste resultaten te krijgen. We simuleerden een zoekopdracht op elk netwerk, scrapeten de resultaatpagina's, zetten ze om naar XHTML en gebruikten XSL-templates om de HTML-elementen met de zoekresultaten te vinden.

Het onderhouden van de templates, zodat ze bleven werken telkens als de sites hun layout veranderden, werd een vervelende, bijna fulltime, baan. Het was toen dat ik begon te roepen dat iedereen toegang tot zijn data zou moeten bieden via een fatsoenlijke API (in het Nederlands spreek je het uit als "ah-pee", dus het is lekker om het heel hard te roepen).

Het moet rond dezelfde tijd zijn geweest dat het W3C begon te werken aan het Semantic Web. Het modelleren van het uitdijende World Wide Web van de toekomst werd een zaak van universiteiten, met tientallen academici die voorstellen en papers schreven, onder leiding van Sir Tim Berners-Lee zelf. De resultaten bestonden vooral uit papierwerk en een gebrek aan interesse bij de mensen die het zouden moeten gebruiken. Op dat punt gingen de wegen van de snelle en furieuze developercommunity en de academische wereld uiteen.

**De opkomst van data**

Bijna duizenden IP-adressen, mobiele apparaten, petabytes, websites en processortypes later kreeg ik eindelijk mijn API's (het enige dat in de loop der jaren minder werd, was het aantal sociale netwerken). Het groeiende aantal verbonden apparaten weerspiegelde de groeiende vraag naar fatsoenlijke toegang tot data. In 2013 werd de Open Data-beweging in gang gezet door Barack Obama, die pleitte voor transparantie, al snel gevolgd door Eurocommissaris voor de Digitale Agenda Neelie Kroes, die data "[the oil of the 21st century](https://www.youtube.com/watch?v=9Jq4Qy1UeAE)" noemt.

Met de snel groeiende hoeveelheid data die gepubliceerd moest worden, via verbonden apparaten (IoT), sociale netwerken of overheden, kwam de Data Economy echt van de grond. Developers werden zich ervan bewust dat ze deze data daadwerkelijk mochten gebruiken om nieuwe applicaties te maken, waardoor ze er geld mee konden verdienen als ze dat wilden. Maar terwijl de meeste developers vertrouwen op de breed geaccepteerde en door de community omarmde RESTful JSON-standaarden, is veel Open Data nog steeds niet op een developervriendelijke manier beschikbaar en wordt het dus niet gebruikt. Sinds ik twee jaar geleden bij het Nederlandse Linked Open Data-programma kwam, ben ik tot de overtuiging gekomen dat dit een tekortkoming is van de (be)ruchte [vijf sterren van Linked Open Data](http://5stardata.info) van Tim Berners-Lee. Laten we ze snel een voor een bekijken.

**Vijf sterren van Linked Open Data**

_“Make your stuff available on the Web (whatever format) under an open license”_ ★

De eerste ster betekent in feite dat je je data als gescande PDF kunt publiceren als je daar echt voor kiest, maar in welk formaat je je data ook publiceert, maak de licentie open. Gelukkig heb ik dit soort Open Data-publicatie door overheden niet vaak gezien, want voor developers is het vrij nutteloos zonder voldoende metadata. Maar een open directory met alle afbeeldingen van een kunstcollectie is nog steeds fijn om te hebben.

_“Make it available as structured data (e.g., Excel instead of image scan of a table)”_ ★★

Nu komen we ergens. Met statistieken die beschikbaar zijn als Excel kan ik de data kopiëren/plakken, parsen of transformeren, zodat ik ermee kan communiceren.

_“Use non-proprietary formats (e.g., CSV instead of Excel)”_ ★★★

Oké, hoe dan ook, dat is gewoon een principekwestie, denk ik. Tot nu toe is het makkelijk voor datapublishers om ‘driesterren’-data te leveren en voor developers om ermee te werken.

_“Use URIs to denote things, so that people can point at your stuff”_ ★★★★

Uhmm… Wat? Dit is dus waar het Semantic Web om de hoek komt kijken. Laten we dit even parkeren en doorgaan met de volgende ster.

_“Link your data to other data to provide context”_ ★★★★★

In plaats van je eigen data alleen te identificeren met zelf aangemaakte URI's, laat je sommige ervan verwijzen naar bestaande externe URI's. Dus als je een dataset hebt die alle auto's in je straat beschrijft en je wilt van elke auto de fabrikant identificeren, kun je verwijzen naar een externe databron met autofabrikanten in plaats van er zelf een te maken.

**SPARQL, RDF en triplestores**

Je URI's alleen laten verwijzen naar externe URI's (vijf sterren) in plaats van interne URI's (vier sterren) is geen groot probleem. Maar je moet een gigantische sprong maken om de kloof tussen de derde en de vierde ster te overbruggen. Van drie naar vier sterren gaan betekent in feite je data omzetten naar RDF, en dat is een zeer steile leercurve voor zowel datapublishers als -consumenten. Als publisher moet je investeren in je infrastructuur (RDF wordt opgeslagen in gespecialiseerde databases die triplestores heten), kennis en tijd. Om je data te modelleren moet je op de hoogte zijn van de [Linked Data](http://en.wikipedia.org/wiki/Linked_data)-principes en de informatiearchitectuur van je domein. Om Linked Data te consumeren moet je SPARQL kennen, een querytaal om RDF uit triplestores te bevragen. Abstract gezien bestaat RDF uit subject-predicaat-object-expressies die bekendstaan als ‘triples’, die weinig te maken hebben met de vertrouwde en eenvoudige REST API-‘resources’ waarmee we applicaties bouwen. Er zijn manieren om de data te transformeren en de views aan te passen, maar nogmaals, als developer wil ik gewoon een eenvoudige resource zoals ik gewend ben.

Volgens [EU-onderzoeken](https://joinup.ec.europa.eu/sites/default/files/85/31/25/Study_on_business_models_for_Linked_Open_Government_Data_BM4LOGD_v1.00.pdf) is het aantal apps dat met Linked Data wordt gemaakt verwaarloosbaar. En hoewel Linked Data-fanatici zeggen dat “you don’t need API’s because a SPARQL endpoint is an API itself”, vind ik dat vergelijkbaar met de hele wereld leestoegang geven tot je SQL-database. Naast de complexiteit is een ander probleem met SPARQL dat de performance vaak niet toereikend is om realtime data te benaderen. Al die dingen waarvoor je een API gebruikt, zoals caching, monitoring, security, enz., zijn niet beschikbaar als je alleen een SPARQL endpoint aanbiedt. Je kunt geen toegangsniveaus aanmaken of het gebruik van je data per gebruiker monitoren. Dat gezegd hebbende, een lopende discussie is of je data ‘Open Data’ mag noemen als je de gebruiker vraagt een API Key aan te vragen. Naar mijn mening moet ‘open’ verwijzen naar het feit dat het gratis te gebruiken is voor welk doel dan ook, maar het is prima om API Keys te gebruiken om te zien wat er gebeurt, rate-limiting in te schakelen ten behoeve van de gezondheid van de server en contact te houden met afnemende partijen.

**Voordelen van Linked Data**

Dus, is Linked Data waardeloos? Nee. Sterker nog, ik heb tot mijn enthousiasme de kracht van Linked Data in praktijksituaties gezien. Door links toe te voegen aan zowel properties als waarden geef je betekenis en context aan je data. Zo kan _postalcode_ in Dataset A op dezelfde manier worden geïnterpreteerd als _zipcode_ in Dataset B, omdat beide properties linken naar dezelfde definitie in een externe _vocabulary_. Door een link toe te voegen naar de [DBPedia-pagina van Mercedes](http://dbpedia.org/page/Mercedes-Benz) in plaats van alleen de string “Mercedes” te gebruiken, kan ik het logo van het merk, het hoofdkantoor, de CEO en zelfs de populairste bezienswaardigheden in de geboorteplaats van de CEO ophalen als ik dat wil. DBPedia.org is overigens de Linked Data-versie van Wikipedia.

Wanneer je triples gebruikt, geeft SPARQL je de mogelijkheid om verschillende datasets tegelijk te bevragen, ze aan elkaar te linken en queries te maken zoals “Geef me alle auto's in mijn straat van het merk waarvan de CEO in een van de steden woonde waar de band Metallica ooit live heeft opgetreden”. Nu weet ik niet waarom je dat zou willen weten, maar Linked Data maakt dit mogelijk. Je kunt je voorstellen dat dit extreem waardevol kan zijn voor marketeers en wetenschappers, omdat ze niet langer veel tijd hoeven te investeren in enquêtes.

Om dit soort queries mogelijk te maken heb je triples en minstens viersterrendata nodig. Maar om betekenis en context te bieden zodat je je data aan andere datasets kunt linken, werkt een alternatieve route ook. Laat me mijn eigen model voor datapublicatie introduceren.

**Zes sterren van Linked Open Data**

Laten we ster één, twee en drie voor de eenvoud hetzelfde houden. We hebben dus onze CSV, en nu? Nou, waarom geen API aanbieden? Bied een eenvoudige RESTful JSON API aan, zodat developers je data meteen kunnen gaan gebruiken zonder de data steeds te hoeven harvesten. Hier is mijn vierde ster:

_“Bied online toegang via webservices (RESTful JSON API), zodat developers je spullen kunnen gebruiken zoals ze gewend zijn”_ ★★★★

Nu hebben we nog geen Linked Data, maar het is een begin. Maak het publishers makkelijk om na hun CSV-publicatie de volgende stap te zetten. Iedereen kan tegenwoordig een eenvoudige read-only RESTful JSON API maken, dus doe het gewoon. Met een beetje moeite gaan mensen je data consumeren, wat je inzicht geeft of er überhaupt vraag naar de data is. Als niemand het wat vindt, stop dan hier en houd de API draaiende, voor het geval dat. Als mensen het wel wat vinden, is het misschien de moeite waard om na te gaan denken over Linked Data. Maar ook dan hoef je geen uren aan leren of veel geld aan architecten te besteden om door te gaan naar mijn vijfde ster:

_“Voeg context (JSON-LD) toe aan je API, zodat die gelinkt kan worden aan andere datasets, developers weten wat de data betekent en Linked Data-enthousiastelingen hem naar RDF kunnen omzetten, in triplestores kunnen opslaan en SPARQL kunnen gebruiken als ze dat willen”_ ★★★★★

Door dit geweldige ding genaamd [JSON-LD](http://json-ld.org) toe te voegen, kunnen we links en context toevoegen met geldige JSON, zelfs aan bestaande API's zonder de backwards compatibility te breken. JSON-LD werd in 2014 een officiële W3C Recommendation en is bedoeld om de kloof tussen API's en Linked Data te overbruggen. Je kunt JSON-LD aanbieden via content negotiation, maar je kunt er ook voor kiezen om in de response headers naar de contextbestanden te linken. Persoonlijk geef ik de voorkeur aan content negotiation (application/ld+json) en neem ik links op in de JSON-resource zelf, zodat die makkelijk te consumeren is.

Het mooie van JSON-LD is dat er in veel populaire talen libraries beschikbaar zijn om elke resource naar RDF om te zetten zonder dat je ook maar iets van RDF hoeft te weten. Hiermee hebben we mijn zesde en laatste ster bereikt:

_“Zet je JSON-LD-resources om naar RDF, sla ze op in triplestores en bied een SPARQL endpoint aan, zodat mensen SPARQL kunnen gebruiken om je data te benaderen”_ ★★★★★★

Daar zijn we dan. Door deze stappen te volgen hebben we een complete set Linked Open Data, inclusief een makkelijk te gebruiken RESTful JSON(-LD) API, zonder onzekere investeringen met een lage ROI na het aanbieden van driesterrendata. Developers blij, publishers blij, academici blij. Als API-verslaafde geloof ik echt in de voordelen van Linked Data. Maar om de ultieme manier te bereiken om je data te publiceren, moet je deze zes sterren in gedachten houden. Want zoals de wereld niet meer zonder goede API's kan, kan Linked Data dat ook niet. Laten we de kloof overbruggen en het beste van beide werelden samenbrengen.

_De 'zes sterren' worden ook genoemd in een interessant artikel over dit onderwerp van ProgrammableWeb van vorige week: "How Linked Data solved a digital age marketing problem"._
