---
title: "Why 'Developer Experience' is crucial for the Omgevingswet"
isOriginal: false
---

![](./image-1.jpg)

History is currently being written in the Netherlands. The Omgevingswet (Environment and Planning Act) passed last year, which with 349 legal articles is to replace 26 current laws with more than 4,500 legal articles and is therefore one of the largest legislative changes since the introduction of the Constitution, is causing a landslide within the IT landscape of Netherlands Inc. From 2018, all municipalities, provinces, water boards and central government services must be organised in such a way that all important environmental matters, such as applying for a permit, can be arranged at the push of a button.

To achieve this, all decentralised information systems will have to be seamlessly connected to each other, which besides political obstacles also brings a lot of technical challenges. For example, information is not structured in the same way everywhere, the update frequency often differs per source, and there is no standard for the way the data is made accessible. Although these issues correspond to the _nice to haves_ that are a topic of conversation within the Open Data movement, for the objectives of the Omgevingswet it is essential to find answers to them.

## Spatial Data on the Web

The search for these answers is now in full swing. From various corners within government, initiatives are emerging that are meant to contribute to finding solutions and to accelerating innovation and development trajectories, in order to be ready in time with the reforms needed to find enough hands to get this heavy job done. Because while 2018 is coming ever closer, specialised developers are becoming ever scarcer.

With Apiwise we are involved in the #Geo4Web testbed of Geonovum and in the development of a geodata platform for the [Kadaster](http://www.kadaster.nl/). For the #Geo4Web research 'Spatial Data on the Web' we focus in particular on discovering best practices for making geographic information accessible, so that machines can index and interpret the data. Because why would you write an algorithm yourself that answers the human question _"Where within 5 kilometres of the other side of my current location am I allowed to start a brewery?"_, when (search) machines such as Google are already very good at that?

Despite frantic attempts to get the geodata indexed and interpreted by means of structured data markup and other forms of access, the big search engines such as Google and Bing do not yet seem very interested in gigabytes of geographic information. Not even when it is served on a silver platter. So should we write those algorithms ourselves after all? Not as far as we are concerned.

## Solvability

Of course we are not going to waste time, money and effort reinventing the wheel. It is an illusion to think that a handful of developers involved with the Dutch government are just going to tackle this problem before 2018. Our conclusion is therefore that this small group should not concentrate on _solving_ the problem, but on the _solvability_ of the problem. Because by serving data in as many forms as possible, both _machine-friendly_ and _developer-friendly_, you reach a gigantic group of _clients_ that can potentially help to actually solve the problem.

For example, a machine (search engines, knowledge graphs, supercomputers and digital assistants such as Apple's Siri or Google Now) could gather the information, any random _citizen-developer_ could just invent a killer app, and it opens doors to parties that would otherwise not even have come into view. There are, for example, far fewer software developers specialised in geostandards than in web standards, which means that under market forces the supply is smaller than if data were also served via web standards.

## Developer Experience

To be able to tackle one of the biggest IT challenges in our national history ever, we need as many resources as possible, human and machine. By serving this _Large Set of Unknown Developers_ and _Large Set of Unknown Devices_ as well as possible, the chance of success is greatest. To get good developers on board, who are generally as headstrong as they are scarce, it is crucial to pay sufficient attention to the so-called [Developer Experience (DX)](https://www.ensie.nl/dimitri-van-hees/developer-experience-dx):

> _"DX: Facilitating better user experiences by making app development easier for developers." - [UX Magazine](https://uxmag.com/articles/effective-developer-experience)_

## Time To First Successful Call

Everything stands or falls with the _Time To First Successful Call_, the time a developer needs to get started with an offered service or dataset for the first time. By way of illustration: an XML SOAP service with a 150-page PDF manual most likely results in a higher _TTFSC_ than a RESTful JSON API that works out of the box with the most common client libraries from the developer community. The lower the _TTFSC_, the higher the contribution of developers. Holding on to traditional and domain-specific standards results in a lower _DX_ and therefore a higher _TTFSC_. There is nothing wrong with that, but for extra resources you will then have to fish in a smaller pond.

Offering a good _DX_ is a challenge in itself, and since in the context of the Omgevingswet we are also dealing with multiple domains, it is important to start by removing this distinction. After all, data always consists of ones and zeros, whether the data says something about a location, a person or a car. This makes a fundamental difference to the interpretation of the data, but technically it makes no difference at all. From the geo domain, in the context of #Geo4Web, an interview with us about this was recently published in GIS Magazine: "Apiwise focuses on the accessibility of Open Data".

## International

Finally, because developers are spread all over the world, it is of great importance to look beyond just the Netherlands. That is why we have called in the help of the leading blog in the field of API development, where we may publish an English-language series of blog posts about the current developments in the Netherlands. Our first contribution is already online: "How APIs Will Address the Challenges of Holland's Biggest IT Project Ever".

The next contribution will follow soon and will also be accompanied by our big _Open Data Developer Experience Survey_. Because although we call ourselves experts in the field of _Developer Experience_ and are happy to advise organisations on it, it never hurts to actually just ask. To be continued!

Oh yes, if you find this interesting material and are looking for an internship: we offer internships ;-)

Source: `blog.apiwise.nl/waarom-goede-developer-experience-cruciaal-is-voor-slagen-omgevingswet`
