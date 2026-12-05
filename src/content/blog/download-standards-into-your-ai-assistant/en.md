---
title: 'What if you could download standards into your AI assistant?'
isOriginal: false
---

![Image of a matrix](./matrix.png)

"I know kung fu." In The Matrix, Neo downloads a martial art into his head and
is ready to go. In real life it works differently. As a developer you need to
know all sorts of standards and protocols, and that takes hours of reading and
figuring things out. But your AI assistant can simply have that knowledge
loaded in. At developer.overheid.nl we are experimenting with skills that load
government standards into your AI assistant.

The Dutch government has dozens of standards for software development. API
Design Rules, Digikoppeling, OAuth NL profiles, DMARC, DNSSEC, and so on. They
are publicly available and well documented. Yet hardly anyone knows them all.
There are simply too many, and the distance between a standards document and
your daily work is large. Skills make that distance smaller.

> **Responsible experimentation**
>
> We deliberately call this an experiment. All skills carry a DRAFT label. The
> descriptions are informative summaries; the
> [official sources](https://www.forumstandaardisatie.nl/open-standaarden) are
> authoritative.
>
> We have assessed the experiment against the
> [Government-wide guidance for the responsible use of generative AI](https://open.overheid.nl/documenten/9c273b71-cebb-4e11-b06f-fa20f7b4b90e/file).
> The
> [accountability document](https://github.com/developer-overheid-nl/skills-marketplace/blob/main/docs/verantwoording.md)
> describes how we deal with risks. To prevent vendor lock-in we test skills
> with multiple AI assistants, at least one of which is open source.

## What are skills?

A skill is a Markdown file with instructions and reference material for an AI
assistant. Think of the checklist a pilot goes through before departure. The
pilot can fly, but the checklist makes sure nothing gets skipped.

There is no code in it and you do not need to fine-tune anything. It is just a
Markdown file with structured knowledge.

Skills activate based on context. If you are building a REST API, your
assistant loads the API Design Rules. If you are configuring a mail server, the
DMARC and DKIM guidelines are added. As a developer you do not even need to
know that a particular standard exists.

Several skills together form a plugin, and plugins can be found through a
marketplace. The "Agent Skills" format is an [open standard](https://agentskills.io/home)
that is now supported by more than thirty tools, including Claude Code,
Opencode, Cursor, GitHub Copilot and Gemini CLI.

![Diagram: a government marketplace with Logius standards (API Design Rules, Logboek Dataverwerking) and developer.overheid.nl tools (publish blog post, generate publiccode.yml).](./diagram-1.en.svg)

_Example hierarchy. Several skills together form a plugin. Plugins can be found
through marketplaces._

## In action: the API Design Rules

You are building a REST API for a government organisation and ask your AI
assistant for a draft. Without a skill you get a generic API that does not
comply with the
[API Design Rules](https://gitdocumentatie.logius.nl/publicatie/api/adr/2.1.0/)
of Logius. Endpoints in camelCase instead of kebab-case, error messages as free
text instead of `problem+json`, no version number in the path.

With the [`/ls-api`](https://github.com/developer-overheid-nl/skills-standaarden/blob/main/skills/ls-api/SKILL.md) skill it looks different:

**Prompt:**

```md
Maak een OAS die voldoet aan de ADR en verifieer of deze valid is. Het betreft
een CRUD API waarmee men bieren, bierstijlen en brouwerijen kan ophalen. Een
brouwerij heeft een naam, en adres. Een bier heeft een alcoholpercentage,
gekoppelde bierstijl en gekoppelde brouwerij.
```

**Without skill:**

```bash
● Write(openapi.yaml)
● Bash(npx @stoplight/spectral-cli lint /openapi.yaml \
  --ruleset https://static.developer.overheid.nl/adr/ruleset.yaml 2>&1)
  ⎿ 16 errors, 1 warning found!
  ⎿  (timeout 30s)

● De spec is niet ADR-compliant — 16 errors, 1 warning.
```

**With skill:**

```bash
● Skill(standaarden:ls-api)
  ⎿  Successfully loaded skill · 7 tools allowed · claude-sonnet-4-6
● Write(openapi.yaml)
● Bash(npx @stoplight/spectral-cli lint /openapi.yaml \
  --ruleset https://static.developer.overheid.nl/adr/ruleset.yaml 2>&1)
  ⎿  No results with a severity of 'error' found!
  ⎿  (timeout 30s)

● De spec is ADR-compliant — 0 errors, 0 warnings.
```

> **Info**
>
> Note that the AI assistant itself validates whether the generated code
> complies with the ADR by running the linter. This validation is also
> described in the skill. In the example without a skill the AI assistant is
> not aware of this, but to show the results we have stated it explicitly here.

Details like these determine whether your API complies with the standard on the
['comply or explain' list](https://www.forumstandaardisatie.nl/open-standaarden/rest-api-design-rules).
The skill also contains naming conventions (kebab-case paths, camelCase
parameters), the mandatory OpenAPI specification at `/openapi.json`, security
headers, and an implementation checklist of fourteen points. Or, as the AI
assistant itself puts it when asked what the difference is between running the
prompt with and without the skill:

```bash
De skill zorgt ervoor dat ik de ADR-specifieke regels (zoals de verplichte
API-Version header en de problem+json foutstructuur) direct goed toepas,
in plaats van terug te vallen op gangbare REST-conventies die net niet aan
de Nederlandse standaard voldoen.

Wat ik zonder skill fout deed:

┌────────────────────┬──────────────────────────┬──────────────────────────────────┐
│ADR-regel           │Fout zonder skill         │Wat de skill wist                 │
├────────────────────┼──────────────────────────┼──────────────────────────────────┤
│API-Version header  │Vergeten op alle responses│Verplichte header op elke response│
├────────────────────┼──────────────────────────┼──────────────────────────────────┤
│Versie in server URL│/api/v1/... in paden      │Linter checkt server URL          │
├────────────────────┼──────────────────────────┼──────────────────────────────────┤
│Problem details     │Eigen Error schema        │RFC 9457                          │
├────────────────────┼──────────────────────────┼──────────────────────────────────┤
│Query parameters    │brewery_id (snake_case)   │camelCase: brouwerijId            │
└────────────────────┴──────────────────────────┴──────────────────────────────────┘

```

The API Design Rules skill is one of ten skills in the
[standards plugin](https://github.com/developer-overheid-nl/skills-standaarden),
which together cover 77 GitHub repositories and nine domains. There are also
plugins for
[internet standards](https://github.com/developer-overheid-nl/skills-internet)
(internet.nl),
[geo standards](https://github.com/developer-overheid-nl/skills-geo)
(Geonovum) and
[NeRDS guidelines](https://github.com/developer-overheid-nl/developer-overheid-nl-agent-skills).

## Why standards lend themselves well to this

Government standards describe rules and requirements. That kind of structured
knowledge fits well in a skill. They are public and open, and often have
licences that allow this. And they do not change every week, so skills stay up
to date. And if they do change, we know right away because we monitor the
sources.

In addition, skills solve a practical problem. Most developers know a handful
of standards, while dozens are relevant to their work. With skills, that
knowledge is in the tool itself.

## Get involved

The
[skills marketplace](https://github.com/developer-overheid-nl/skills-marketplace)
is public and ready to use. You can install it in Claude Code or Cursor; see
the instructions in the repository.

Feedback is welcome via GitHub issues, especially if a skill summarises a
standard incorrectly. We adjust skills based on feedback.

You can also write skills yourself. You do not need to be a developer; if you
have the knowledge about a standard or guideline, you can structure it in a
Markdown file. The
[guide](https://github.com/developer-overheid-nl/skills-marketplace/blob/main/docs/plugin-maken.md)
describes how.

## What we hope

We now have six plugins and dozens of skills, and that is growing. We want
standards to be available in your terminal and editor while you write code.

The repositories are open. Try it out and let us know what you think!
