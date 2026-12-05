---
title: 'The new API register: REST-only and OpenAPI-first for maximum Developer Experience'
isOriginal: false
---

The [API register](https://apis.developer.overheid.nl/apis) is getting a major
upgrade. We are deliberately choosing a REST-only and OpenAPI-first approach,
so that we can benefit optimally from modern standards and tooling. This not
only brings benefits for developers, but also makes for a simpler, more
consistent and future-proof register. In this blog you can read which choices
we are making, why we are making them and which new possibilities the API
register will soon offer.

## REST-only

The vast majority of the API register consists of REST/JSON (113) and REST/XML
(27) APIs. Because APIs can return both JSON and XML, these can be merged into
simply "REST". In addition, there are a few OData APIs (4), which despite their
own protocol are essentially RESTful and moreover can be described well with an
OpenAPI Specification (OAS). So we are adding these to the REST cluster as
well.

### Geoservices

For geoservices, we see that traditional standards such as WFS (3) and WMS (1)
are increasingly being replaced by [OGC API](https://ogcapi.ogc.org/), which is
preferred over the older services. [PDOK](https://www.pdok.nl/), for example,
is working on offering all geo datasets as OGC API. The nice thing about OGC API
is that it is fully RESTful and therefore fits well within our new approach.

### Exceptions

Besides these dominant groups, there are a few exceptions: GraphQL (1), CKAN
(1), Atom (1) and Socrata (1). Keeping the entire API register flexible for
these four remaining types does not outweigh the benefits of a REST-only
register. That is why we have decided that, for the time being, there is no
longer a place for these few exceptions. GraphQL certainly has potential, but
only deserves its own place once it is more widely adopted. Until then, we
stick to the 'comply or explain' list, where REST APIs in combination with the
mandatory standards
[OAS](https://www.forumstandaardisatie.nl/open-standaarden/openapi-specification)
and
[REST-API Design Rules (ADR)](https://www.forumstandaardisatie.nl/open-standaarden/rest-api-design-rules)
can contribute a lot to the Developer Experience of both API consumers and API
providers.

## OpenAPI-first

Because all APIs in the new register can be described with OAS, we can get the
maximum benefit from all the tooling available for OpenAPI. OAS also becomes
the source for the information we can offer in the register.

Let's look at what we can move from the current metadata to OAS:

| Property                 | OpenAPI equivalent                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name                     | The name of an API is expressed in OAS. The field intended for this, `info.title`, is even mandatory within the OAS standard, so we assume it is always filled in.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Description              | The field `info.description` can be filled with the description of the API. It is not mandatory, but from the API register we do encourage including the information here. Incidentally, we do not rule out that this will become a mandatory field in a future version of ADR.                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Type                     | Will be dropped. We have just concluded that the register will be REST-only.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Contact                  | We currently ask for optional contact details (email, phone, url), but from ADR 2.1 onwards the `info.contact` object of OAS is mandatory. ADR prescribes that `name`, `email` and `url` are filled in, and with relevant information at that. So not the general customer service email address and the organisation's website, but the contact details of the team responsible for the API, ideally with a link to, for example, an issue tracker so that issues can be reported directly.                                                                                                                                                                                                                            |
| Authentication           | Just as an API can return both XML and JSON, an API can have different endpoints secured in different ways. In OAS this is expressed with the `securitySchemes` object, so we will use that for this as well. Notable detail: from OpenAPI 3.1 onwards, `mutualTLS` is also supported.                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Environments             | Currently, (at most) three different endpoints can be specified for production, acceptance and demo. In practice there may be more or fewer, possibly also with different names. OAS created the `servers` object for this.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| Documentation URL        | A link to functional documentation can be placed in the `externalDocs` object.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| Terms of use             | The statistics show that the terms of use are almost always set to the default value. This means, for example, that every API in the register claims to have a 99.5% availability guarantee. Although OAS offers no way to express further details, apart from a link to `termsOfService`, there is a working group at [Kennisplatform API's](https://developer.overheid.nl/kennisbank/api-ontwikkeling/communities/kennisplatform-apis/) that is researching this and wants to standardise it. That is why we have decided to join this working group and wait for a standardised way to record SLAs for government APIs, which we can include in OAS via a link from `termsOfService` or possibly our own extensions. |
| Reference implementation | This field currently makes it possible to indicate which reference implementation an API is based on. Because it has never been filled in, we are leaving it out for the time being.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |

### Link with organisation

An important change compared to the current API register is the link with the
organisation. Currently, the associated organisation is hard-linked to the
[Register van Overheidsorganisaties (ROO)](https://organisaties.overheid.nl/).
If an organisation, such as
[Golden API winner SURF](https://www.geonovum.nl/nieuws/gouden-api-award-voor-open-onderwijs-api-van-surf),
does not appear in this register, it cannot add APIs. In addition, the
registration process is currently completely open, which means that anyone can
add APIs on behalf of an organisation. This is, just like a Golden API not
being able to be in the API register, undesirable, so we are going to change
this.

#### New situation

From now on, an organisation will be identified via API credentials. This way,
the responsibility for adding and managing an API in the API register lies
entirely with the organisation offering the API. We will issue these
credentials manually to organisations, which also allows us to make exceptions
for organisations that are active in the public domain but do not appear in the
register of government organisations.

#### Link with TOOI

Organisations that do appear in ROO will be linked to
[TOOI](https://standaarden.overheid.nl/tooi) (Thesauri en Ontologieën voor
Overheidsinformatie), where the linked data identifiers for government
organisations are recorded. Example:

1. The URI of "Directoraat-generaal Belastingdienst" is:
   https://identifier.overheid.nl/tooi/id/oorg/oorg12368.
1. By using this URI, links can easily be made between the API register and
   other pages; for example, someone can directly retrieve all APIs of an
   organisation without knowing our internal identifiers.
1. Via the TOOI API, extra information about this organisation can be found,
   such as `alternatieveNaam` or `afkorting`. This allows us to simply show
   "Belastingdienst" instead of "Directoraat-generaal Belastingdienst".
   Resource of the TOOI API:
   `https://api.standaarden.overheid.nl/v1/overheidsorganisaties/https%3A%2F%2Fidentifier.overheid.nl%2Ftooi%2Fid%2Foorg%2Foorg12368`.

## API-first

For the new API register we are taking an API-first approach. This means that
the entire application can be "operated" via an API, with a separate front-end
talking to it to make things easier for human visitors. This approach makes it
easier to set up automatic synchronisation with, for example, CI/CD pipelines,
to build your own front-ends, or to integrate the register into existing
portals. If the Belastingdienst or a municipality wants to show an overview of
all their APIs on their own portals, including all the benefits the API
register offers, they can do so by querying our API and filtering on the
organisation in question. Moreover, separating it from the front-end makes our
codebase smaller and therefore more manageable to share with other
organisations that want their own API register and want to contribute to the
codebase.

![Diagram: the API of the API register with a database, used by the API register front-end, external CI/CD pipelines and external developer portals.](./diagram-1.en.svg)

### Managing APIs

Once an organisation has API credentials, the API above can be used to add new
APIs or update them. With a simple `POST` request containing the OAS location,
a new API can be added to the register. After that, the API register will check
daily whether a change has occurred in the OAS. If so, the register is updated
with the latest information and the ADR score is determined again.

#### Updating an API

Of course it is also possible to force a change by sending a `PUT` request with
the OAS location to the API. This updates the register immediately and also
determines the ADR score again.

#### Deleting an API

Should a wrong API accidentally end up in the register, we can remove it on
request. However, it is not possible to remove an API from the register in an
automated way. The reason for this is that "removing" an API is actually a
change in the API lifecycle; when an API is phased out, this is often because
there is a (new) alternative, such as a new version. Existing users of the API
are not always aware of this and would like to know whether the API is down, or
whether it is their fault that they no longer get a response. An API that is no
longer available will be treated by us as _Retired_, and will remain findable
in the API register with that status.

## API lifecycle status

One of the new features is therefore communicating the API lifecycle status.
Although the full API lifecycle often starts with design, development,
validation, evaluation, etc., here we focus on the so-called
_end-of-life-phase_:

![Diagram: the lifecycle of an API, from Active to the End-of-Life phases Deprecated, Sunset and Retired.](./diagram-2.en.svg)

- **Active**: the API is active and fully operational.
- **Deprecated**: the API is outdated and is no longer being developed further.
  Support is limited, but everything still works as it should. This usually
  goes together with a new version of the API that is _Active_ at that moment.
- **Sunset**: the API is being taken offline; the advice is to implement an
  alternative as soon as possible. After the _Sunset_ date the API will be
  taken offline and become _Retired_.
- **Retired**: the API is offline and therefore no longer operational.

### Expressing it in OAS

Because there is
[still no consensus](https://github.com/Geonovum/KP-APIs/issues/649) on how we
standardise this in the Dutch API strategy, we are introducing a new OAS
extension specifically for the API register. With the fields
`info.x-deprecated` and `info.x-sunset` we know which phase of the API
lifecycle the API is in:

```yaml
openapi: 3.0.3
info:
  version: 1.2.3
  x-deprecated: 2025-10-10 # toekomst of verleden
  x-sunset: 2027-11-11 # altijd in de toekomst
```

- **x-sunset**: if absent, the API is _Active_ or _Deprecated_. If present,
  this is the date on which the API will be taken offline.
- **x-deprecated**: if absent, the API is _Active_ or _Sunset_. If present,
  this is the date from which the API is or will be _Deprecated_.

## New features

In addition to showing API lifecycle information, the following new and
changed features are planned.

### Subscribing to an API

By subscribing to an API, we can keep users or other interested parties
informed of changes to the API. This way we can directly communicate that a
change to the API lifecycle has been detected, that new functionality has been
added, etc. For API providers, too, this can give insight into the use of, or
interest in, their APIs.

### Discourse forum integration

We are going to integrate the discourse forum so that each API has its own
topic where consumers and providers can talk with each other about the API in
question. Think of questions, comments, downtime, planned maintenance, etc.

### OpenAPI 3.1 support

Although OpenAPI 3.1 is not yet on the 'comply or explain' list, we will
automatically convert the currently mandatory 3.0.x variant to a 3.1 version.
That way we can use even more OpenAPI tooling to make the Developer Experience
as good as possible. For example, during the conversion we can also extract JSON
Schemas and generate Typescript types, Java classes, etc. from them.

### Software Development Kits (SDKs)

Other code we can generate automatically are SDKs. These are pieces of code in
various programming languages that developers can implement in their own
application to communicate easily with the API.

Besides SDKs for clients, generators are also available for various
programming languages to generate a complete API based on OAS. You will then
still have to add the business logic and the connection to the database etc.
yourself, but we can hand you the basic application, including routing to the
various API operations, on a silver platter.

Ultimately we want to move towards our own generator, with which we can
generate a fully ADR-compliant API application in the same way and possibly
place it automatically (including a valid
[publiccode.yaml](https://developer.overheid.nl/kennisbank/open-source/standaarden/publiccode-yml) file)
in a repository.

### Mocking

If the OAS has well-filled `example` fields, we can automatically offer mock
data or services. This makes it possible to easily try out the API on a fake
endpoint with fake data. From OpenAPI 3.1 onwards it also becomes possible to
add multiple `examples`, which can give a more realistic picture of the real API
responses.

### Themes

To make APIs easier to find, we are going to offer the option of linking them
to themes. For this we align with the themes from TOOI, which are also used on
[data.overheid.nl](https://data.overheid.nl).

### Front-end available as (web) components

The front-end of the new API register will be built from various reusable
components. These components will meet the accessibility requirements and can
be used together or separately. For example, to render an ADR-compatible OAS
yourself or to offer a complete white-label version of the API register.

### ADR scores

The ADR scores, which indicate the degree of ADR compliance, will be calculated
using the generic engine we are developing for, among other things, the
[OAS Checker](https://github.com/developer-overheid-nl/oas-checker). Deviations
in the API design are detected and followed up with "How-to-fix" links. If
`info.contact` is properly filled in, we can automatically send the providers
an email saying that a deviation has been found and how it can be fixed. We
want to develop the checker further so that it not only detects errors, but
also already applies corrections in the OAS document. This allows us to
automatically generate a diff from which the deviations have already been
removed.

### Grouping APIs

It will become possible to group different APIs, so that related APIs are
visible at a glance. This is useful for hackathons and fieldlabs, for example,
but also for chains in which different APIs work together. Think of APIs of the
Digitaal Stelsel Omgevingswet (DSO), where the output of one API serves as
input for another in the process of applying for a permit. With
[Arazzo](https://www.openapis.org/arazzo-specification), a new standard from the
OpenAPI Initiative, the relationship between APIs can be described in a
standardised way. As soon as Arazzo tooling is available, we will of course
support this as well.

## Want to try out the new API register?

We are currently hard at work developing the new API register. To be able to
test it properly, we are looking for organisations that we can connect to our
test environment. The municipality of Amsterdam is already taking part, but it
would be great to have more test cases. Interested in trying out the next API
register together with us? Let us know in the comments or send an email to
[developer.overheid@geonovum.nl](mailto:developer.overheid@geonovum.nl)!
