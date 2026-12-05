---
title: 'The new Schema register: reusable JSON Schemas for APIs, tools and AI'
isOriginal: false
---

![Local schemas, an OpenAPI document and tools such as a validator, an LLM and a code generator referring to schemas in the Schema register](./schema-register.png)

Alongside the [API register](https://apis.developer.overheid.nl) and the
[OSS register](https://oss.developer.overheid.nl), we have added another register:
the [Schema register](https://schemas.developer.overheid.nl). Here you will find JSON
Schemas that you can reuse in your own APIs, messages and tooling. The
register is still in beta, because uniform agreements on what government schemas
should look like have yet to be made. We will be working those out further with the new working group "Schema
Design Rules" of the Kennisplatform API's. In this blog
you can read why JSON Schema is so important right now in particular, everything the register can do
and how you can contribute.

## Why JSON Schema?

[JSON Schema](https://json-schema.org) is a popular standard for describing and validating the
structure of JSON documents (for the XML people
among us: XSD for JSON, so to speak). With it you define, for example, which
fields an address has, which of them are required and what type or format each
field has. You can also include annotations, such as a `description` and
`examples`. These say nothing about the structure, but help a developer
understand what a field means and what valid data looks like. Good for the
Developer Experience, then.

### OpenAPI 3.1

The fact that we are launching a Schema register right now has everything to do with
[OpenAPI 3.1](../openapi-31-in-sight/). From 1 January 2027 it will be
the mandatory standard for government APIs. Whereas OAS 3.0 still used its own
schema, 3.1 is fully compliant with "JSON Schema 2020-12". This means
you can refer from your OpenAPI document with a `$ref` to an existing
JSON Schema (whether or not it is someone else's), and you can use all the tooling
that exists for JSON Schema. With the Schema register we have one place where
those schemas can be found and reused.

### More than APIs

JSON Schema, however, is much more than the `schema` field in an OpenAPI document.
The same schemas describe messages in
[AsyncAPI](https://developer.overheid.nl/kennisbank/api-ontwikkeling/standaarden/asyncapi) and the data in
a [CloudEvent](https://developer.overheid.nl/kennisbank/api-ontwikkeling/standaarden/cloudevents).
Validators check data with them, and generators turn them into TypeScript types,
Java classes, forms and documentation. Wherever data is exchanged
between systems, a JSON Schema can define what that data
looks like, including a description and examples. A schema from the
register is therefore useful not only for those building an API, but also for those who
exchange messages, validate data or generate code.

### Tools in the loop

In the current AI era, this is only becoming more important. In our blog post
["Tools in the loop"](../tools-in-the-loop/) we wrote that
besides humans you also need to keep _tools_ in the loop when working with AI: generators
that do the heavy lifting and validators that guard the rules. Those rules can
take different forms. The API Design Rules, for example, are in an
[OpenLint](../openlint-replaces-spectral/) ruleset, and for the
structure of data there is JSON Schema. A language model generates plausible-looking
code and data, but whether that data is correct is answered by a validator with a
schema, not by the model. And an agent building an API does not need to
make up an address or an organisation itself if it can find in the register what already
exists. That saves hallucinations, and it saves tokens.

This only works if schemas are unambiguous. A schema without a `title` or
`description` is understood just as poorly by an agent as by a human, and every
inconsistency in a schema comes back in everything you generate with it.

## The Schema register

The register starts with two collections: the schemas from the API Design Rules,
such as
[Problem Details](https://developer.overheid.nl/kennisbank/api-ontwikkeling/standaarden/api-design-rules/hoe-te-voldoen/error-handling-problem-details),
and reusable schemas from developer.overheid.nl itself, such as `Organisation`,
`Api` and `Repository`. You can search by title and filter by type and JSON
Schema dialect.

### Viewing and using schemas

For each schema you see:

- the description and a table with all properties, including type, whether they are
  required and the `format`
- the schema itself, also as a bundled version in which all references are
  included
- the dependencies of the schema
- a health score with issues found

### OpenAPI components

Reusable components are not new. The ADR already come with reusable
OpenAPI components, such as the `API-Version` header and standard responses like
`BadRequest` and `NotFound`. We host these on static.developer.overheid.nl, so
you can refer to them from your own OpenAPI document with a `$ref` instead
of copying them:

```yaml
$ref: 'https://static.developer.overheid.nl/openapi-components/adr/2.2/common.yaml#/components/responses/BadRequest'
```

The difference lies in what you reuse. Headers and responses are
OpenAPI concepts, which you can only use in an OpenAPI document. A
JSON Schema only describes the data itself, and is therefore also usable in
AsyncAPI, in a CloudEvent or in a validator.

So the two complement each other. The responses in the components refer for their
body with a `$ref` to the Problem Details schema:

```yaml title="common.yaml"
BadRequest:
  description: Bad request
  content:
    application/problem+json:
      schema:
        $ref: 'https://static.developer.overheid.nl/schemas/adr/2.2/ProblemDetails.schema.json'
```

Both the components and the schema have the ADR version in their URL. That
is exactly what reuse is all about: a `$ref` is only as reliable as
the URL it points to.

### Dependencies

The register shows dependencies in two directions: which schemas
a schema refers to, and which schemas refer to it. Take the schema
`Organisation`, which identifies a government organisation by its
[TOOI](https://standaarden.overheid.nl/tooi) identifier. In the register you can see
straight away that the schemas `Api` and `Repository` refer to it. So if you change
`Organisation`, you also know which schemas may be affected
by it.

![Diagram: an openapi.json that uses $ref to refer to the schemas Api, Repository and BadRequest, which in turn refer to Organisation, ApiLifecycle and ProblemDetails.](./diagram-1.en.svg)

The dotted lines show that an OpenAPI document can also refer to
these schemas in the same way.

### Health

Every schema gets a health score, expressed as a percentage. Below it
are the health issues found, each with a JSON pointer to the place in the
schema it concerns. This way you see not only that something is wrong, but also
exactly where. At the time of writing, the register finds, among other things:

- **No `examples` at the top level.** Almost every schema in the register
  has this issue. Without an example, a human, or an agent, has to guess what
  valid data looks like.
- **A `description` that ends with a full stop.** The rule assumes that
  a user interface decides for itself how the text is displayed, and then
  a full stop gets in the way.
- **`type` alongside `enum`.** If the allowed values are already fixed, the
  type follows from them. The `API Lifecycle` schema does this, for example, for `status`.
- **A `$ref` wrapped in an `allOf`.** That was only needed in draft 7 and
  older. In 2020-12 a `$ref` may simply sit alongside other keywords, as you
  will see further on in the example with a Point.
  `Problem Details for Bad Request` gets this issue.

The rules above come from the default ruleset of
[Sourcemeta One](https://one.sourcemeta.com), and serve merely as inspiration
for the Schema Design Rules that are yet to be drawn up. Personally, for example, I do not think
requiring top-level examples is a good idea, and as far as I am concerned this is
one of the first rules we will not be adopting. But that is my
opinion, hence the founding of the new working group ;-)

### Persistent URLs

A `$ref` only works as long as the URL it points to continues to exist and
returns the same content. Naming and versioning therefore go together,
and the discussion about both is still in full swing:

- **Naming.** The proposal is `UpperCamelCase.schema.json`, such as
  `ProblemDetails.schema.json`. Editors like VS Code automatically recognise the extension
  `.schema.json` as JSON Schema. There is also a dissenting voice: macOS
  has a case-insensitive file system by default, and that is why many
  projects choose lowercase only.
- **Version in the URL.** Do you put the version in a folder, as with the ADR
  (`adr/2.2/`), or in the file name, as Gemeente Amsterdam does with `v1` and
  `v2`? And only the major, or the full version?
- **What is breaking?** Removing a field certainly is. A new required
  field depends on who you are: for a reuser of the schema it is
  breaking, for a consumer of the API it is an extra field they can
  ignore. Unless that consumer deserialises strictly, because then they crash on
  unknown fields.
- **`$id` and hosting.** In JSON Schema, `$id` is an identifier, and not necessarily
  the place where the schema lives. The register serves each schema under its
  own URL. If an organisation publishes a schema on its own domain and the
  register fetches it, which URL is then the authoritative one?

One direction that came up in the kick-off: immutable URLs per version, possibly
supplemented with URLs at major or minor level that move along. Anyone who
refers to an immutable URL knows for sure that the schema will not change under their feet.

## What we came across

To see where we stand, we ran an experiment on a test environment.
From all the APIs in the API register we extracted every schema, including the
nested and inline schemas (OpenAPI Schemas were converted to
JSON Schema for this, as far as possible). That is not how we want to fill
the register, but it does work for getting good insight. What we saw:

- many schemas without a `title` or `description`, making it unclear what
  they represent
- error message schemas in countless variants, whereas Problem Details should exist
  only once
- `examples` that do not match the type, such as a number with `type: string`
- many schemas with the same structure, but different annotations

### Same structure, different annotations

That last one is a good example of where agreements help. A GeoJSON Polygon
for the outline of a building and one for a postcode area have exactly
the same structure. Only the `description` and the `examples` differ, and so
they are in there as separate schemas.

It can be done differently. In OpenAPI 3.0 everything alongside a `$ref` was ignored and you
needed an `allOf` to add your own `description`. JSON Schema
2020-12, and therefore OpenAPI 3.1 as well, does support this. To illustrate with a
simpler geometry, a GeoJSON Point. You define the structure once in
a minimal schema:

```json title="Point.schema.json"
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Point",
  "description": "Een GeoJSON Point",
  "type": "object",
  "required": ["type", "coordinates"],
  "properties": {
    "type": { "const": "Point" },
    "coordinates": {
      "type": "array",
      "minItems": 2,
      "items": { "type": "number" }
    }
  }
}
```

And reuse that structure in your own schemas, each with its own meaning:

```json title="Gebouw.schema.json"
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Gebouw",
  "description": "Een gebouw",
  "type": "object",
  "properties": {
    "locatie": {
      "$ref": "./Point.schema.json",
      "description": "De locatie van het gebouw"
    }
  }
}
```

```json title="Laadpaal.schema.json"
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Laadpaal",
  "description": "Een laadpaal voor elektrische voertuigen",
  "type": "object",
  "properties": {
    "locatie": {
      "$ref": "./Point.schema.json",
      "description": "De locatie van de laadpaal"
    }
  }
}
```

Findings like these show why agreements are needed. Without agreements
you get dozens of ways to model an address, and every
consumer writes their own code to convert them. A schema you do not understand,
you do not reuse, and neither does an AI agent. A register full of variants is not
a usable register, more of an archive.

## Schema Design Rules

To tackle the proliferation, there is a new working group of the
[Kennisplatform API's](https://developer.overheid.nl/kennisbank/api-ontwikkeling/communities/kennisplatform-apis/):
the Schema Design Rules working group. The kick-off was on 28 October at Geonovum,
with participants from Geonovum, Gemeente Amsterdam, VNG and Logius.

### Relationship with the API Design Rules

OpenAPI says nothing about what goes in the `schema` field of a request or response,
and as a result the ADR have so far said little about it either. The ADR can
say "use JSON Schema", the Schema Design Rules say how. In doing so they go
one layer deeper, with the same approach:

| Standard            | Is about                                                        |
| ------------------- | --------------------------------------------------------------- |
| API Design Rules    | URL paths, query parameters and the behaviour of an API         |
| Schema Design Rules | Request and response bodies, messages and other data structures |

And because JSON Schema is used much more widely than just in OpenAPI,
it deserves its own set of agreements alongside the ADR, not a chapter within them.

#### Moving from the ADR

A number of topics that currently sit with the ADR are really about the data
in bodies. These can move to the Schema Design Rules, after which the ADR
refer to them. Think of:

- field names, such as no abbreviations and whether or not to use Dutch naming
- whether or not to repeat the resource name in a field name
- property casing, parked with the ADR for the time being
- formats, such as the OpenAPI Format Registry that is now in the ADR

### Way of working

We are starting small, with a version 0.1 with concrete rules. We work as with
the ADR: one issue per topic, each issue starts with a concrete proposal, and
the rules are worked out in rulesets that we can test with
[OpenLint](../openlint-replaces-spectral/). The
register and the rules are separate from each other. A rule must also be justifiable outside
the register.

There are already
[issues on GitHub](https://github.com/Geonovum/KP-APIs/issues?q=label%3A%22WG%3A%20Schema%20design%20rules%22)
ready. A few topics already have a concrete proposal, such as a
mandatory `title` and `description`, examples that validate against the schema and
external `$ref`s that resolve. Other topics are trickier, such as
versioning, custom extensions, annotations and property casing.

### Extensions

JSON Schema describes the structure of data, but not everything you
want to record about it. Where does a field come from? In which unit is a number
expressed? Which concept from a basisregistratie is meant? For that you can
include your own keywords in a schema: extensions. This is already happening within government,
only everyone does it in their own way. Gemeente Amsterdam, for example, uses
`provenance` for the source of a field, and the Italian government
links schemas to linked data with `x-jsonld-type`.

If we agree on what extensions are called and what goes in them, we all call it
the same thing. Only then can we build tooling around them, such as a validator that
checks whether a unit exists, or a tool that links a field to the
concept it is about. The proposal is to always have extensions
start with `x-`, just like in OpenAPI. That already works in all versions of JSON Schema,
and in the next version unknown keywords without that prefix will no longer be
allowed. An example, in which the schema uses `x-jsonld-type` to refer to
the concept in the [Stelselcatalogus](https://stelselcatalogus.nl):

```json title="Gebouw.schema.json"
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "Gebouw",
  "description": "Een gebouw",
  "type": "object",
  "x-jsonld-type": "https://purl.stelselcatalogus.nl/mkg/brt/78f66591-2d57-4231-9bad-8b87646de72b",
  "properties": {
    "oppervlakte": {
      "type": "number",
      "description": "De gebruiksoppervlakte van het gebouw"
    }
  }
}
```

The names in this example are for illustration. Which extensions we agree on and
what goes in them is something the working group will work out.

### From rules to score

As soon as the Schema Design Rules exist and are in a ruleset, we can
start basing the health score in the register on them, just as the ADR score in the
API register shows to what extent an API complies with the API Design Rules. Then
the score says not only whether a schema is technically tidy, but also whether it
complies with what we have agreed within government.

## Adding a schema

Do you have a schema that others can reuse? Add it with a pull
request on
[developer-overheid-nl/don-static](https://github.com/developer-overheid-nl/don-static/tree/main/assets/schemas).
Give it a file name like `<Naam>.schema.json`, and make sure it has at least
a `$schema`, an `$id`, a `title` and a `description`. State in the pull
request which organisation the schema belongs to and who maintains it. The
[README](https://github.com/developer-overheid-nl/don-static/tree/main/assets/schemas)
describes the current way of working. That is not a standard yet either, but a
starting point for the working group.

We are also looking for schemas to test the rules against. We are currently looking at,
among others, Problem Details, CloudEvents, the basisregistraties, the schemas of
VNG and geo schemas from PDOK, Geonovum, OGC and Kadaster. If you have schemas from
another domain, even if they are currently still part of an OpenAPI document, we
would love to hear about it. The broader the test set, the better the rules.

## Want to help shape the Schema Design Rules?

We hold the discussion about the Schema Design Rules on GitHub, so that everyone can
follow along and take part. Respond to the
[existing issues](https://github.com/Geonovum/KP-APIs/issues?q=label%3A%22WG%3A%20Schema%20design%20rules%22)
or create an issue yourself. Want to join the working group or stay
informed? Send an email to [api@geonovum.nl](mailto:api@geonovum.nl). If
you have questions or ideas about the register itself, let us know in
[#developer-overheid.nl](https://codefornl.slack.com/archives/CFV4B3XE2) on the
Code for NL Slack or email
[developer.overheid@geonovum.nl](mailto:developer.overheid@geonovum.nl)!
