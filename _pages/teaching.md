---
layout: page
title: "Teaching"
categories: Teaching
permalink: /teaching/
---

## Teaching Materials

#### @ University of Wisconsin-Madison, as Instructor

{% for course in site.data.teaching %}{% if course.role == "Instructor" %}
* [**{{ course.term }}**: {{ course.title }}]({{ course.url }})
{% endif %}{% endfor %}

#### @ University of Wisconsin-Madison, as Graduate Teaching Assistant

{% for course in site.data.teaching %}{% if course.role == "Teaching Assistant" %}
* [**{{ course.term }}**: {{ course.title }}]({{ course.url }})
{% endif %}{% endfor %}
