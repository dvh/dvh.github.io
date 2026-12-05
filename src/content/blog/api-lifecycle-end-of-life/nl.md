---
title: 'Omgaan met de end-of-life-fase van de API-lifecycle: best practices voor API-afnemers'
isOriginal: false
---

### Omgaan met de end-of-life-fase van de API-lifecycle: best practices voor developers

![](./image-4649046f.png)

Zoek op _API lifecycle_ en je komt waarschijnlijk allerlei benaderingen tegen, vooral vanuit het perspectief van API-aanbieders. Sommige artikelen beschrijven de API-lifecycle vanaf het ontwerp en de promotie van API's, terwijl andere ook API-afnemers meenemen die API's verkennen en ontdekken. In dit artikel richt ik me op de laatste fase van de lifecycle: de end-of-life-fase van een API en hoe API-afnemers daarmee om moeten gaan.

### API-versies

Er is veel discussie over hoe aanbieders API-versioning zouden moeten implementeren. Sommige best practices raden aan om (major) API-versies in de URL op te nemen, terwijl anderen vinden dat de keuze voor de versie via request headers onderhandeld moet worden. In beide gevallen betekent een nieuwe versie altijd een ander contract tussen client en server, waarmee in feite een nieuwe “interface” ontstaat. Omdat de “I” in API voor “Interface” staat, is elke API-versie in feite een afzonderlijke API. Hoewel mensen _API_ vaak gebruiken als handige term om verschillende versies samen te nemen, noem ik verschillende versies van API's in dit artikel afzonderlijke API's.

### End-of-life-fase

Wanneer een API voor het eerst wordt geïmplementeerd, bevindt hij zich doorgaans in de “active” fase. Dat betekent dat de API actief is en op dat moment door de aanbieder wordt aanbevolen. Na verloop van tijd kan de fase echter veranderen naarmate de API zijn end-of-life nadert. Dit proces bestaat doorgaans uit het deprecaten, sunsetten en uitfaseren van de API, vaak ten gunste van een nieuwe API.

![](./image-d5e765e8.png)

_De end-of-life-fase van een API is de laatste fase van een heel lange lifecycle_

#### Deprecation

Zodra een API door de aanbieder deprecated is, vindt er geen verdere ontwikkeling meer plaats en is de ondersteuning doorgaans beperkt of afwezig. Als er een nieuwe API beschikbaar is, wil de aanbieder waarschijnlijk dat je daarnaar overstapt. Je kunt de deprecated API echter nog steeds zonder problemen gebruiken. Dat gaat ervan uit dat de API-aanbieder best practices volgt voor het _uitfaseren_ van de API: het buiten gebruik stellen ervan.

#### Sunsetting

Als de aanbieder besluit de API uit te faseren, zou hij de lifecycle-fase moeten wijzigen naar _sunset_. Dat betekent dat je zo snel mogelijk moet stoppen met het gebruik van de API, of op zijn minst vóór de aangekondigde _sunset date_. Na die datum wordt de API uitgefaseerd en werkt hij niet meer. Mis of negeer je deze datum en onderneem je geen actie, dan **zullen** de functies van je applicaties die van deze API afhankelijk zijn breken en ophouden te werken.

### Response headers

API-aanbieders streven ernaar hun API-afnemers tevreden te houden en geven daarom essentiële informatie over wijzigingen in de end-of-life-fase. De meest gebruikelijke manier is via servicemails, persberichten, updates op developerportals en andere menselijke communicatiekanalen. Er is echter ook een machineleesbare manier om clients te informeren over (aankomende) wijzigingen in de lifecycle: de Deprecation en Sunset response headers.

#### Deprecation header

De Deprecation header is een response header die aanwezig kan zijn als de opgevraagde API deprecated is. De waarde is een timestamp, die in het verleden of in de toekomst kan liggen. Een timestamp in de toekomst geeft aan wanneer de API deprecated **wordt**, terwijl een timestamp in het verleden aangeeft wanneer de API deprecated **werd**.

#### Sunset header

De Sunset header is een response header die aanwezig kan zijn als de opgevraagde API in de sunset-fase zit. De waarde is een timestamp in de toekomst, die aangeeft wanneer de API uitgefaseerd **wordt**. Daarna reageert de API waarschijnlijk niet meer, dus een timestamp in het verleden heeft geen zin.

Beide headers kunnen vergezeld gaan van een Link header met rel="deprecation" of rel="sunset" om de API-afnemer naar een URL te verwijzen met meer (voor mensen leesbare) informatie over de huidige fase van de API.

> Let op: beide headers zijn geen standaard HTTP-headers, maar voorstellen van API-goeroe [Erik Wilde](https://twitter.com/dret). Op dit moment is [Sunset een RFC](https://datatracker.ietf.org/doc/html/rfc8594) en is [Deprecation een draft](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-deprecation-header-02).

### Implementatie

Hoewel deze headers een nuttige manier zijn om clients te informeren dat er actie nodig is, geven API-aanbieders geen richtlijnen voor het implementeren van deze use cases, omdat dat aan de afnemer is. Een goede implementatie houdt in dat je elke response controleert op de aanwezigheid van Deprecation- of Sunset-headers (of de API periodiek pingt als het de performance beïnvloedt) en vervolgens een mechanisme inbouwt dat je waarschuwt bij kritieke faseovergangen. Je zou response headers kunnen loggen en monitoren, of een notificatiemechanisme in je applicatie kunnen implementeren dat past bij je eisen.

### Conclusie

Ongeacht of je ervoor kiest de hierboven genoemde technische oplossing te implementeren, je blijft afhankelijk van de keuze van API-aanbieders om dit te implementeren. En omdat beide headers nog voorstellen zijn, hebben veel API-aanbieders ze niet geïmplementeerd. Maar ook als ze dat wel doen, kost het implementeren van een waarschuwingsmechanisme voor zulke wijzigingen extra moeite en kan het nieuwe dependencies in je applicatie introduceren. Als je bijvoorbeeld een Slack-webhook gebruikt om je team te informeren, is er een kans dat Slack zelf op een gegeven moment het endpoint dat je gebruikt gaat sunsetten.

De beste manier om kritieke API-wijzigingen te ontdekken is door zelf verantwoordelijkheid te nemen. Zorg dat je geen servicemails mist, houd developerportals in de gaten en houd een actueel beeld van de API's waar je applicaties van afhankelijk zijn door je _API-landschap_ effectief te beheren.
