---
title: Home page sections
permalink: /home-sections/
lead: "The 15 section types: what each one shows and what it needs."
---

Shoppers see one kind of content in each section of your home page. This page describes the 15 types in the order of the window that opens
with **Add section**. How to add, move, hide and translate them: [Home page builder](/home-page/).

* TOC
{:toc}

## What many sections share

- The form counts the characters of each text and says how many fit.
- **Accent words** stand out in the heading: in colour or in italics, depending on the type. Enter words of the heading. Words that are not
  in the heading are added at its end.
- Links are addresses of your store that start with `/`, such as `/tools`, or full addresses with `https://`, `mailto:` or `tel:`.
- Products, categories and brands appear only if the shopper may see them: published, and open to the shopper's role and to the store.
- Put no words into pictures. The slides of the **Hero carousel** and **Image with text** have a field that describes the picture for people who
  cannot see it.
- "Default" is what a new section has. The sections of the [installation](/home-page/#the-home-page-after-the-installation) come with
  texts.

## Hero carousel

Large pictures with a heading, a text and a button. The slides change by themselves or when the shopper swipes, uses the arrows or chooses
one of the marks at the bottom.

{% include figure.html src="s-section-hero" alt="A wide picture with a heading, a short text and a button on its left side, arrows at the sides" %}

It needs a **Picture** in at least one slide. A slide without a picture is not shown.

| Setting | What it does | Default |
|---|---|---|
| **Slides** | Up to 10 | One, empty |
| **Change slides by itself** | The slides wait while the pointer or the keyboard is on them. For visitors who asked their device for less motion they start paused | On |
| **Seconds per slide** | 3 to 20 | 6 |
| **Show arrows** | Previous and next, at the sides | On |
| **Show the pause button** | Keep it while the slides change by themselves: some people need to stop them | On |
| **Full width** | The slides reach the edges of the content area, without round corners | Off |

Each slide has:

| Field | What it does | Default |
|---|---|---|
| **Picture** | Best 2000 × 857 pixels (21:9). What does not fit is cut at the edges | Empty |
| **Picture for phones** | For screens up to 640 pixels wide. Best 1000 × 625 (16:10). Without it phones show the middle of the large picture | Empty |
| **Alternative text of the picture** | What the picture shows, for people who cannot see it, up to 100 characters. A slide with a picture alone needs it. Leave it empty if the texts of the slide say the same | Empty |
| **Heading**, **Accent words** | Up to 120 and 60 characters | Empty |
| **Text** | One or two sentences, up to 240 characters | Empty |
| **Button text** | Up to 40 characters. Empty: "Shop now" | Empty |
| **Button link** | Without it the slide has no button | Empty |
| **Side of the text** | Choose the side where the picture is calm | **Start (left; right in right-to-left languages)** |
| **Darkening behind the text (%)** | 0 to 80. Raise it until the white text is easy to read | 45 |

> The slides of the default home page have texts, but no pictures and no links. Add both.

## Trust strip

Up to four short promises side by side, each with an icon.

{% include figure.html src="s-section-trust" alt="A strip with four short texts, each with an icon before it" %}

It needs at least one item with a title or a text.

Under **Items** you add up to four. Each has:

| Field | What it does | Default |
|---|---|---|
| **Icon** | Ten icons, such as **Truck**, **Lock** or **Clock**, or **No icon** | **Shield** |
| **Title** | Two or three words, up to 40 characters | Empty |
| **Text** | One short line, up to 100 characters | Empty |

> Promise only what your store keeps. A line about free shipping or returns must match your real terms.

## Product slider

A row of product cards that shoppers move sideways. A wide screen shows five at a time. Use several of these sections with different sources.

{% include figure.html src="s-section-products" alt="A row of product cards below a title, with arrows to see more" %}

It needs at least one product that the shopper may see.

| Setting | What it does | Default |
|---|---|---|
| **Products** | Where the products come from, see below | **Shown on the home page (a setting of the product)** |
| **Category** | Only for **One category** | Empty |
| **Picked products** | Only for **Picked by hand**: up to 24, in your order. Search by name, SKU or id | Empty |
| **Number of products** | 1 to 24, also for picked ones | 8 |
| **Title** | Up to 80 characters. Empty: a title that fits the source, such as "New Arrivals" | Empty |
| **Small label** | A few words beside the title, up to 30 characters. Not shown on phones | Empty |
| **Tag on the pictures** | A word on each picture. It replaces the "New" badge of these products | **By source: Staff Pick, Popular or New** |
| **Text of the tag** | Only for **Your own text**, up to 20 characters | Empty |
| **Icon** | **Star**, **Trophy**, **Sparkle** or **No icon** | **Star** |
| **Text of the link** | Up to 40 characters. Empty: "View all" | Empty |
| **Address of the link** | Empty: the category, or nopCommerce's page of new products if it is turned on. Other sources have no link | Empty |

| Source | Where the products come from |
|---|---|
| **Shown on the home page (a setting of the product)** | Products with **Show on home page** |
| **Bestsellers (paid orders of this store)** | What sold most in paid orders. Cancelled orders do not count |
| **Marked as new** | Products with **Mark as new**, between its start and end date |
| **One category** | The products of the category. Those of its subcategories too, if **Include products from subcategories** is on |
| **Picked by hand** | Your own choice |

This setting stands under **Configuration → Settings → Catalog settings**.

## Products by category

One block for each of several categories: the products in tabs, and links to the subcategories beside them. **Load more** adds products
without a new page.

{% include figure.html src="s-section-category-products" alt="A block with the name of a category, tabs, four product cards and a list of subcategories" %}

It needs a category with a product. You can have up to three of these sections.

| Setting | What it does | Default |
|---|---|---|
| **Categories** | Up to 6, in your order. Empty: the first top-level categories | Empty |
| **Number of categories** | Only when no category is picked, 1 to 6 | 3 |
| **Products at a time** | How many a tab shows first, and how many **Load more** adds, 1 to 12 | 4 |
| **Number of subcategories** | Links beside the products, 0 to 12; a button shows the rest. 0: no links | 6 |
| **Tab "Bestselling"** | What sold best in paid orders of this store | On |
| **Tab "Featured"** | Products with **Is featured product?** in the category | On |
| **Tab "New"** | The newest products, whether they are marked as new or not | On |
| **Tab "Top rated"** | Products with approved reviews, the best average first | Off |
| **First tab** | The tab that is open at first | **Featured** |
| **Load later categories on scroll** | The first category comes with the page, the others shortly before the shopper reaches them | Off |

A tab without a product is not shown. If the first tab has none, the next one takes its place.

> Are all your products in subcategories? Then turn on **Include products from subcategories** in nopCommerce, or the top-level categories
> count as empty.

## Why choose us

Reasons to buy from you, beside a dark panel with numbers or a picture.

{% include figure.html src="s-section-why-us" alt="A dark panel with numbers on the left, a heading, a text and three reasons on the right" %}

It needs a heading, a text or a number. **Bullets** alone are not enough.

| Setting | What it does | Default |
|---|---|---|
| **Small title** | Above the heading, up to 30 characters. Without a heading it is the heading | "Why Choose Us" |
| **Heading**, **Accent words** | Up to 80 and 60 characters. The accent is in italics | Empty |
| **Text** | Two or three sentences, up to 400 characters | Empty |
| **Numbers** | Up to four: **Value** (8 characters), **Suffix** such as + or % (3) and **Label** (30) | Empty |
| **Bullets** | Up to three reasons: **Icon**, **Title** (40 characters) and **Text** (140) | Empty |
| **Panel picture** | Fills the dark panel, darkened behind the numbers | Empty |

Without numbers and without a panel picture there is no panel, and the text takes the full width.

> The numbers are claims about your business, such as "15+ years". Enter only what you can prove. The figures of the
> [sample copy](/home-page/#start-again-with-the-default-sections) are invented: replace or delete them.
{: .warn}

## Customer reviews

What customers wrote about your products: the average rating, a bar for each number of stars, and cards with single reviews. All of it comes
from nopCommerce's product reviews.

{% include figure.html src="s-section-reviews" alt="An average rating with bars for one to five stars, and a row of review cards below" %}

It needs enough approved reviews, see **Minimum number of reviews**. You approve them under **Catalog → Product reviews**.

| Setting | What it does | Default |
|---|---|---|
| **Title** | Up to 80 characters. Empty: "Customer Reviews" | Empty |
| **Reviews to show** | **The newest**, **The newest with 4 or 5 stars** or **The ones chosen below** | **The newest** |
| **Chosen reviews** | Up to 12, in your order. Search in title and text | Empty |
| **Number of cards** | 1 to 12 | 8 |
| **Minimum number of reviews** | The section shows once the store has this many approved reviews, 1 to 50 | 3 |
| **Show the summary** | Average, number of reviews and the bars, counted from all approved reviews of the store | On |
| **Show the share of good ratings** | Adds "… % rated 4 stars or more" | Off |
| **Link text** | Up to 40 characters. Empty: "View all" | Empty |
| **Link address** | A page with more reviews. Without it there is no link | Empty |

- The name of a customer follows **Customer name format** in the customer settings. An email address is never shown; the card says "Guest"
  instead.
- A tick, "Verified buyer", stands beside a customer with a paid order of the product in this store.
- Reviews of products without **Allow customer reviews** are left out.

## Resources and guides

Cards with a picture, a title and a short text that lead to guides or articles.

{% include figure.html src="s-section-resources" alt="Three cards with pictures, each with a small badge, a title and a short text" %}

It needs blog posts with the right tag, or items you write in the form.

| Setting | What it does | Default |
|---|---|---|
| **Title** | Up to 80 characters. Empty: "Resources & Guides" | Empty |
| **Cards from** | **Blog posts with a tag** or **Items below** | **Blog posts with a tag** |
| **Tag of the posts** | The newest posts with this tag, in the shopper's language. Empty: the newest posts of the blog | "guide" |
| **Number of posts** | 1 to 6. Your own items are always shown all | 3 |
| **Badge of the posts** | A word on the picture, up to 20 characters. Empty: no badge | "Guide" |
| **Items** | Up to six cards of your own | Empty |
| **Text of the link beside the title** | Up to 40 characters. Empty: "View all" | Empty |
| **Link beside the title** | Empty: no link | Empty |

Each item has a **Picture** (16:9, best at least 960 pixels wide), a **Badge**, a **Title** (80 characters), a **Text** (160) and a **Link**.
An item without a title is not saved.

To put a post here, enter `guide` under **Tags** in **Content management → Blog posts**.

## Popular brands

A row of brand logos. Each leads to the page of the brand. The row moves by itself when not all fit.

{% include figure.html src="s-section-brands" alt="A row of brand logos with their names, with arrows and a link to all brands" %}

It needs a published manufacturer. Brands are the entries under **Catalog → Manufacturers**; the logo is the picture there.

| Setting | What it does | Default |
|---|---|---|
| **Title** | Up to 80 characters. Empty: "Popular Brands" | Empty |
| **Brands** | **All manufacturers, by their display order** or **The manufacturers chosen below** | All |
| **Chosen manufacturers** | Up to 24, in your order | Empty |
| **Number of brands** | 0 to 24. With 0 the section is not shown | 12 |
| **Only with a logo** | Leaves out brands without a picture. Otherwise they show their first letter | Off |
| **Move by itself** | One brand every 4 seconds, with a pause button. It stops when the shopper moves the row | On |
| **Link text** | Of the link to all brands, up to 40 characters. Empty: "View All Brands" | Empty |

## Blog posts

The newest posts of your blog, with picture, date and the first lines. The picture is the first one in the post.

{% include figure.html src="s-section-blog" alt="Three blog posts as cards, each with a picture, a date, a title and a short text" %}

It needs the blog to be on, and a post in the shopper's language.

| Setting | What it does | Default |
|---|---|---|
| **Title** | Up to 80 characters. Empty: "Latest from the Blog" | Empty |
| **Number of posts** | 1 to 6 | 3 |
| **Text of the link to the blog** | Up to 40 characters. Empty: "View all" | Empty |

## Newsletter

A dark band with a form to subscribe to your newsletter. The addresses are in **Promotions → Newsletter subscribers**.

{% include figure.html src="s-section-newsletter" alt="A dark band with a heading on the left and a field for the email address with a button on the right" %}

It needs nopCommerce's newsletter box: **Hide newsletter box** in the customer settings must be off.

| Setting | What it does | Default |
|---|---|---|
| **Heading** | Up to 60 characters | "Stay Updated with Our Newsletter" |
| **Accent words** | In gold, up to 40 characters | "Our Newsletter" |
| **Text** | Up to 160 characters. Promise only what your newsletter keeps | Empty |
| **Button** | Up to 30 characters. Empty: "Subscribe" | Empty |
| **Small print** | Below the form, up to 200 characters. With **GDPR enabled** a link to the privacy page follows | Empty |

> Does the list show a note about the subscription type? Then the form says "thank you" but subscribes nobody. Open **Promotions → Subscription types** and
> turn on **Ticked by default** for one type.
{: .warn}

If the newsletter asks for a captcha, the band has a button that leads to the form in the footer. For this, turn on **Show the newsletter form**
in the tab **Footer**.

## Text

A block of formatted text, for example about your store.

{% include figure.html src="s-section-rich-text" alt="A card with a centred heading and two paragraphs" %}

It needs a heading or a text.

| Setting | What it does | Default |
|---|---|---|
| **Heading** | Up to 120 characters | Empty |
| **Text** | Paragraphs, headings, lists, quotes and links. Colours, fonts, pictures and scripts are removed when you save | Empty |
| **Position** | **Centred** or **At the start of the line** | **Centred** |
| **Text width** | **Narrow** or **Full width**. Long lines are hard to read | **Narrow** |

## Talk to an expert

A dark band with a short text, a button and your phone number.

{% include figure.html src="s-section-cta" alt="A dark band with a heading, a button Request a Quote and a phone number" %}

It needs a heading.

| Setting | What it does | Default |
|---|---|---|
| **Heading**, **Accent words** | Up to 80 and 60 characters. The accent is in gold italics | Empty |
| **Text** | Up to 200 characters | Empty |
| **Button text** | Up to 40 characters. Empty: "Request a Quote", or "Contact Us" when the button leads to the contact page | Empty |
| **Button leads to** | **Automatic (quote request or contact page)** or **The address below** | Automatic |
| **Button address** | Only for **The address below**. Without it there is no button | Empty |
| **Phone text** | Before the number, such as "Call us", up to 40 characters | Empty |
| **Phone** | Empty: the number of the header, else the **Company phone number** of the store | Empty |

- "Automatic" opens the quote request only if nopCommerce's plugin for quotes is installed, the customer may ask for a quote, and there are products in the cart.
  Everyone else comes to the contact page. See [Selling to businesses](/b2b/).
- Leave **Button text** empty with "Automatic". The words then always fit the page that opens. The default home page has it empty.
- A number with letters is not shown.

## Image with text

A picture with a text beside it, for an introduction or a special service. The picture fills its half of the card and is cut to fit. On tablets and phones it stands above the text.

{% include figure.html src="s-section-image-text" alt="A picture on the left, a heading, a text and a button on the right" %}

It needs a heading or a text. Without a picture the text takes the full width.

| Setting | What it does | Default |
|---|---|---|
| **Picture** | Best 1200 × 900 pixels (4:3), with the subject in the middle. What does not fit is cut at the edges | Empty |
| **Alternative text of the picture** | What the picture shows, for people who cannot see it, up to 100 characters. Leave it empty if the picture only decorates | Empty |
| **Picture position** | **Before the text** or **After the text** | **Before the text** |
| **Line above the heading** | Two or three words, up to 30 characters | Empty |
| **Heading**, **Accent words** | Up to 120 and 60 characters | Empty |
| **Text** | Paragraphs, lists, links and small headings | Empty |
| **Button text**, **Button address** | The button is shown only with both. Up to 40 characters | Empty |

## Category tiles

Tiles with the pictures and names of your categories.

{% include figure.html src="s-section-categories" alt="Square tiles with pictures of categories and their names below" %}

It needs a category that the shopper may see. A category without a picture shows its first letter.

| Setting | What it does | Default |
|---|---|---|
| **Title** | Up to 80 characters. Empty: "Shop by Category" | Empty |
| **Categories** | Up to 24, in your order. Empty: the categories with **Show on home page** | Empty |
| **Tiles in a row** | 3 to 6 on wide screens; tablets show 3, phones 2 | 4 |
| **Link text** | Up to 40 characters. Empty: "View all" | Empty |
| **Link address** | Empty: no link | Empty |

The number of products stands below the name if **Show the number of products next to each category** is on in the catalogue settings.

## Video

A video that starts when a shopper clicks on it. The heading, the text and the video share one card. On wide screens the heading and the text stand
beside the video, on tablets and phones above it.

{% include figure.html src="s-section-video" alt="A preview picture with a round play button in the middle and a heading above" %}

It needs the address of a video.

| Setting | What it does | Default |
|---|---|---|
| **Heading** | Up to 120 characters. It also names the player for people who use a screen reader | Empty |
| **Text** | Up to 240 characters | Empty |
| **Video address** | A YouTube or Vimeo video, or an .mp4, .webm or .m4v file of your store or another site | Empty |
| **Preview picture** | Shown until the video starts. Without one there is a dark tile | Empty |
| **Shape** | **16:9 (wide)**, **4:3**, **1:1 (square)** or **9:16 (upright)** | **16:9 (wide)** |

Nothing is loaded from YouTube or Vimeo before the click. What this means for your privacy policy: [Privacy](/privacy/).
