---
title: 'Why APIs are the missing ‘link’ in Linked Open Data'
isOriginal: true
---

![](./image-1.jpg)

About eleven years ago I worked at a startup in The Netherlands trying to provide people a simple way to find other people in the growing jungle of social networks. Friendster, ICQ, Orkut, Wayn and MySpace (Facebook didn’t exist yet) were only a few of the many online possibilities to get in touch with friends you hadn't seen in years. As there were almost no APIs available at the time, we had to find workarounds to get the desired results. We simulated a search request on each network, scraped the result pages, converted them to XHTML and used XSL templates to find the HTML elements containing the search results.

Maintaining the templates to keep them working every time the sites changed their layout became an annoying, almost full time, job. It was then when I started shouting that everyone should provide access to their data via a proper API (in Dutch it's pronounced "ah-pee" so it's nice to shout it out really loud).

It must have been around the same time that the W3C started working on the Semantic Web. Modeling the expanding World Wide Web of the future became a university concern with dozens of academics writing proposals and papers, led by Sir Tim Berners-Lee himself. The results consisted of mainly paperwork and a lack of interest from the people who should use it. It was at this point that the paths of the fast and furious developer community and academic world parted.

**The rise of data**

Almost thousands of IP addresses, mobile devices, petabytes, websites and processor types later, I finally got my APIs (the only thing that got less over the years was the number of social networks). The growing amount of connected devices reflected the growing demand for proper data access. In 2013 the Open Data movement was initiated by Barack Obama pledging for transparency, soon followed by European Commissioner for Digital Agenda Neelie Kroes who calls data "[the oil of the 21st century](https://www.youtube.com/watch?v=9Jq4Qy1UeAE)".

With the rapidly growing amount of data to be published, either through connected devices (IoT), social networks or governments, the Data Economy really took off. Developers became aware of the fact they were actually allowed to use this data to create new applications, allowing them to earn money with it if they want to. However, while most developers rely on the widely accepted and community embraced RESTful JSON standards, a lot of Open Data is still not available in developer friendly ways and thus is not being used. Since I joined the Dutch Linked Open Data program two years ago, I have formed the opinion that this is a failure of Tim Berners-Lee’s (in)famous [Five Stars of Linked Open Data](http://5stardata.info). Let’s have a quick look at them one by one.

**Five Stars of Linked Open Data**

_“Make your stuff available on the Web (whatever format) under an open license”_ ★

The first star basically means you can publish your data as a scanned PDF if you really choose to do so, but whatever format you publish your data in, make the license to it open. Fortunately I have not often seen this type of Open Data publishing by governments, because to developers it’s pretty useless without sufficient metadata. But an open directory with all images of an art collection is still nice to have.

_“Make it available as structured data (e.g., Excel instead of image scan of a table)”_ ★★

Now we’re getting somewhere. With statistics available as an Excel I am able to copy/paste, parse or transform the data so I can communicate with it.

_“Use non-proprietary formats (e.g., CSV instead of Excel)”_ ★★★

Ok, whatever, that’s just a principal matter I guess. So far it’s easy for data publishers to provide ‘three star’ data and for developers to work with it.

_“Use URIs to denote things, so that people can point at your stuff”_ ★★★★

Uhmm… What? So this is where the Semantic Web comes in. Let’s park this for a moment and continue with the next star.

_“Link your data to other data to provide context”_ ★★★★★

Instead of just identifying your own data using self-minted URIs, you point some of them to existing external URIs. So if you have a dataset describing all the cars in your street and you would like to identify each cars manufacturer, you might point it to an external car manufacturer datasource instead of creating your own.

**SPARQL, RDF and triplestores**

Just pointing your URIs to external URIs (five stars) instead of internal URIs (four stars) is no big deal. But you’ll need to make a giant leap to bridge the gap between the third and fourth star. Going from three to four stars actually means converting your data to RDF, which is a very steep learning curve for both data publishers and consumers. As a publisher you need to invest in your infrastructure (RDF is stored in specialized databases called triplestores), knowledge and time. To model your data you need to be aware of [Linked Data](http://en.wikipedia.org/wiki/Linked_data) principles and your domain information architecture. To consume Linked Data you need to know about SPARQL, a query language to query RDF from triplestores. Abstractly RDF consists of subject-predicate-object expressions known as ‘triples’, which have little to do with the familiar and simple REST API ‘resources’ that we use to build applications with. There are ways to transform the data and alter the views, but then again as a developer I just want a simple resource the way I am used to.

According to [EU studies](https://joinup.ec.europa.eu/sites/default/files/85/31/25/Study_on_business_models_for_Linked_Open_Government_Data_BM4LOGD_v1.00.pdf), the amount of apps being made with Linked Data are negligible. And even though Linked Data fanatics say that “you don’t need API’s because a SPARQL endpoint is an API itself”, I think it’s equivalent to giving the whole world read access to your SQL database. Besides the complexity, another problem with SPARQL is that it’s performance is often not sufficient to access real time data. All those things you use an API for, like caching, monitoring, security, etc. are not available when only exposing a SPARQL endpoint. You are not able to create access levels or monitor the usage of your data per user. That said, an ongoing discussion is whether you may call data ‘Open Data’ when you ask the user to apply for an API Key. In my opinion ‘open’ should point to the fact that it’s free to use for whatever purpose, but it’s perfectly fine to use API Keys to see what’s going on, enable rate-limiting in favour of server health and to keep in touch with consuming parties.

**Benefits of Linked Data**

So, does Linked Data suck? No, it doesn’t. In fact I’ve been thrilled to see the power of Linked Data in real world situations. By adding links to both properties and values you give meaning and context to your data. For example, _postalcode_ in Dataset A might be interpreted the same as _zipcode_ in Dataset B because both properties link to the same definition in a remote _vocabulary_. By adding a link to the [DBPedia page of Mercedes](http://dbpedia.org/page/Mercedes-Benz) instead of using just the string “Mercedes” I am able to fetch the brands logo, headquarters, CEO, and even the most popular places of interest in the CEO’s birthplace if I want to. DBPedia.org is the Linked Data version of Wikipedia, by the way.

When using triples, SPARQL gives you the ability to query among different datasets at once, linking them together and make queries like “Give me all the cars in my street of the brand which CEO lived in one of the cities where the band Metallica ever gave a live performance”. Now I don’t know why you’d like to know that, but Linked Data makes this possible. You can imagine this could be extremely valuable for marketeers and scientists as they don’t have to invest a lot of time in surveys anymore.

To achieve this type of querying your need triples and at least four star data. But to provide meaning and context so you can link your data to other datasets, an alternative route will also do the trick. Let me introduce my own data publishing model.

**Six Stars of Linked Open Data**

Let’s keep stars one, two and three the same for simplicity. So we have our CSV, now what? Well, why not provide an API? Provide a simple RESTful JSON API so developers can start using your data right away without having to harvest the data all the time. Here’s my fourth star:

_“Provide online access via web services (RESTful JSON API) so developers can use your stuff the way they are used to”_ ★★★★

Now we don’t have Linked Data yet, but it’s a start. Make it easy for publishers to advance to the next step after their CSV publishing. Everyone can make a simple read-only RESTful JSON API nowadays, so just do it. With a little effort people will start consuming your data, which gives you insights if the data is wanted at all. If nobody likes it, stop here and keep the API up and running, just in case. If people do like it, perhaps it’s worth to start thinking about Linked Data. But still you don’t need to spend hours of learning or a lot of money on architects to advance to my fifth star:

_“Add context (JSON-LD) to your API so it can be linked to other datasets, developers know what the data means and Linked Data enthusiasts can convert it to RDF, store it in triplestores and use SPARQL if they want to”_ ★★★★★

So by adding this great thing called [JSON-LD](http://json-ld.org) we are able to add links and context using valid JSON, even to existing APIs without breaking backwards compatibility. JSON-LD became an official W3C recommendation in 2014 and is meant to bridge the gap between APIs and Linked Data. You can expose JSON-LD using content negotiation, but you can also choose to link to the context files in the response headers. Personally I prefer content negotiation (application/ld+json) and provide links in the JSON resource itself to make it easy to consume.

The nice thing about JSON-LD is that there are libraries available in many popular languages to convert every resource to RDF without the need to know anything about RDF at all. By doing this, we’ve made it to my sixth and final star:

_“Convert your JSON-LD resources to RDF, store them in triplestores and expose a SPARQL endpoint so people can use SPARQL to access your data”_ ★★★★★★

Here we are. By following these steps we have a complete set of Linked Open Data including an easy to use RESTful JSON(-LD) API without uncertain investments with a low ROI after exposing three star data. Developers happy, publishers happy, academics happy. As an API addict I truly believe in the benefits of Linked Data. But to reach the ultimate way to publish your data you should keep these Six Stars in mind. Because as the world can't live without good APIs anymore, so can't Linked Data. Let’s bridge the gap and bring the best of both worlds together.

_The 'Six Stars' are also mentioned in an interesting article on this topic by ProgrammableWeb last week: "How Linked Data solved a digital age marketing problem"._
