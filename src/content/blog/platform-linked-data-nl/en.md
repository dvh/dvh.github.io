---
title: 'Platform Linked Data Nederland: to be continued...'
isOriginal: false
---

Yesterday the Linked Open Data congress took place in Hilversum. This congress, organised by [Platform Linked Data Nederland](http://www.pilod.nl/) (until yesterday better known as Platform Implementatie Linked Open Data), was the 'grande finale' of the past PILOD year. The successor to the Pilot Linked Open Data initiative, started in 2012, began with the kickoff meeting in The Hague on 13 November 2013.

For the past 7 months I had the privilege of being _lead_ of the case 'Linked Data for developers'. My problem was clear: a gigantic gap between the developer community and the Linked Data community. On the one hand I heard developers shouting that “the semantic web does not exist” and “that they have been working on it for 20 years”, and on the other hand there was the Linked Data world, which labelled Linked Data as the holy grail and shouted “that a SPARQL endpoint is also an API”.

The noble task fell to me of bringing the best of both worlds together. During developer meetings I preached the usefulness of Linked Data, and during Linked Data meetings I took to the barricades for developers, shouting that 'we' want APIs, REST and JSON.

While the case was merged, pulled apart and frequently changed name and approach, my goal remained the same: bridging the gap. On 16 January 2014, of all days the day I was playing a home game because a PILOD meeting was taking place at [Freshheads](http://www.freshheads.com) HQ in Tilburg, I was given a helping hand by the W3C. JSON-LD, which was supposed to be the very solution to precisely my problem, was accepted as an official W3C standard.

From that moment on, the approach of the case became a lot simpler. We would convert data to this format to see whether it really was the solution. To make the story a bit juicy, we would link disabled parking spaces in Amsterdam via the Waag Society to Open Data from the RDW licence plate register, so that disabled people could exchange parking spaces among themselves and parking attendants could see whether it was right that a red Peugeot was parked in a space where a blue Nissan should actually be.

Lack of time soon turned out to become a problem (after all, there were also meetings, presentations, research, regular work at Freshheads, and in my case [beer had to be brewed](http://www.brouwtoren.nl) as well), so we focused specifically on the research into [JSON-LD](http://json-ld.org). Together with [John Walker](http://twitter.com/wohnjalker) of Semaku we developed a test version of the KentekenAPI: RDW data enriched with JSON-LD.

The simplicity with which meaning and links can be added to developer-friendly APIs by means of JSON-LD, and the possibility of converting it to RDF, have even led me to dare to state that [Tim Berners-Lee's 5 star model](http://5stardata.info) is not the right way to publish Open Data. The final result of the case is therefore a new 6 star model, with the API as an intermediate step. Yesterday this even earned me my own mug, a nice reference to the [well-known mug with 5 stars](http://www.w3.org/DesignIssues/diagrams/lod/597992118v2_350x350_Back.jpg). So it has a special place in the office:

![](./image-1.jpg)

Although I am aware that I have stepped on a few toes and, rightly or wrongly, have put the cat among the pigeons, the good news is that there is indeed a solution that makes everyone happy. JSON-LD is the way to go if you want to publish Open Data with the aim of developers consuming it. The question now is what you should do if you already publish RDF and therefore want to take a step back to make the data attractive to developers after all.

That seems to me a fine subject for research next year. Yesterday it was announced that Platform Linked Data Nederland will continue until at least 2017. Given the great experiences I have had over the past 7 months, the passionate and interesting people I have got to know and the fantastic things I have learned about Linked Data, I would like to continue my mission and do my bit to take Linked Data to the next level.

I would like to take this opportunity to thank everyone involved enormously for the brainstorming sessions, meetings, feedback, help, knowledge sharing and lame jokes over the past PiLOD year. Until next time!
