---
title: Privacy
permalink: /privacy/
lead: What the theme stores in the browser and what it shows about orders, for your privacy policy.
---

Your shoppers may ask what your shop remembers about them. This page lists what the theme eShopping adds to nopCommerce. nopCommerce itself, and
other plugins such as payment or statistics, store and send more. Ask their makers too.

> This page is a list of facts, not legal advice. Which of them your privacy policy must name, and whether you need consent for them, depends on your
> country. Decide it with your lawyer.
{: .warn}

* TOC
{:toc}

## In short

- The theme sets two cookies, `eshopping-viewmode` and `eshopping-brands-view`. They hold the chosen view of a product list and of the brands page.
- It keeps small notes in the browser, such as "dark mode" or "popup seen". They hold no name, email address or customer number, unless the shopper types one into a
  text option of a product.
- With the settings of a new installation, the pages of the theme load nothing from other companies. Some settings change this: see
  [Other companies](#other-companies).
- Messages about sales show product, place and time, never a person.

## Cookies

| Name | What it holds | How long |
|---|---|---|
| `eshopping-viewmode` | Grid, list or [bulk order](/bulk-order/), after the shopper chose a view where the bulk order table is offered | 180 days |
| `eshopping-brands-view` | A to Z or grid, after the shopper chose a view of the brands page. The page then opens in this view at once | 180 days |

nopCommerce sets cookies of its own, for example for the customer, the language, and products that were viewed or compared.

## Notes in the browser

Browsers have two places for such notes. The "local storage" stays until the shopper clears it. The "session storage" ends when the tab is
closed. The theme does not send these notes to other companies; its scripts read them on the shopper's own device.

### Until the shopper clears them

| Name | What it holds |
|---|---|
| `eshopping-theme-mode` | Light, dark or the setting of the device. See [Dark mode](/dark-mode/) |
| `eshopping-announcement-dismissed` | A code for the announcement that was closed, so that it stays closed |
| `eshopping-brands-view` | The view of the brands page: A to Z, or grid. The cookie of the same name is its copy for the shop |
| `eshopping-popup-newsletter`, `eshopping-popup-promo`, `eshopping-popup-exit` | When this popup was last shown. With **Not again for (days)** at 0, a note until the tab is closed |
| `eshopping-nl-subscribed` | That somebody subscribed to the newsletter in this browser. The address is not in it |

### Until the tab is closed

| Name | What it holds |
|---|---|
| `eshopping-toast-seen` | Addresses of products whose sales message was shown |
| `eshopping-toast-off` | That the sales messages were closed |
| `eshopping-facets-…` | Which groups of a filter are open |
| `eshopping-bulk:…` | Quantities and options chosen in a bulk order table, also text the shopper typed into an option |
| `eshopping:cart:box:…` | Which boxes on the cart page are open |
| `eshopping:cart:focus` | The place in the cart to go back to, and quantities being saved. Removed on the next cart page |
| `eshopping.wishlist.note` | The message after a change of a wishlist, with names of lists or products. Removed on the next wishlist page |
| `eshopping-navigating` | That the next page is loading. Only with **Page transition cover** |

## The cookie bar

nopCommerce has a cookie bar with one button, OK. Turn it on with **Display EU cookie law warning** under **Configuration → Settings → General
settings**, in the advanced view. eShopping shows it in the look of the theme.

> This bar informs. It does not block anything, and shoppers cannot refuse. Whether that is enough for you is a question for you and your lawyer.
{: .warn}

While the bar is open, the popups and sales messages of eShopping wait, and they neither read nor write their notes. The other notes and the cookie
above do not wait: they are written when the shopper does something, such as switching to dark mode.

If you need real consent, use a consent tool of another maker. A developer can make our popups wait for it: see
[For developers](/developers/#consent-tools).

## What the shop shows about orders

Two places tell visitors about real orders. Both are on after the installation.

| Where | What it says | How to turn it off |
|---|---|---|
| Sales message, see [Popups and messages](/engagement/#recent-sales) | "Someone in Germany bought", a product, "3 hours ago" | Tab **Engagement**, **Show recent sales** |
| Product page, see [Product page](/product-page/) | "Bought 2 hours ago" | Tab **Product page**, **Show last purchase** |

They never show a name, street, phone number, order number, amount or quantity. A sale shows ten minutes after the order at the earliest, and its time is
rounded. For the sales message, eShopping also makes it hard to recognise a buyer:

- A city or a country is named only when at least five different buyers from there ordered in the last 90 days. By default, only the country is named.
- With fewer than three different buyers in the chosen days, there is no message at all.
- Each buyer appears once, with one product.

The line on the product page names no place, but it has no smallest number of buyers. Somebody who knows of an order may still guess. Leave both off for products that people buy
in private, such as health products.

## What the server counts

| What | Where it is kept |
|---|---|
| "5 viewing now" on a product page (**Show viewers**) | In the memory of the server, for the minutes you set. It uses a code made from nopCommerce's identifier of the visitor, and one made from part of the IP address. A restart deletes it |
| Popular searches | nopCommerce saves searches with the customer number. eShopping counts them and shows a word only after several customers searched for it. See [Search](/search/#popular-searches) |
| Questions about a product | Name, email address and question are sent to your shop as an email through nopCommerce |

To protect the shop, the server also counts how often a visitor or an IP address calls certain functions in a short time.

## Other companies

These send data of your visitors to others, at the least their IP address:

| What | When | Default |
|---|---|---|
| Google Fonts | On every page, when **Load Google Fonts** is on. This is before any consent. See [Look and presets](/look-and-presets/#fonts) | Off |
| YouTube, Vimeo | After a click on the video in a home page section | Only if you add a video |
| Voice search | When the shopper uses the microphone. The browser may send the voice to its maker | On |
| Facebook, X, LinkedIn, Pinterest | After a click in the share menu of a product | On |

Pictures or code that you copy from other sites into your own texts load from there too.

## Statistics plugins

The theme sends nothing to Google or Facebook. nopCommerce's own plugins for Google Analytics and Facebook Pixel do, when they are on. Three things to know:

- A new shop with sample data has the Google Analytics plugin turned on. If you do not use it, turn it off under **Configuration → Widgets**.
- That plugin also reports changes of the cart from your server. It does so before the shopper presses OK in the cookie bar.
- An opened quick view counts as one page view.

## For your privacy policy

You edit the page under **Content management → Topics (pages)**. The one that comes with nopCommerce has the system name `PrivacyInfo`. Things to think about:

- the cookie and the notes in the browser, and what they are for
- messages about sales and purchases, if you leave them on
- the newsletter, and how to leave it
- voice search, videos and fonts, if you use them
- nopCommerce's own cookies, your payment and delivery companies, your statistics

Look at this page again after an [update](/update/), and whenever you turn on a function that is named here.
