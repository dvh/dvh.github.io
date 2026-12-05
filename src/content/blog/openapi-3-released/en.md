---
title: 'Stable successor to Open API Specification 2.0 (formerly Swagger) finally ready'
isOriginal: false
---

![](./image-1.jpg)

Big news in the API world: the long-awaited successor to OASv2 (better known to many as [Swagger](https://swagger.io/)) is finally here! Yesterday the [Open API Initiative announced](https://www.openapis.org/blog/2017/07/26/the-oai-announces-the-openapi-specification-3-0-0) that version 3.0 of the Open API Specification (OAS) is finally _final_. Thanks to the collaboration between various big parties such as Google, Microsoft, IBM and Adobe, the Open Source Community and individual API developers, API users and API architects, this version of the popular API modelling language promises to be an enormous step forward for the API economy.

After the adoption by the Linux Foundation at the end of 2015, the further development of Swagger gained momentum. Besides Swagger, [RAML](https://raml.org/) and [Apiary](https://apiary.io/) in particular were popular means of drawing up API specifications, each with their own pros and cons. A big downside of this 'competitive battle' was that different communities lived side by side. With the creation of one new standard, to which the companies behind RAML and Apiary themselves also contributed, these communities come together and can join forces. Certain drawbacks of Swagger notwithstanding, it is mainly the community advantages that lead us at our company Apiwise to recommend the use of Swagger for most projects.

One of the drawbacks of Swagger (or OASv2, depending on what you call it) that bothers us most is the lack of support for different media types. If an API response, for example, has to return both plain JSON (application/json) and Linked Data in the form of JSON-LD (application/ld+json), this cannot be modelled with Swagger. Another practical example we deal with in government projects is the difference between media types per status code. If you want to return error messages such as a _404 not found_ via the [RFC-7807](https://tools.ietf.org/html/rfc7807) standard (application/problem+json), that is impossible to model with the 'old' spec. Of course we too [contributed a (small) bit](https://github.com/OAI/OpenAPI-Specification/issues/146#issuecomment-127934590) to the new Open API Specification, and we are therefore extremely pleased that this is ultimately one of the features that made it into the new release of Swagger's successor.

OASv3 also comes with many more _killer features_, such as extensive support for semantic versioning, support for callbacks, more extensive example responses and, last but not least, describing _webhooks_. You can find all features of the Open API Specification 3.0 in the project's [Github repository](https://github.com/OAI/OpenAPI-Specification/blob/master/README.md).

Although the release of OASv3 is great news, in production environments we will have to make do with _good old_ Swagger, RAML, Apiary, or something else for a while yet. This is because OASv3 is not _backwards-compatible_. This means that tools, libraries, frameworks, visualisations and countless other applications that were once made for Swagger are not _compatible_ with the latest version and need to be drastically adapted to work with OASv3 as well.

All in all, I am convinced that the release of OASv3 will in time make the life of the _API Evangelist_ even rosier, and that better APIs can be developed, so that systems, apps, 'things' and other _clients_ can interact with each other even more easily and better, for the benefit of better services to the end user, cost savings, new business opportunities and answering societal questions. It takes a while, but then you've really got something... ;-)

Source: `www.apiwise.nl/blog/opvolger-swagger-oasv3-eindelijk-klaar`
