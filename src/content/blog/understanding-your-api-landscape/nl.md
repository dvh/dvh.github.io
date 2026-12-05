---
title: 'Je API-landschap begrijpen en beheren: een gids voor developers en architecten'
isOriginal: false
---

Als API-experts het over het _API-landschap_ hebben, bedoelen ze meestal alle API's die door een organisatie worden **aangeboden**. [Anderen definiëren het landschap breder](https://apilandscape.apiscene.io), met daarin alle stakeholders in de _API-economie_. Dat bredere perspectief omvat ook tools voor het beheren, testen en ontwerpen van API's. Hoewel sommigen zich liever richten op “alle API's die er zijn”, vind ik het belangrijk om in te zoomen op de API's die binnen een organisatie worden **gebruikt**. Naarmate organisaties groter worden, neemt ook het aantal gebruikte API's toe. In dit artikel ga ik in op het belang van inzicht in je API-landschap en de voordelen van het actueel houden ervan.

### Een API-landschap in beeld

Om te laten zien hoe een API-landschap eruitziet, kijken we wat beter naar ons eigen landschap. We hebben op dit moment meerdere projecten draaien:

- Apiwatch: onze SaaS-tool om je API-landschap en API-dependencies te beheren en te monitoren.
- [Postcode API](https://www.postcodeapi.nu): ons _API-as-a-Product_ dat adresvalidatie biedt, specifiek voor Nederland.
- [Brouwtoren](https://www.brouwtoren.nl): hoewel deze microbrouwerij geen IT-bedrijf is, proberen we processen zoveel mogelijk te automatiseren met API's.

![](./image-bb2c2ba7.png)

_Ons API-landschap bestaat uit meerdere API's die in verschillende projecten worden gebruikt_

### Integratie met programmeerbare tools

Zoals je ziet, hebben we onze projecten via webhooks en API's geïntegreerd met verschillende programmeerbare tools om onze werkzaamheden te stroomlijnen:

- [Moneybird](https://moneybird.com): verzorgt onze boekhouding.
- [Stripe](https://stripe.com): onze Payment Service Provider (PSP).
- [Todoist](https://todoist.com): geplande taken die een handmatige controle vereisen.
- [Mailerlite](https://mailerlite.com): mailings en marketingautomatisering.
- [Slack](https://slack.com): geautomatiseerde notificaties in onze interne communicatiekanalen.
- [Sumup](https://sumup.com): onze pinautomaat en ons Point Of Sale (POS)-systeem.
- [Giftup](https://giftup.com): uitgifte en inwisseling van cadeaukaarten.

### API-verstoringen

Zelfs in ons relatief kleine API-landschap zijn we flinke problemen met onze API-integraties tegengekomen, die tot verstoringen in onze workflows leidden. Enkele opvallende incidenten:

- Een grote storing bij Slack, waardoor we notificaties misten.
- We gebruikten een uitgefaseerde versie van de Todoist API, waardoor verwachte taken niet werden aangemaakt.
- Gepland onderhoud aan de Moneybird API, waardoor facturen niet werden verstuurd zoals bedoeld.

Gelukkig konden we dankzij ons heldere overzicht van het API-landschap deze problemen snel identificeren en direct oplossen. Weten welke API-versies in gebruik zijn, waar ze zijn geïntegreerd en wie verantwoordelijk is voor de integratie, maakt het oplossen van bugs een stuk eenvoudiger.

> Het is goed om op te merken dat bedrijfskritische processen altijd fallback-mechanismen zouden moeten hebben, maar dat het aan jou is om te bepalen wat als bedrijfskritisch geldt. In ons geval werden gemiste notificaties en taken alleen als onhandig beschouwd, en konden we de betreffende facturen handmatig versturen omdat we op de hoogte waren van het onderhoudsvenster van Moneybird.

### Zicht houden op het API-landschap

Als enige architect van onze projecten zou je kunnen aannemen dat ik ons API-landschap goed ken. Toch merk ik dat ik, om op de hoogte te blijven van mogelijke updates, gepland onderhoud en andere servicemeldingen, nu al zeven verschillende developerportals regelmatig in de gaten houd.

Voor grotere organisaties met meerdere onafhankelijke teams wordt het daarom cruciaal dat solution architects of lead developers de API's die in hun projecten worden gebruikt nauwlettend volgen. Ze zouden ook wijzigingen, nieuwe projecten of API-integraties moeten doorgeven aan degenen die verantwoordelijk zijn voor het bijhouden van het overkoepelende API-landschap van de organisatie. Of, nog beter, het kan een gezamenlijke inspanning zijn waarbij het API-landschap collectief wordt bijgewerkt.

Een actueel API-landschap biedt niet alleen het voordeel van een overzicht van de API's die in gebruik zijn, maar dient ook als kennisbank voor andere teams binnen de organisatie. Als je kunt achterhalen wie een API heeft geïmplementeerd en met welk doel, zou het zonde van de middelen zijn om je collega's niet om hulp te vragen wanneer dat nodig is.

### Don’t Repeat Yourself

Het principe “Don’t Repeat Yourself” (DRY), dat veel wordt toegepast in softwareontwikkeling, geldt ook voor de globale architectuur. Waarom meerdere PSP's implementeren of voor elk project andere boekhoudsoftware gebruiken? Net zoals je code hergebruikt, kun je ook tools hergebruiken over projecten heen. Een paar redenen om deze aanpak te omarmen:

- Ervan uitgaande dat je niet voor elk project een andere programmeertaal gebruikt, kun je implementatiecode, tests en andere resources eenvoudig hergebruiken binnen je organisatie en ze in de loop van de tijd steeds verder verbeteren.
- Het minimaliseren van externe API-dependencies is gunstig. Hoewel het gebruik van externe tools ter vervanging van bedrijfskritische functionaliteit extra API-dependencies introduceert, maakt het gebruik van dezelfde API-versie voor elk project het monitoren op updates eenvoudiger. Wanneer een API-versie zijn [end-of-life](https://medium.com/@dvh/dealing-with-the-api-lifecycles-end-of-life-phase-best-practices-for-api-consumers-3479aaf4eff9) nadert, wordt het migreren van je implementatie naar een andere versie een eenmalige worsteling.
- De keuze voor een specifieke tool wordt doorgaans na zorgvuldige afweging gemaakt. Als je denkt dat een andere tool beter is voor een project, is hij waarschijnlijk beter voor alle projecten. Door de implementatie in een microservice te verpakken, wordt het eenvoudiger om onderliggende tools zo nodig te vervangen.

![Schema van ons aanmeldproces met AWS Lambda-functies als wrappers voor API-integraties](./image-c634df2a.png)

_We verpakken onze API-integraties in AWS Lambda-functies, zodat de onderliggende tools zo nodig makkelijker te vervangen zijn_

### Je eerste API-landschap opzetten

Voordat je het actueel kunt houden, moet je eerst je initiële API-landschap opzetten. Een volledig overzicht krijgen van alle API's die in je organisatie worden gebruikt kan tijdrovend zijn, dus het is een goed idee om je collega's te betrekken bij het inventariseren van de API's die in hun projecten worden gebruikt. Een andere handige manier om API-dependencies in je projecten te vinden, is je codebase te scannen (bijvoorbeeld door je repositories op GitHub te doorzoeken) op termen als ‘API’ of ‘SDK’. Leg voor elke API ten minste de volgende informatie vast:

- Naam en versie van de API
- Link naar het developerportal en/of de statuspagina, indien beschikbaar
- Verantwoordelijke contactpersonen binnen de organisatie
- Naam van het project of de functie die van de API afhankelijk is

Sla al deze informatie gewoon op in een spreadsheet, deel die binnen je organisatie, en voilà! Je hebt zojuist je API-landschap gemaakt!

#### Apiwatch

Een andere optie is Apiwatch, een gratis tool die wij hebben ontwikkeld en die een deelbaar en doorzoekbaar API-landschap biedt. Naast de voordelen van een spreadsheet biedt Apiwatch een gedeelde inbox voor API-servicemails, zodat je hele team er toegang toe heeft. Bovendien hebben we de developerportals en statuspagina's van de meeste publieke API's al in kaart gebracht, zodat jij ze niet hoeft op te zoeken. We werken op dit moment ook aan een betaald abonnement, met onder meer monitoring van je API-landschap en het proactief informeren van je hele team over wijzigingen in de lifecycle van de API, downtime of andere problemen die je aandacht vragen.

![](./image-df237a90.png)

_Een API-landschap in Apiwatch_

### Conclusie

Ontwikkelteams gebruiken een breed scala aan tools om softwareapplicaties te bouwen, testen en deployen. Deze tools zijn in te delen in verschillende categorieën, waaronder ontwikkelomgevingen, code-editors, versiebeheersystemen, build- en package managers, testframeworks en deployment- en monitoringtools.

Als het echter gaat om het integreren van API's, hebben de meeste teams beperkt zicht op welke API's worden gebruikt, waar ze worden gebruikt en door wie. Inzicht in en het actueel houden van een API-landschap is cruciaal voor organisaties die meerdere API's gebruiken. Door de API's die in projecten worden gebruikt nauwlettend te volgen en essentiële informatie vast te leggen, zoals namen, versies, links naar developerportals en verantwoordelijke contactpersonen, kunnen organisaties een volledig overzicht van hun API-landschap krijgen. Dat overzicht helpt niet alleen om problemen snel te identificeren en op te lossen, maar dient ook als waardevolle kennisbank voor andere teams binnen de organisatie.

Om het initiële API-landschap op te zetten, kunnen organisaties collega's betrekken bij het inventariseren van de API's die in hun projecten worden gebruikt en hun codebase scannen op API-dependencies. Als alternatief bieden tools als Apiwatch een handige oplossing met een deelbaar en doorzoekbaar API-landschap, samen met een gedeelde inbox voor API-servicemails.

Door een actueel API-landschap bij te houden, kunnen organisaties zorgen voor soepelere workflows, effectief bugs oplossen en hun middelen optimaal inzetten, wat uiteindelijk bijdraagt aan meer efficiëntie en samenwerking binnen de organisatie.
