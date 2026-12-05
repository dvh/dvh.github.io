---
title: 'OpenAPI 3.1 finally in sight: the benefits at a glance'
isOriginal: false
---

A little over seven years ago, the process to get the OpenAPI Specification
(OAS) onto the 'comply or explain' list of the Forum Standaardisatie was
completed. Since then, version 3.0 has been the
[mandatory standard for government APIs](https://www.forumstandaardisatie.nl/open-standaarden/openapi-specification).
And that was still the case, even though the
[next version, 3.1](https://spec.openapis.org/oas/v3.1.0.html), has long been
available. Until this week. The standardisation process for OpenAPI 3.1 has
finally been resumed. In this blog post we explain why this is an important
step that many developers have been waiting for.

![The undersigned with the proof that OpenAPI was made mandatory for government REST APIs, a little over seven years ago.](./obdo.jpg)
_The undersigned with the proof that OpenAPI was made mandatory for government
REST APIs, a little over seven years ago._

> **TL;DR**
>
> OpenAPI 3.1 is finally coming into view as the new standard for government
> APIs. The main benefits at a glance:
>
> - Support for webhooks and mutual TLS
> - Full compatibility with JSON Schema
> - Ability to have multiple examples per field
> - Broadening of scope: from **REST** to **HTTP** APIs
> - Better reuse of external schemas and tooling
>
> Migrating from 3.0 is usually straightforward and can largely be automated.
> That makes OpenAPI 3.1 an important step forward for everyone working on APIs
> within government.

## OpenAPI Specification

[OAS](https://www.openapis.org/) arose from a collaboration between various API
Description Frameworks, such as Swagger, RAML and API Blueprint, with the aim
of creating a single standard for describing REST APIs in a machine-readable
way. The first version of OAS was called 3.0, because it largely built on
Swagger 2.x. In May 2018, OpenAPI Specification 3.0 was made mandatory via the
'comply or explain' list. In 2021 version 3.1 was released, which according to
the _semver_ principle should have been a minor update, but nevertheless
contained some breaking changes. Due to limited support in tooling, the expert
group of the Forum Standaardisatie decided on 7 December 2022 to temporarily
pause the upgrade to 3.1. We are now more than two years further on and the
situation has clearly changed. This week it was therefore decided to restart
the standardisation process for OpenAPI 3.1.

> **Semver**
>
> [Semver](https://semver.org/) stands for _Semantic Versioning_, a way of
> constructing software version numbers in a structured manner. It consists of
> three parts: `major.minor.patch`. An increase of the first number (`major`)
> means there may be breaking changes. The second number (`minor`) is increased
> when adding new, compatible functionality. The third part (`patch`) indicates
> small, backwards-compatible bug fixes. This way you can see directly from the
> version number what kind of changes to expect.

## From "REST" to "HTTP"

The terms REST, RESTful and REST-ish are often used interchangeably, but what
do they actually mean? According to the
[original principles of Roy Fielding](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)
(the inventor of **RE**presentational **S**tate **T**ransfer), an API must
strictly meet a number of architectural requirements to be truly REST. In
practice, however, there are many variants. For example,
[OData](https://www.forumstandaardisatie.nl/open-standaarden/odata) is a good
example of a _REST-ish_ API: it is resource-based and stateless, but introduces
its own query language with parameters such as `$filter` and `$expand`. If you
follow the
[API Design Rules](https://developer.overheid.nl/kennisbank/api-ontwikkeling/standaarden/api-design-rules/),
your API is probably _RESTful_, because operations such as
`/v1/gebouwen/_zoek` are formally not REST, even though they closely resemble
it. Even
[RPC](https://aws.amazon.com/compare/the-difference-between-rpc-and-rest/)-like
patterns, such as `POST /doeIets`, can be described in OAS.

> "The OpenAPI Specification (OAS) defines a standard, programming language-agnostic interface description for HTTP APIs."
>
> OpenAPI 3.1 Specification

With the arrival of OpenAPI 3.1 it is moreover possible to describe webhooks
(HTTP callbacks), which further broadens the scope of OAS. That is why, from
version 3.1 onwards, the specification speaks of **HTTP APIs** instead of REST
APIs. [GraphQL](https://graphql.org/) falls outside this, by the way: although
it uses HTTP as transport, it does not follow the HTTP model on which OAS is
based. OpenAPI is intended for APIs that behave according to the principles of
HTTP, not ones that merely use the protocol.

## Webhooks

OpenAPI 3.1 introduces the new `webhooks` element, which lets you describe
asynchronous HTTP callbacks triggered by the server, for example after an API
call. As a result, the `paths` field is no longer required; you can now also
document only webhooks if you want to. An example scenario is a client
uploading an image (1), the API immediately (synchronously) confirming with a
`202 Accepted` that the image has been received (2), then processing the image
(3) and, once finished, (asynchronously) sending a callback to the client (4).
Finally, depending on the _retry policy_, it is generally customary to properly
respond to a received callback with a relevant status code (5):

![Sequence diagram of a webhook: the client sends an image, the API responds 202 Accepted, processes the image and sends the result to the client's callback URL, which responds with 200 OK.](./diagram-1.en.svg)

The payload of this callback is described in OAS 3.1 with the `webhooks`
element. In this example the processed file is sent directly in the callback:

```yaml
webhooks:
  imageProcessed:
    post:
      requestBody:
        required: true
        content:
          image/png: # een schema is niet nodig voor dit content-type
```

## Mutual TLS

OAS 3.0 supports describing the following security schemes:

- HTTP Authentication
- API Keys
- [OAuth 2.0](https://developer.overheid.nl/kennisbank/security/authenticatie/oauth)
- [OpenID Connect](https://developer.overheid.nl/kennisbank/security/authenticatie/oidc)

What was missing was Mutual TLS (mTLS): certificate-based authentication, as
with
[PKIoverheid](https://developer.overheid.nl/kennisbank/security/authenticatie/pkioverheid).
OAS 3.1 does support this, which means that government HTTP APIs secured in
this way can also express this in OAS 3.1:

```yaml
security:
  type: mTLS
```

## Multiple examples

Whereas OAS 3.0 still accepted a single `example` for request and response
fields, OAS 3.1 supports multiple `examples` in the form of an array. `example`
is still supported, but is _deprecated_. This means that support for it will
disappear in a future version. With multiple examples it becomes easier for
tooling, such as mocking services, to generate realistic test data:

```yaml
voornaam:
  type: string
  examples: [Dimitri, Frank, Jaap-Hein, Joost, Martin, Matthijs, Tom, Vivian]
```

## JSON Schema

While OAS 3.0 was being developed, work on the JSON Schema standard was still
in full swing. This meant that the creators of OAS could not assume that the
then-current version of JSON Schema would be stable. In order to move forward
with OAS nonetheless, it was decided to define a separate dialect of JSON
Schema in OAS: the OpenAPI Schema. After the launch of OAS 3.0, the JSON Schema
working group launched a stable version (draft 2020) of JSON Schema.
Unfortunately it differed from the OAS 3.0 dialect, so JSON Schema could not be
used in OAS. After all, tooling that supported OAS assumed the OAS dialect and
not the JSON Schema draft.

OAS 3.1 does offer full support for JSON Schema. This means that all tooling
that exists for JSON Schema can also be used in combination with API designs.
This makes it possible to reuse JSON Schemas in a federated way, as sketched in
the example below. An OAS can then, for example, refer to an external
`Organisatie` schema that has already been defined for the API of
[TOOI](https://standaarden.overheid.nl/tooi), which in turn refers to the
schema of an `Adres` that was previously designed by the
[BAG](https://www.geobasisregistraties.nl/basisregistraties/adressen-en-gebouwen)
API, etc.

![Class diagram: openapi.json refers with $ref to Organisatie.schema.json, which refers to Adres.schema.json (BAG), which refers to Plaats.schema.json (CBS); Organisatie comes from TOOI.](./diagram-2.en.svg)

In this way reusability becomes a lot simpler and not everyone has to think
about the structure of a schema; after all, someone else has already thought
about that. Of course this does mean that agreements will have to be made
about how to deal with versioning, caching, and so on, but an upgrade to OAS
3.1 at least makes it technically possible to make use of the full JSON Schema
standard in this way.

This may mean that, in addition to the API Design Rules, something like "JSON
Schema Design Rules" will also be needed. In any case, we intend to make a
first proposal by taking a good look at the JSON Schema register of our English
colleagues at the "Driver & Vehicle Licensing Agency", who earlier wrote this
interesting blog post about how they got the most out of JSON Schema in
combination with OpenAPI 3.1:
[https://careers.dft.gov.uk/dvla-software-developers-behind-the-screens](https://careers.dft.gov.uk/dvla-software-developers-behind-the-screens).

## Migrating from 3.0 to 3.1

To migrate from 3.0 to 3.1, a number of steps need to be taken. You can find a
detailed changelog and migration instructions on the official blog of the
OpenAPI Initiative:
[https://www.openapis.org/blog/2021/02/16/migrating-from-openapi-3-0-to-3-1-0](https://www.openapis.org/blog/2021/02/16/migrating-from-openapi-3-0-to-3-1-0).

An impact analysis of the current API register shows that two changes apply to
the APIs present:

- 15% of the APIs use the keyword `nullable`. This must be adjusted for full
  compatibility with OpenAPI 3.1, but does not cause a breaking change in most
  tooling.
- 3% of the APIs use the keyword `exclusiveMaximum`, which can lead to breaking
  changes on upgrade and therefore must be adjusted.

Fortunately, it is possible to apply these changes automatically with migration
tools such as
[openapi-format](https://www.npmjs.com/package/openapi-format):

```sh
openapi-format openapi-3.0.json -o openapi-3.1.json --convertTo "3.1"
```

In the
[new API register](https://developer.overheid.nl/blog/2025/06/18/het-nieuwe-api-register)
we will apply this conversion by default, so that all APIs can switch to
OpenAPI 3.1 without any problems.

## Conclusion

The step to OpenAPI 3.1 marks an important milestone in the further
professionalisation of API development within government. Thanks to improved
support for modern API principles, full compatibility with JSON Schema and
better reusability of data structures, this version provides a solid foundation
for the years to come. By migrating in good time and making use of the
available tooling, government organisations can benefit from this progress
straight away. With the renewed API register we are in any case already
anticipating the logical next step: OpenAPI 3.1 as the mandatory standard for
government APIs. In any case, we cannot imagine that the expert group, in 2025
and after reading this blog post, is still against it. 😉
