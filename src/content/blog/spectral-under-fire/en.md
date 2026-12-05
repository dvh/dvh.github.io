---
title: 'Spectral under fire: where we stand'
isOriginal: false
---

![Spectral under fire](./spectral-onder-vuur.png)

Spectral is an open source linter that lets you capture rules for API
documentation in a ruleset and then check them automatically. That tool is
under fire. Hundreds of issues and pull requests are open, the VS Code plugin
is lagging behind, and in mid-July a supply chain incident in one of the
dependencies came on top of that. That last one was the final straw for many
people. Because our own tooling runs on Spectral and the API Design Rules are
described with it, many people rightly voiced their concerns about this. Our
answer: we are not ripping Spectral out in a hurry, because things are in fact
moving in the direction we wanted to go anyway. Below we explain where we
stand and what we are doing.

> **TL;DR**
>
> - Recently a security incident occurred around Spectral, because malicious
>   code was shipped via a dependency. This has since been resolved, but it is
>   not the only problem: Spectral has been struggling with a maintenance
>   backlog for some time.
> - The ruleset format is being split off from the linter and is getting a
>   different home. We are joining in: we are contributing to the
>   [new project](https://github.com/orgs/api-commons/discussions/28) and
>   helping think about where this format belongs as a standard.
> - We do not yet see a reason to switch to
>   [vacuum](https://quobix.com/vacuum/): because we update Spectral
>   deliberately and not automatically, the risks are small, and we want to
>   explore this new route first. So we are not ripping Spectral out in a
>   hurry.
> - Working with the API Design Rules? Use the
>   [ADR Checker](https://developer.overheid.nl/kennisbank/api-ontwikkeling/tools/api-design-rules-linter) instead
>   of Spectral directly.

## What happened

On 14 July, two malicious versions of `@asyncapi/specs` were published to npm,
via a compromised branch in the AsyncAPI repository. The `latest` tag briefly
pointed to the infected version. When the package was loaded, the payload
started a background process that downloaded a remote access tool, which then
exfiltrated, among other things, stored browser passwords, SSH keys,
`GITHUB_TOKEN`, `NPM_TOKEN` and AWS credentials. The details are in
[issue 656 of asyncapi/spec-json-schemas](https://github.com/asyncapi/spec-json-schemas/issues/656).

Why this affects us: `@stoplight/spectral-rulesets` has `@asyncapi/specs` as a
dependency, with a caret range. Anyone who did a clean install of Spectral
within that time window pulled in the infected version. Our own tooling uses
Spectral under the hood and the
[API Design Rules](https://developer.overheid.nl/kennisbank/api-ontwikkeling/standaarden/api-design-rules)
are described with a Spectral ruleset.

First the good news. The attack was not aimed at Spectral, and Stoplight is
just as much a victim here as everyone further down the chain. The malicious
versions were quickly removed by npm and Github, so that `latest` once again
pointed to the last clean version. A fresh install today is safe.

## The last straw, not the beginning

So the incident itself has been resolved. The response to it has not. On the
Spectral repository an issue was opened on 14 July reporting that Spectral was
pulling in compromised dependencies, and two weeks later that issue is still
there, unanswered, even though a release has been made in the meantime. In a
supply chain incident, the speed at which a maintainer responds matters more
than whether the incident was their fault.

This fits a picture that has been visible for some time. Kin Lane, who has been
writing about this field for years as the _API Evangelist_, backs it up with
figures in
[the blog post in which he announces that he has forked Spectral](https://apievangelist.com/2026/07/29/i-am-forking-spectral/):
241 open issues, a 93 percent drop in the number of closed issues compared to
the peak in 2021, and an oldest open pull request from five years ago. On top
of that, the VS Code plugin has not been updated for over a year, and it
contains install-time telemetry that, while neatly documented and possible to
switch off, is something you would rather have switched on deliberately than
by accident in a government CI.

We run into this ourselves as well. A good example is the `or` function in the
ADR ruleset,
[about which a question came in in November](https://github.com/developer-overheid-nl/don-site/issues/526).
That ruleset uses `function: or`, which is a built-in function that was added
to Spectral in April 2025. The CLI knows it and does exactly what it says. The
VS Code plugin runs on a Spectral build from before that and reports that the
function does not exist. The same ruleset, the same API, two different
outcomes. The reporter lost a few hours searching for an error that was not in
his API and not in the ADR either.

So the problem is not the rule. The problem is that nowhere is it recorded
which functions belong to which version of the ruleset format. The format has
no version number of its own: in practice it is "whatever the linter you happen
to be running accepts". For a single tool, you can live with that. For a
standard on the comply-or-explain list, run by dozens of organisations in
different environments, you cannot.

## Things are moving

This is not new to us, and we did not only start thinking about it yesterday.
We have had several conversations about this recently with Kin and others in
the field, and so we already knew that change was coming. What is happening
now mainly makes visible what had been going on for some time.

The core of the argument: Spectral is actually two things in one. It is a
specification for how you express rules about JSON and YAML documents, and it
is a tool that evaluates those rules. The two have never been separated. The
rule format lives in the source code of the linter and is versioned along with
that tool. If the tool stalls, the format stalls too. And your rules are the
durable part, not the linter that happens to execute them.

Kin's fork under API Commons does split the two after all, into two
repositories:

- [The ruleset format](https://github.com/api-commons/spotlight-spec) as a
  standalone specification, with one portable JSON Schema (draft 2020-12)
  instead of five internal draft-07 meta-schemas tied to the linter's runtime.
- The linter itself as a
  maintained build of v6.16.2, with full commit history, without telemetry, and
  with issues that are open for response.

What it will all eventually be called is still open, so expect changes there
in the coming period.

The format stays the same and existing rulesets keep working. The difference
lies in the maintenance: improvements that are now left lying around can be
picked up and released there. That is exactly where things got stuck with
`or`.

## Why not just vacuum?

The most frequently asked follow-up question was why we are not switching to
[vacuum](https://quobix.com/vacuum/). It is a good tool and currently better
maintained than Spectral. Still, for us it is not yet a replacement at this
point, for three reasons:

- First, compatibility with the Spectral ruleset format is not complete. That
  format is exactly what we want to keep: the ADR are described with it, and
  so are the rulesets we have written for OAS, publiccode.yml and JSON-FG
  validation.

- Second, vacuum, however good, is in practice a one-person project. That would
  only shift the problem: we would move away from a tool that too few people
  look after, and end up with a tool that depends on one person.

- Third, vacuum is written in Go. Our tooling also needs to be able to run in
  the browser and in editors, and with a compiled binary that quickly becomes
  complicated. A JavaScript engine therefore has our strong preference. That
  Spectral is slower than vacuum does not outweigh this: Spectral's codebase
  has grown organically over many years and there is still plenty to tinker
  with before the language becomes the limiting factor.

## What we are going to do

**Spectral remains in use for now.** We do not update versions in our tooling
casually or automatically. For us, an update is a deliberate choice, not a
by-product of a build. That does not solve the underlying maintenance problem,
but it removes the acute uncertainty: a linter that you run in CI on a version
you pinned yourself, against specifications you manage yourself, is a
manageable risk. This incident could have hit anyone who lets their
dependencies move along automatically, so it is a good moment in any case to
look at how that is arranged on your side.

**We are going to contribute to the new project.** We went through the problem
Kin describes together with him. That is also exactly why we are not leaving it
at watching from the sidelines: we help where we can, on both the
specification and the linter. And we invite everyone who works with this
format to do the same. The more parties take part, the less this depends on
the goodwill of one supplier or one person.

**We are helping look for a place to land.** A fork is not yet a standard. The
OpenAPI Initiative is an option, although Spectral goes beyond OpenAPI alone
and the OAI's statutes explicitly exclude tooling, which is awkward when the
whole point is to keep the specification and the tool together. The Linux
Foundation is an option. And a European public sector home is one too: a
significant share of the most advanced use of this format is found in European
government programmes, and several of those countries are now having the same
conversation. We are helping think this through.

What we are not in favour of is ripping Spectral out in a hurry. That would
mean the ADR has to be rewritten in a format we do not control, on the basis
of an incident that has since been resolved, while things are in fact moving
in the direction we welcome.

## What you can do yourself

If you work with the ADR, use the
[DON Checker](https://github.com/developer-overheid-nl/don-checker) instead
of Spectral directly. How to run it for ADR is described on the page about the
[ADR Checker](https://developer.overheid.nl/kennisbank/api-ontwikkeling/tools/api-design-rules-linter) in
our knowledge base. This tool runs via the CLI or in the browser, and we
maintain the underlying linter and the rulesets. You thereby move your
dependency to a Dutch government organisation, which you may expect to be and
remain open. If you are missing a rule, something is not right or you run into
a problem, feel free to report it in the issues of that repository.

If you use the Spectral ruleset format yourself, let us know in
[the discussion at API Commons](https://github.com/orgs/api-commons/discussions/28).
It makes visible who is watching, and that is exactly what has been missing so
far in every conversation about where this format belongs.

If you have questions about what this means for your own implementation of the
ADR or for your use of our validation tooling, get in touch via
developer.overheid@geonovum.nl.
