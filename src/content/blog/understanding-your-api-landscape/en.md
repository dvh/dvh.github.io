---
title: 'Understanding and Managing Your API Landscape: A Guide for Developers and Architects'
isOriginal: true
---

When API experts talk about the _API Landscape_, they are generally referring to all the APIs **provided** by an organization. [Others define the landscape more broadly](https://apilandscape.apiscene.io), encompassing all stakeholders in the _API Economy_. This broader perspective includes tools for managing, testing, and designing APIs. While some people prefer to focus on “all APIs out there,” I believe it’s important to zoom in on the APIs **used** within an organization. As organizations grow larger, the number of APIs used also increases. In this article, I will explore the importance of understanding your API landscape and the benefits of keeping it up to date.

### Illustrating an API Landscape

To provide an illustration of what an API landscape looks like, let’s take a closer look at our own landscape. We currently have multiple projects in operation:

- Apiwatch: our SaaS tool to manage and monitor your API landscape and API dependencies.
- [Postcode API](https://www.postcodeapi.nu): our _API-as-a-Product_ which provides address validation specifically for The Netherlands.
- [Brouwtoren](https://www.brouwtoren.nl): although this microbrewery is not an IT company, we aim to automate processes as much as possible using APIs.

![](./image-bb2c2ba7.png)

_Our API landscape consists of multiple APIs used across different projects_

### Integration with Programmable Tools

As you can see, we have integrated our projects with various programmable tools through webhooks and APIs to streamline our operations:

- [Moneybird](https://moneybird.com): handles our bookkeeping tasks.
- [Stripe](https://stripe.com): our Payment Service Provider (PSP).
- [Todoist](https://todoist.com): scheduled tasks that require manual checks.
- [Mailerlite](https://mailerlite.com): mailings and marketing automation.
- [Slack](https://slack.com): automated notifications within our internal communication channels.
- [Sumup](https://sumup.com): our card reader and Point Of Sale (POS) system.
- [Giftup](https://giftup.com): gift card distribution and redemption.

### API Disruptions

Even within our relatively small API landscape, we have encountered significant issues with our API integrations, resulting in disruptions to our workflows. Some notable incidents include:

- A major outage of Slack, causing us to miss notifications.
- We were using a retired version of the Todoist API, resulting in the failure to create expected tasks.
- Scheduled maintenance of the Moneybird API, leading to invoices not being sent as intended.

Fortunately, due to our clear overview of the API landscape, we were able to quickly identify these issues and resolve them promptly. Understanding which API versions are in use, where they are integrated, and who is responsible for their integration significantly simplifies bug fixing.

> It is worth noting that while business-critical processes should always have fallback mechanisms in place, it is up to you to determine what qualifies as business-critical. In our case, missing notifications and tasks were just considered inconvenient, and we were able to manually send affected invoices because we were aware of the maintenance window for Moneybird.

### Maintaining Awareness of the API Landscape

As the sole architect of our projects, one might assume that I am well-acquainted with our API landscape. However, in order to stay informed about potential updates, scheduled maintenance, and other service notifications, I already find myself monitoring seven different developer portals regularly.

Therefore, for larger organizations with multiple independent teams, it becomes crucial for solution architects or lead developers to closely monitor the APIs used in their respective projects. They should also communicate any changes, new projects, or API integrations to those responsible for maintaining the organization’s global API landscape. Or, even better, it can be a collaborative effort where the API landscape is updated collectively.

Having an up-to-date API landscape offers not only the benefits of an overview of the APIs in use but also serves as a knowledge base for other teams within the organization. If you can identify who implemented an API and for what purpose, it would be a waste of resources not to seek assistance from your colleagues when needed.

### Don’t Repeat Yourself

The principle of “Don’t Repeat Yourself” (DRY), commonly applied in software development, also applies to global architecture. Why implement multiple PSPs or use different bookkeeping software for each project? Just as you reuse code, you can also reuse tools across projects. Here are a few reasons to embrace this approach:

- Assuming you do not use a different programming language for each project, you can easily reuse implementation code, tests, and other resources across your organization, continually improving them over time.
- Minimizing external API dependencies is beneficial. While using external tools to replace business-critical features introduces additional API dependencies, utilizing the same API version for every project simplifies monitoring for updates. When an API version nears its [end-of-life](https://medium.com/@dvh/dealing-with-the-api-lifecycles-end-of-life-phase-best-practices-for-api-consumers-3479aaf4eff9), migrating your implementation to another version becomes a one-time struggle.
- The choice of a specific tool is typically made after careful consideration. If you believe another tool is better for a project, it is likely better for all projects. By wrapping the implementation within a microservice, it becomes easier to replace underlying tools if necessary.

![Schema of our signup process using AWS Lambda functions as wrappers for API integrations](./image-c634df2a.png)

_We wrap our API integrations in AWS Lambda functions, so the underlying tools are easier to replace if necessary_

### Creating Your Initial API Landscape

Before keeping it up-to-date, you need to establish your initial API landscape. Getting a complete overview of all the APIs used in your organization can be time-consuming, so it’s a good idea to involve your colleagues in inventorying the APIs used in their projects. Another helpful way to identify API dependencies in your projects is by scanning your codebase (e.g., searching your repositories on GitHub) for terms like ‘API’ or ‘SDK’. Make sure to document at least the following information for each API:

- Name and version of the API
- Link to the developer portal and/or status page, if available
- Responsible contact persons within the organization
- Name of the project/function depending on the API

Simply store all this information in a spreadsheet, share it within your organization, and voila! You have just created your API landscape!

#### Apiwatch

Another option is to use Apiwatch, a free tool developed by us that provides a shareable and searchable API landscape. In addition to the benefits of using a spreadsheet, Apiwatch offers a shared inbox for API service emails, ensuring that your entire team has access to them. Moreover, we have already identified the developer portals and status pages for most public APIs, saving you the hassle of searching for them. We are currently working on a paid plan as well, which includes monitoring your API landscape and proactively notifying your entire team of any changes in the API’s lifecycle, downtime, or other issues that require your attention.

![](./image-df237a90.png)

_An API landscape in Apiwatch_

### Conclusion

Development teams use a wide range of tools to build, test, and deploy software applications. These tools can be categorized into various categories, including development environments, code editors, version control systems, build and package managers, testing frameworks, and deployment and monitoring tools.

However, when it comes to integrating APIs, most teams have limited visibility into which APIs are being used, where they are being used, and by whom. Understanding and maintaining an up-to-date API landscape is crucial for organizations using multiple APIs. By closely monitoring the APIs used in projects and documenting essential information such as names, versions, developer portal links, and responsible contacts, organizations can gain a comprehensive overview of their API landscape. This overview not only helps in identifying and resolving issues promptly but also serves as a valuable knowledge base for other teams within the organization.

To create the initial API landscape, organizations can involve colleagues in inventorying APIs used in their projects and scan their codebase for API dependencies. Alternatively, tools like Apiwatch offer a convenient solution by providing a shareable and searchable API landscape, along with a shared inbox for API service emails.

By maintaining an up-to-date API landscape, organizations can ensure smoother workflows, effective bug fixing, and resource optimization, ultimately contributing to improved efficiency and collaboration within the organization.
