---
title: 'Postcode API 2.0'
isOriginal: false
---

![](./image-1.jpg)

Big news! This week we adopted [Postcode API](http://postcodeapi.nu/) from our former employer and friends at [Freshheads](http://www.freshheads.com/) (who, by the way, are still [looking for](http://www.freshheads.com/vacatures) developers, hint!). This means we can get fully to work on the long-promised new release of the popular free API that, based on Open Data, returns information such as street, city and geolocation for a postcode.

The current version was developed as a test in the evenings and no longer meets the requirements a modern API must meet. We have therefore collected the feedback of the past years and used it to draw up a new feature list for the new release, which we will develop from scratch using the latest techniques.

In our API philosophy we use the _design-first_ approach, so that we can model the desired specifications, architecture and features in advance in a blueprint. To make sure we do not overlook any wishes, we have decided to make this blueprint, a [Swagger](http://swagger.io/) specification to be precise, available as Open Source, giving the community the opportunity to make suggestions, hold discussions, or create their own spec by means of a _fork_ of our Github repository: `github.com/apiwise/postcodeapi`.

Some of the new features we have in mind are:

- Adding [HAL](http://stateless.co/hal_specification.html) Hypermedia, making it easier to navigate through the API
- Support for house number additions and letters
- Distance calculation
- Radius search
- Fuzzy search on street name
- GeoJSON to plot areas on maps
- Better documentation and code examples

Via hypermedia, version 2.0 of the Postcode API will also contain links to our new API, the _Plaats API_. This API contains information about provinces, municipalities and towns, and the ability to use [natural language processing](https://en.wikipedia.org/wiki/Natural_language_processing) to map place names with different spellings to one resource (for example 's-Hertogenbosch versus Den Bosch). Moreover, once the Plaats API is ready, it works with standard government identifiers, so that links to external datasets can easily be found and followed.

Want to help with the specs? Go to our Github repository and don't hesitate to create forks or open issues!

Source: `blog.apiwise.nl/postcode-api-2-0`
