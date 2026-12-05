---
title: 'Tools in the loop: "human in the loop" gets help'
isOriginal: false
---

![Abstract representation of the process](./tools-in-the-loop.png)

"Human in the loop" has by now become the standard answer to almost every
concern about AI. But for anyone using AI to build government software, it is
wise to keep not only the human but also _tools_ in the loop: generators that
do the heavy lifting and validators that guard the rules. This shifts
compliance with standards away from the attentiveness of a human and the
goodwill of AI towards tooling you can trust. How that works together, and
which arsenal of skills, generators, validators and other tools we are working
on, you can read in this post.

> **TL;DR**
>
> If you use AI to build software, keep not only the human but also our
> _tools_ in the loop:
>
> - **Generators** do the heavy, repetitive work (boilerplate,
>   project structure) and are deterministic.
> - **Validators** answer the question of truth "Does this comply with the
>   rules?". Not the model, but a tool with a fixed set of rules.
> - The **command line** is the natural interface for agents: the agent
>   iterates on exit codes until the checker returns `valid`.
> - AI is thus an aid for the input, not the oracle that determines the truth.
>
> This stands or falls with **standards**: every agreement is a piece of truth
> that you put into reliable tooling so that AI does not have to make it up.

## Validators and generators are becoming increasingly important

You might think that in a world where an AI agent "just writes the code", the
need for generators and validators decreases. The opposite is true. Precisely
because a language model produces plausible-looking work that can _still_ be
wrong, the work you do _not_ want to leave to the model is becoming more
important than ever.

That work comes in two kinds. The heavy, repetitive work, such as generating
boilerplates and setting up a project structure, you can have a generator do.
It is deterministic and does the same thing every time. And the question of
truth, "Does this comply with the rules we apply?", you can have a validator
answer. Not AI, not the human, but a tool with a fixed set of rules.

Moreover, this way AI has to "come up with" less itself. That reduces
hallucinations and does not burn unnecessary tokens. The model does what it is
good at, namely interpreting language and intent, and the tools do what they
are good at.

## CLI as the natural interface for AI agents

Agents live on the command line. They call tools, read the output, and decide
their next step based on it. That makes a CLI the most natural interface you
can offer an agent: deterministic, scriptable, chainable, and with an exit
code and structured output that an agent can iterate on directly.

That is why all our tools have recently been given a command line interface,
from the generators to the checkers. An invalid output from our checker is
thus an exit status: the agent reads it, sees what is wrong, adjusts it and
runs the checker again. The entire validation loop runs on this, without a
human having to sit in between.

## How it all works together

From developer.overheid.nl we offer the following features (some already,
some soon). The division of roles:

- **Schema Register.** A register of reusable JSON schemas that not only
  humans but also agents will soon be able to draw from. Instead of making up
  schemas, the agent refers to what already exists. With the upcoming upgrade
  to
  [OpenAPI 3.1](https://developer.overheid.nl/blog/2025/07/10/openapi-31-in-zicht) these schemas can be used
  directly in OAS documents. This register is currently in development; we
  expect to be able to launch it soon.
- **[Agent Skills](https://github.com/developer-overheid-nl/skills-marketplace).**
  With these we give agents instructions: which tool, at which moment, in
  which order. The skill is what forces the agent to use our tooling instead of
  improvising on its own. These are in beta and still very much under
  investigation, so use at your own risk! We previously wrote about
  [how to load standards into your AI assistant](https://developer.overheid.nl/blog/2026/03/25/skills).
- **[OAS Generator](https://developer-overheid-nl.github.io/oas-generator).**
  Generates a boilerplate OpenAPI document based on an `input.json`. That
  boilerplate is ADR-compliant by design, so the agent does not start from
  scratch but from a correct starting point.
- **[Checker](https://developer-overheid-nl.github.io/don-checker).** Our
  linter/validator that tests a document against a ruleset, for example the
  ADR ruleset for an OAS or the publiccode ruleset for
  [`publiccode.yml`](https://developer.overheid.nl/kennisbank/open-source/standaarden/publiccode-yml). On
  `valid` the pipeline may proceed, on `invalid` another iteration is needed.
  This is the pivot around which the entire quality assurance revolves.
- **[Codegen Templates](https://github.com/developer-overheid-nl/codegen-templates).**
  Our own [OpenAPI Generator](https://openapi-generator.tech/) templates, so
  that the generated server code for APIs aligns with the API Design Rules and
  other government standards. We currently offer a number of flavours,
  including for Java, Go, Node.js, Rust and Python.
- **[Repo Docs Generator](https://developer.overheid.nl/kennisbank/open-source/tutorials/repo-inrichten-generator-webapp).**
  Generates the standard repo documentation: a `README.md`, `CONTRIBUTING.md`,
  `CODE_OF_CONDUCT.md`, `LICENSE`, `SECURITY.md`, `CHANGELOG.md` and a
  `publiccode.yml`. Neat, consistent templates in one go instead of manually
  cobbled-together files.

In all of this, the AI does only two things: filling in the `input.json`, a
fixed format the model knows, and completing that input through dialogue with
the user. Only once the input is complete does the actual generation happen.

## Generator and checker are complementary

A fair question is: if the generator already creates a boilerplate in
accordance with the
[API Design Rules (ADR)](https://developer.overheid.nl/kennisbank/api-ontwikkeling/standaarden/api-design-rules),
and the agent builds on what is already there, do you even still need that
checker?

The answer is yes, and the why is at once the strongest argument _for_ this
set-up. It is true that an agent tends to build on an existing, internally
consistent document. A clean boilerplate works as an example: the agent sees
how we refer to the register, how we model errors, which naming we use, and
carries that through. That is exactly why you start with a good boilerplate.
It narrows the output, saves tokens and reduces the chance of deviations.

But it is not a guarantee. As a document grows, the original boilerplate falls
outside the model's effective attention window. If you add functionality for
which there is no example in the document, the model falls back on its
training data, and that is not ADR-compliant. And across multiple edits, small
deviations can pile up.

That is why the generator and the checker are not an overlap but
complementary. The generator boilerplate ensures that the checker almost
always returns `valid` straight away. The checker is there for the times that
is not the case, or when changes are made to the OAS after generation. Think
of extra endpoints, filters, etc. The checker enforces the hard boundary that
a language model can statistically never guarantee.

## Building a government API

Time to show what that loop looks like in practice. The flowchart below shows
the entire process at a glance; below it we walk through the steps.

![Flowchart: an agent with a skill gathers input from the user and the Schema Register, generates an openapi.json with the OAS Generator, has it checked against the ADR ruleset and fixes errors until it is valid, after which the OpenAPI Generator creates server code.](./diagram-1.en.svg)

The user gives the prompt "build a government API". The right skill is
triggered and steers the agent through a fixed process. First the agent
gathers input: partly by asking the user questions, partly by searching the
schema register for usable, reusable schemas. The result is a complete
`input.json`.

That input goes into the OAS Generator, which turns it into a boilerplate
`openapi.json`. Then the Checker comes into play. It tests the document
against the ADR ruleset. If it is `invalid`, it goes back: the agent fixes the
OAS and runs the checker again, until it is right. _Also_ if the document is
changed after generation, then.

The most important thing about this picture is the loop around the checker.
The agent _cannot_ get past the rules. It may iterate, it may make mistakes,
but it only moves on when a deterministic tool gives the green light. The
truth is not in the model, but in the checker.

## Making the code open source

Exactly the same pattern returns for a different prompt. The flowchart below
shows how:

![Flowchart: an agent with a skill gathers input, generates README, CONTRIBUTING and publiccode.yml with the Repo Docs Generator, has publiccode.yml checked against the ruleset and fixes errors.](./diagram-2.en.svg)

"Make this open source" kicks off a similar process: the right skill is
triggered, the agent gathers input and runs it through the Repo Docs
Generator. That generates the complete set of repo documentation in one go,
from `README.md` and `CONTRIBUTING.md` to `CODE_OF_CONDUCT.md`, `LICENSE.md`,
`SECURITY.md`, `CHANGELOG.md` and a `publiccode.yml`. Then the same checker
returns, now with the publiccode ruleset, which tests the `publiccode.yml`. If
it is `invalid`, the agent fixes the file and runs the checker again, exactly
the same loop as when building the API. Notable detail: if there is already a
`README.md`, as is the case after you have used the OpenAPI generator, the
agent will adjust it in accordance with the generator's template, which
contains the best practices for a `README.md`.

In the case of an existing codebase, the skill instructs the agent to look at
the git remote, files such as `openapi.json` and the project manifest (such as
a `package.json`, `pyproject.toml` or `pom.xml`) to extract the required input
from them. If you give this prompt from the existing context, the agent still
knows things from the earlier input. Think, for example, of the contact
details from the OAS that was just generated.

## Standards

There is a precondition underlying this whole story, and it deserves to be
named explicitly: standards. The templates, generators and validators from
this blog only exist because there are standards underneath them that we can
build them against, the ADR, the publiccode standard, reusable schemas.
Without a fixed set of rules, there is nothing to base a boilerplate on or to
test a document against.

The more gets standardised, the more accurately we can make our templates,
generators and validators. Every agreement we capture is a piece of truth that
we can take out of the model and put into deterministic tooling.
Standardisation is the foundation that makes building reliably with AI
possible. The firmer that foundation, the more you can leave to the tools with
peace of mind.

## Conclusion

The result is a process that is reproducible and verifiable. The same input
yields the same output, and what comes out demonstrably complies with our
rules, not because a model happened to be in a good mood or a reviewer was
paying close attention, but because a tool enforced it.

The division of roles is therefore clear. The language model is the
orchestrator that translates intent into input and calls tools, not the oracle
that determines the truth. Generators do the heavy lifting, validators guard
the boundaries. And the human simply stays in the loop, but at the level where
human judgement counts: choices, context, approval. Not on complying with rules
that a machine remembers better.

Whether you use AI is up to you. But _if_ you do, keep not only the human in
the loop, but _also_ available tools.
