---
title: 'Postcode API 2.0'
isOriginal: true
---

![](./image-1.jpg)

Groot nieuws! Deze week hebben wij [Postcode API](http://postcodeapi.nu/) geadopteerd van onze voormalige werkgever en vrienden van [Freshheads](http://www.freshheads.com/) (die overigens nog steeds [op zoek zijn](http://www.freshheads.com/vacatures) naar developers, hint!). Dit houdt in dat we volle bak aan de slag kunnen met de lang beloofde nieuwe release van de populaire gratis API die op basis van Open Data informatie zoals straat, plaats en geolocatie bij een postcode teruggeeft.

De huidige versie is bij wijze van test in de avonduren ontwikkeld en voldoet niet meer aan de eisen waar een moderne API aan moet voldoen. We hebben daarom de feedback van de afgelopen jaren verzameld en zo een nieuwe feature lijst opgesteld voor de nieuwe release, die wij van scratch af aan volgens de nieuwste technieken zullen ontwikkelen.

In onze API filosofie hanteren wij de _design-first_ aanpak zodat we de gewenste specificaties, architectuur en features vooraf kunnen modelleren in een blauwdruk. Om zeker te zijn dat we geen wensen over het hoofd zien hebben we besloten om deze blauwdruk, een [Swagger](http://swagger.io/) specificatie om precies te zijn, Open Source beschikbaar te stellen en zo de community de mogelijkheid te geven suggesties te doen, discussies te voeren, of een eigen spec te maken middels een _fork_ van onze Github repository: `github.com/apiwise/postcodeapi`.

Enkele van de nieuwe features die wij voor ogen hebben zijn:

- Toevoegen van [HAL](http://stateless.co/hal_specification.html) Hypermedia, zodat het eenvoudiger wordt om door de API te navigeren
- Ondersteuning voor huisnummer toevoegingen en letters
- Afstandberekening
- Zoeken op straal
- Fuzzy search op straatnaam
- GeoJSON om gebieden op kaartjes te plotten
- Betere documentatie en code voorbeelden

Via hypermedia zal versie 2.0 van de Postcode API daarnaast links bevatten naar onze nieuwe API, de _Plaats API_. Deze API bevat informatie over provincies, gemeentes en woonplaatsen en de mogelijkheid om middels [natural language processing](https://en.wikipedia.org/wiki/Natural_language_processing) plaatsnamen met verschillende schrijfwijzen te kunnen mappen naar één resource (bijvoorbeeld 's-Hertogenbosch versus Den Bosch). Als de Plaats API gereed is werkt het bovendien met standaard overheid identifiers, zodat links naar externe datasets eenvoudig gevonden en gevolgd kunnen worden.

Meehelpen met de specs? Ga naar onze Github repository en schroom niet om forks te maken of issues te openen!

Bron: `blog.apiwise.nl/postcode-api-2-0`
