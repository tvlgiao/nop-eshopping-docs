---
title: Speed
permalink: /performance/
lead: Which settings and pictures keep your store fast.
---

On a fast shop, shoppers see a page at once and can use it, on a phone too. eShopping does much of the work by itself. This page shows what is left for you: a few
switches of nopCommerce, and your pictures.

* TOC
{:toc}

## What the theme does by itself

- Pictures of the home page, the categories and the product page exist in several sizes. A phone gets a small one, a large screen a large one.
- Pictures further down load only when the shopper comes near them.
- The fonts of the [presets](/look-and-presets/#fonts) come from your own shop, not from another company.
- A video loads only after a click.
- A popup loads only when it is about to show.

## Switches of nopCommerce

Check these once after the installation. In a new nopCommerce, most of them are right already.

### App settings

Open **Configuration → Settings → App settings**, part **Bundling & minimization**.

| Setting | What it does | Default |
|---|---|---|
| **CSS bundling and minification** | Joins the style files into a few small ones. Leave it on | On |
| **JavaScript bundling and minification** | Joins the script files of nopCommerce. Leave it on | On |
| **Enable disk cache** | Keeps the joined files on disk. Leave it on | On |

nopCommerce restarts when you save this page, so do it at a quiet time.

> Developers often turn these off while they work on a shop. Look here again before you open.

After a restart, the first visitor of each page waits longer. Open the home page, a category and a product yourself, then the shop is ready for others.

### General settings

Open **Configuration → Settings → General settings**, part **Minification**, in the advanced view.

| Setting | What it does | Default |
|---|---|---|
| **Use response compression** | Sends pages in a smaller form. Leave it on, unless your server already does this | On |

### Catalog settings

Open **Configuration → Settings → Catalog settings**.

| Setting | What it does | Default |
|---|---|---|
| **Ignore ACL rules (sitewide)** | Skips the question which customer role may see a product. Leave it on if you limit nothing to a role | On |
| **Ignore "limit per store" rules (sitewide)** | Skips the question which store shows a product. Leave it on if you have one store | On |
| **Display all pictures on catalog pages** | Prepares all pictures of each product for the lists. Leave it off: the cards of eShopping show one picture, so it only costs time | Off |

> The first two are in the part **Performance**. Turn them off when you do use such limits: with the switch on, shoppers can see what you wanted to hide. See
> [Selling to businesses](/b2b/) and [Several stores](/multi-store/).
{: .warn}

## Pictures

Large pictures are the most common reason for a slow shop.

| Picture | Good size | Note |
|---|---|---|
| Hero carousel, computer | 2000 × 857 pixels | The first thing most visitors load |
| Hero carousel, phone | 1000 × 625 pixels | Add one: without it, phones show the middle of the large picture |
| Category | 800 × 800 pixels | Shown whole at the head of the category. The menu and the subcategory links cut it to a square |
| Product | 1280 pixels wide | More is used only in the full-screen view |

Before you upload:

- Save photos as JPEG or WebP. PNG suits logos and drawings, but makes photos large.
- Cut away empty edges.
- Do not put text into a picture. It cannot be translated, and it is hard to read on a phone.

nopCommerce makes the smaller sizes for you. Two of its settings matter, under **Configuration → Settings → Media settings**, in the advanced view:

| Setting | What it does | Default |
|---|---|---|
| **Maximum image size** | Larger uploads are made smaller, to this number of pixels on the longer side | 1980 |
| **Default image quality (0 - 100)** | A lower number gives smaller files and less detail | 80 |

After you change the quality, pictures that were made before keep the old one until their files are deleted from the server. When a product is new,
its pictures are made at the first visit, so that visit can take longer.

Pictures inside your own texts, such as blog posts and topics, are not made smaller for phones. Upload them in the size you need.

## Settings of eShopping

| Setting | Effect on speed | Default |
|---|---|---|
| **Look & presets**, **Load Google Fonts** | Fetches fonts from another company on every page. The fonts "(self-hosted)" need no such trip | Off |
| **Engagement**, **Page transition cover** | Makes the next page show later | Off |
| Hero carousel, number of slides | Each slide brings one more picture. Two or three are enough for most shops | No slide with a picture |
| Sections of the home page | Each section adds pictures or products to the page. Hide what nobody uses | 14 sections |

## Other plugins and your server

- Chat windows, statistics, reviews and advertising load scripts of their own on every page. Remove those you do not use. To see what one of them costs, turn
  it off and measure again.
- The **Swiper widget** of nopCommerce, a picture slider, is on in shops with sample data. The home page of eShopping has a hero carousel of its own, so turn the
  widget off under **Configuration → Widgets**. In our tests this gave the home page up to nine points more in the speed test on a phone.
- Uninstall plugins of nopCommerce that you do not need. They make the start longer.
- Ask your hosting company for HTTP/2 or newer. eShopping loads its scripts as separate small files, and this fetches them side by side.

## Measure

1. Open the page speed test of Google, or the Lighthouse tab in the developer tools of Chrome.
2. Test a category and a product too, not only the home page.
3. Test each page three times and take the middle result. The numbers go up and down.
4. Change one thing, then measure again.

Lighthouse also gives points for search engines (SEO). A category or product without a **Meta description** loses some there. You write it in the part **SEO** of the
category or product.

Test the open shop as a visitor, not signed in as an administrator.

## When the shop is slow

| You see | Look at |
|---|---|
| Only the first visit after a restart is slow | This is normal. Open the main pages once yourself |
| Every page is slow | **App settings**, other plugins, the server |
| Only the home page | Hero pictures, number of sections |
| Only pages with many products | Fewer products on a page. You set the number in the category |
