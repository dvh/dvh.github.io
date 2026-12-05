---
title: 'The time has come: OpenLint replaces Spectral'
isOriginal: false
---

![Merged pull request in which the DON Checker switches from Spectral to OpenLint](./openlint.png)

As of this week, all tooling of developer.overheid.nl runs on
[OpenLint](https://openlint.org/), the successor to Spectral. We have been
actively involved since July, both in the specification of the ruleset format
and in the discussions about the direction of the project. When version 1.0
was released recently, we immediately switched over our tooling, including the
DON Checker. The rulesets we have written for the
[API Design Rules (ADR)](https://developer.overheid.nl/kennisbank/api-ontwikkeling/standaarden/api-design-rules)
and for the validation of
[OAS](https://developer.overheid.nl/kennisbank/api-ontwikkeling/standaarden/openapi-specification),
[publiccode.yml](https://developer.overheid.nl/kennisbank/open-source/standaarden/publiccode-yml) and JSON-FG
work without modifications.

> **TL;DR**
>
> - OpenLint is the final name of the successor to Spectral, which in July was
>   still being tested as a fork under API Commons. The project is built by a
>   community in which developer.overheid.nl actively participates, and we have
>   captured the ruleset format in a specification of its own without changing
>   the format itself. Version 1.0 is now on npm.
> - The project gets a permanent home at
>   Open Source Europe. The Dutch government is
>   on board through developer.overheid.nl, and there is also interest from,
>   among others, Italy and Germany.
> - Existing rulesets, including those of the ADR, work without modifications.
> - If you use Spectral directly, replace the package with OpenLint or, better
>   still, use the
>   [DON Checker](https://github.com/developer-overheid-nl/don-checker).

This blog post is a follow-up to
[Spectral under fire: where we stand](https://developer.overheid.nl/blog/2026/07/31/spectral-onder-vuur) from
July. In it, we discussed the supply chain incident of 14 July, when two
malicious versions of `@asyncapi/specs`, a dependency of Spectral, appeared on
npm. Anyone who did a fresh install within that time window pulled in code
that could, among other things, exfiltrate SSH keys, tokens and credentials.
The incident itself was resolved quickly, but the issue about it on the
Spectral repository remained silent. For many users that was the last straw,
because hundreds of issues were already open and bugs in the VS Code plugin
had not been picked up for a long time.

At the time, we deliberately chose not to rip Spectral out in a hurry. We kept
Spectral on a version we had pinned ourselves and did not switch to
[vacuum](https://quobix.com/vacuum/), because it does not fully support the
ruleset format, is in practice maintained by one person and is written in Go,
while our tooling also needs to run in the browser. Instead, we helped build
the fork that [Kin Lane](https://apievangelist.com), better known as The API
Evangelist, had started under API Commons. For everyone who lay awake the
entire summer holiday over "Spectralgate" wondering what the logical next
steps were, OpenLint is now the answer.

## What is OpenLint?

OpenLint is an open specification and toolbox for linting API descriptions,
managed in public by a community. It started with the fork of Spectral that
Kin Lane was testing under API Commons. Others from the community made a clone
of it and cleaned it up thoroughly, by removing what was specific to Spectral,
picking up open issues and pull requests and updating the dependencies. In the
process, Spectral's "telemetry" was also ripped out.

Alongside that clean-up, work was also done on the specification, and that is
where an important part of developer.overheid.nl's contribution lies. With
Spectral, the ruleset format was nothing more than what the linter accepted in
practice. Starting from the existing Spectral code, we completely rewrote the
format into a [specification](https://openlint.org/spec) of its own, which is
published with ReSpec, contains a JSON Schema and sets out the requirements in
terms of MUST and SHOULD. This decouples the specification and the toolbox
from each other, so that any linter can implement the format and OpenLint is
one of them.

The ambition also reaches further than Spectral's. OpenLint should eventually
be able to lint more standards and formats than just OpenAPI, AsyncAPI and
Arazzo, and we want to add, among others, Dutch government standards such as
NL-SBB and [DCAT-AP-NL](https://docs.geostandaarden.nl/dcat/dcat-ap-nl30/) to
it. Moreover, OpenLint does not depend on one person or a commercial vendor.
Contributors include people from the communities around OpenAPI, AsyncAPI and
Arazzo, people who previously worked on Spectral itself and colleagues from
other governments.

In July we also said we would help look for a place to land, because a fork is
not yet a standard. We have found that place at
Open Source Europe, which OpenLint will come
under. This puts the format in which the ADR ruleset is described into
European public hands.

We aim to officially launch OpenLint on 3 December during the
[Europe API](https://europeapi.com) track of apidays Paris. You do not have to
wait for that, because version 1.0 is already available and you can get
started with it now.

## Getting started

If you use Spectral, switch to OpenLint straight away. You do not need to
convert your rulesets, and the CLI still picks up your existing
`.spectral.yaml`, although in new projects you can also use `.openlint.yaml`.
For the CLI, replace the package and the command as shown below.

```diff
- npm install --save-dev @stoplight/spectral-cli
+ npm install --save-dev openlint

- npx spectral lint openapi.yaml
+ npx openlint lint openapi.yaml
```

If you call the linter from your own code, the import and the class name
change, while the `RulesetDefinition` and your ruleset itself stay the same.

```diff
- import { Spectral, type RulesetDefinition } from "@stoplight/spectral-core";
+ import { OpenLint, type RulesetDefinition } from "@openlint/openlint-core";
```

Even better is to use the
[DON Checker](https://github.com/developer-overheid-nl/don-checker). That is
the overarching piece of software that both the
[ADR Checker](https://developer.overheid.nl/kennisbank/api-ontwikkeling/tools/api-design-rules-linter) and the
[publiccode.yml checker](https://developer.overheid.nl/kennisbank/open-source/tools/publiccode-yml-checker)
fall under, and back in July we already advised using the ADR Checker instead
of Spectral directly. That way you are not directly dependent on a linter,
because we maintain the linter and the rulesets for you. It also gives us room
to offer more functionality than just linting.

The DON Checker is an implementation of the
[standards-checker](https://github.com/Geonovum/standards-checker), which, as
mentioned, now runs on OpenLint. The ADR rulesets are in a package of their
own, generated from the ruleset that Logius publishes with every version of
the [ADR](https://gitdocumentatie.logius.nl/publicatie/api/adr/). The ruleset
for publiccode.yml is in the DON Checker itself.

![Diagram: the ADR rulesets from Logius and the standards-checker based on OpenLint together feed the DON Checker, which runs in the CLI, in pipelines and in the browser.](./diagram-1.en.svg)

The DON Checker runs with a single `npx` command, and therefore also in any
pipeline where Node.js is available.

```sh
npx @developer-overheid-nl/don-checker@latest \
  validate --standard adr --input ./openapi.json
```

With `--standard publiccode` you check a publiccode.yml in the same way.

Ready-made examples for GitLab CI and GitHub Actions can be found on the page
about the
[ADR Checker](https://developer.overheid.nl/kennisbank/api-ontwikkeling/tools/api-design-rules-linter) in
our knowledge base.

## The next steps for OpenLint

With OpenLint 1.0 we are not there yet, and in the coming period we will be
working on, among other things, the following topics.

The VS Code plugin has not been working properly for quite some time. A
structural solution for this is LSP functionality for OpenLint, which lets you
use the linter in any IDE without having to maintain a separate plugin for
each editor. We are going to help with that.

We are also mapping out the differences with vacuum. There is nothing wrong
with vacuum, and according to its own description it is fully compatible with
Spectral rulesets, but in practice there are differences nonetheless. These
largely stem from Spectral legacy, because the ruleset format is closely
intertwined with JavaScript, for example in how regular expressions and
JSONPath work. vacuum has its own implementations for these, and on some
points vacuum even follows the underlying standards better than Spectral. We
are deliberately building on Spectral's ruleset format, because it is widely
used worldwide, but we do want to keep the specification separate from the
software. We would rather have the tooling follow the standards than capture
JavaScript-specific matters in the specification. Ideally, vacuum will simply
become a Go implementation of that specification, so that a ruleset gives the
same result everywhere, regardless of which linter you use.

What we learn along the way, we will incorporate into a new version of the
specification. It must remain backwards compatible with existing rulesets, but
be written so that a ruleset works the same way in both the OpenLint toolbox
and vacuum. In that version we also want to make room for formats other than
OpenAPI, AsyncAPI and Arazzo, so that, for example, the Dutch government
standards we mentioned earlier can be linted with it.

We also want to contribute to the educational side, so that it becomes easier
to write good rulesets. Think of tutorials and reusable aliases for common
rules, such as `given` paths that recur in many rulesets or regular
expressions that you would otherwise write over and over again.

Finally, we bring in our own practice. Because Spectral is included in the ADR
itself, we have many use cases and backwards compatibility is important to us.
With every further development of the specification and the toolbox, we
therefore test whether existing rulesets, including those of the ADR, keep
working.

## Getting involved

In the coming period we will be working hard on OpenLint, both on the
specification and the topics above and in the discussions about the direction
of the project, and we hope you will join in. Try OpenLint and let us know what
you run into. You can send us ideas, test results and questions via
[developer.overheid@geonovum.nl](mailto:developer.overheid@geonovum.nl) or in
[#developer-overheid.nl](https://codefornl.slack.com/archives/CFV4B3XE2) on the
Code for NL Slack. You can also contribute directly on GitHub to the
[linter](https://github.com/openlint/openlint) or the specification, or join
the Office Hours announced via the
[community repository](https://github.com/openlint/community). The more
parties take part, the stronger the foundation we all build on becomes.

If something is missing in the DON Checker or you run into a problem, report
it in the
[DON Checker issues](https://github.com/developer-overheid-nl/don-checker/issues).
If it concerns the API Design Rules themselves, report it to Logius as the
maintainer of the ADR, in the
[API Design Rules issues](https://github.com/Logius-standaarden/API-Design-Rules/issues).
