---
title: 'Dealing with the API Lifecycle’s End-of-Life Phase: Best Practices for API Consumers'
isOriginal: true
---

### Dealing with the API Lifecycle’s End-of-Life Phase: Best Practices for Developers

![](./image-4649046f.png)

Search for _API lifecycle_, and you’ll probably come across various approaches, primarily from the perspective of API providers. Some articles discuss the API lifecycle from the design and promotion of APIs, while others include API consumers exploring and discovering APIs. In this article, I will focus on the final phase of the lifecycle: the end-of-life phase of an API and how API consumers should deal with it.

### API versions

There is considerable debate about how providers should implement API versioning. Some best practices suggest adding (major) API versions in the URL, while others believe that selecting the version should be negotiated through request headers. In either case, a new version always signifies a different contract between the client and server, essentially creating a new “interface.” Since the “I” in API stands for “Interface,” it means that each API version is essentially a distinct API. While people often use _API_ as a convenient term to group different versions together, I will refer to different versions of APIs as separate APIs throughout this article.

### End-of-Life Phase

When an API is initially implemented, it is typically in its “active” phase. This means that the API is active and currently recommended by its provider. However, over time, the phase may change as the API approaches its end-of-life. This process typically involves deprecating, sunsetting, and retiring the API, often in favor of a new API.

![](./image-d5e765e8.png)

_The end-of-life phase of an API is the final phase of a very long lifecycle_

#### Deprecation

Once an API has been deprecated by its provider, no further development will occur, and support will generally be limited or nonexistent. If a new API is available, the provider likely wants you to transition to it. However, you can still use the deprecated API without any issues. This is assuming that the API provider follows best practices for _retiring_ the API: taking it out of service.

#### Sunsetting

If the provider decides to retire the API, they should change its lifecycle phase to _sunset_. This means that you should stop using the API as soon as possible or, at the very least, before the announced _sunset date_. After that date, the API will be retired and will no longer be functional. If you miss or ignore this date and fail to take action, the features of your applications that depend on this API **will** break and cease to function.

### Response headers

API providers strive to keep their API consumers satisfied and thus provide essential information about changes in the end-of-life phase. The most common method is through service mails, press releases, updates on developer portals, and other human communication channels. However, there is also a machine-readable way to inform clients of (upcoming) changes in the lifecycle: the Deprecation and Sunset response headers.

#### Deprecation header

The Deprecation header is a response header that may be present if the requested API is deprecated. The value is a timestamp, which can be in the past or future. A future timestamp indicates when the API **will be** deprecated, while a timestamp in the past indicates when the API **was** deprecated.

#### Sunset header

The Sunset header is a response header that may be present if the requested API is sunset. The value is a future timestamp, indicating when the API **will be** retired. After that, the API will likely no longer respond, so a timestamp in the past makes no sense.

Both headers could be accompanied by a Link header with rel="deprecation" or rel="sunset" to direct the API consumer to a URL with more (human-readable) information about the current phase of the API.

> Note: both headers are no standard HTTP headers but proposals from API guru [Erik Wilde](https://twitter.com/dret). Currently, [Sunset is an RFC](https://datatracker.ietf.org/doc/html/rfc8594) and [Deprecation is a draft](https://datatracker.ietf.org/doc/html/draft-ietf-httpapi-deprecation-header-02).

### Implementation

Although these headers are a useful way to inform clients about the need for action, API providers do not provide guidance on implementing these use cases, as it is up to the consumer. A proper implementation involves checking every response for the presence of Deprecation or Sunset headers (or periodically pinging the API if it affects performance) and then incorporating a mechanism to alert you of critical phase changes. You could log response headers and monitor them or implement a notification mechanism in your application according to your requirements.

### Conclusion

Regardless of whether you choose to implement the technical solution mentioned above, you still depend on the choice of API providers to implement this. And as both headers are still proposals, many API providers have not implemented them. However, if they do, implementing a warning mechanism in case of such changes still requires additional effort and may introduce new dependencies in your application. For example, if you use a Slack webhook to inform your team, there is a chance that Slack itself may sunset the endpoint you are using at some point.

The best way to discover critical API changes is by taking personal responsibility. Ensure you don’t miss service mails, keep an eye on developer portals, and maintain an up-to-date understanding of the APIs your applications depend on by managing your _API Landscape_ effectively.
