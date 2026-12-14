---
layout: base.njk
title: About Us
description: Learn more about Dock Repair Pros, a directory of dock repair and dock building companies.
permalink: /about/index.html
---

<section class="page-header">
  <div class="container">
    <h1>About {{ config.siteName }}</h1>
  </div>
</section>

<section class="content-section">
  <div class="container">
    <div class="content-wrapper">
      <h2>Our Mission</h2>
      <p>We help property owners find local dock repair and dock building companies. This directory is built for searches like dock repair near me, dock repair companies near me, and city-specific queries such as dock repair Cape Coral FL, Lake of the Ozarks MO, Charleston SC, or Jacksonville FL.</p>

      <h2>What We Cover</h2>
      <p>{{ config.siteName }} lists {{ config.servicePlural }} and related marine work when known, including:</p>
      <ul>
        {% for service in config.serviceTypes %}
        <li>{{ service }}</li>
        {% endfor %}
      </ul>
      <p>We aim to keep contact details and service information current. Each listing shows its source and last-verified date when available. License numbers appear when the data includes them.</p>

      <h2>For Business Owners</h2>
      <p>If you operate a {{ config.serviceName }}, you can:</p>
      <ul>
        <li>Claim and manage your listing</li>
        <li>Request featured placement for increased visibility</li>
        <li>Reach property owners searching for dock repair near them</li>
        <li>Keep services, phone, website, and license details accurate</li>
      </ul>

      <p><a href="{{ '/get-featured/' | url }}" class="btn btn-primary">Get Featured Today</a></p>

      <h2>Contact Us</h2>
      <p>Questions or feedback are welcome.</p>
      <p>Email: <a href="mailto:{{ config.contactEmail }}">{{ config.contactEmail }}</a></p>
    </div>
  </div>
</section>
