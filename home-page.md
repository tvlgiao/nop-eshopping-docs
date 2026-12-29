---
title: Home page builder
permalink: /home-page/
lead: How to add, order, hide and translate the sections of your home page.
---

Shoppers see your home page as sections, one below the other: large pictures, products, reviews, texts and more. You choose the
sections, their order and their words. [Home page sections](/home-sections/) describes each of the 15 types.

{% include figure.html src="a-home-list" alt="The list of home page sections in the admin, with order, state and buttons for each section" caption="**Shown** and **Hidden** are your choice. A text below says when a shown section has nothing to show." %}

* TOC
{:toc}

## Where to find it

Open **Configuration → Home page**. The entry stands below **Widgets** in the menu.

Or go through the theme's settings: **Configuration → Local plugins**, **Configure** beside **eShopping theme core**, tab **Home page**,
button **Edit the home page sections**.

A colleague who edits only the home page needs access to the admin area and the permission **Admin area. Widgets. Manage**.

## The home page after the installation

The installation adds 14 sections with English texts: hero carousel, trust strip, three product sliders, products by category, why
choose us, customer reviews, guides, brands, blog posts, newsletter, a text about the store, and talk to an expert.

The shop shows fewer, because a section without content is left out. The hero carousel, for example, waits for its first picture.

> Before you open your store, read every text of these sections. They speak in your name, about shipping costs, order history and help
> with the choice. Change what is not true for your store.
{: .warn}

## Add a section

1. Choose **Add section**. A window asks **Which section do you want to add?**
2. Choose the place under **Place it after**. Without a choice the section becomes the last one.
3. Choose a type. The form of the new section opens.
4. Fill in the form and choose **Save**.
5. Back in the list, choose **Show**. A new section is hidden until you do this.

A home page can have up to 50 sections, and up to three of the type **Products by category**.

{% include figure.html src="a-home-edit" alt="The form of a trust strip: a list of items, each with icon, title and text" caption="The form of a section. A line below each field says what it does and how long a text may be." %}

Some sections hold items, such as the slides of the hero carousel: **Add item** adds one, the arrows move it, **Remove** takes it away.
Nothing changes in the shop before you save. If a field is wrong, nothing is saved, and the top of the form says why.

## Order, hide, copy and delete

| Button | What it does |
|---|---|
| **Order**, **Set** | Moves the section to the place of your number. Then the list is numbered 10, 20, 30 again |
| Arrows | Move the section by one place |
| **Edit** | Opens the form |
| **Show**, **Hide** | Puts the section on the page or takes it off. Its content stays |
| **Duplicate** | Makes a copy right below, with its translations. The copy is hidden |
| **Add below** | Adds a new section after this one |
| **Delete** | Deletes the section with its translations. This cannot be undone |

**View home page** opens the shop in a new tab.

## Why a section does not show

A section with the state **Shown** that has nothing to show has a line in the list that begins with "Not showing:". The check is made for
a visitor who is not signed in.

| The list says | What to do |
|---|---|
| "it is not filled in yet" | Enter the heading of **Talk to an expert**, or the address of the **Video** |
| "no slide has a picture" | Choose a picture for at least one slide |
| "it has no content yet" | Fill in texts or items |
| "it finds no products that a visitor may see" | Check the source of the section, and that its products are published and open to guests and to this store |
| The same, and "Only products directly in its categories count" | Turn on **Include products from subcategories** under **Configuration → Settings → Catalog settings**, or choose other categories |
| "it finds no categories that a visitor may see" | Choose published categories. For **Category tiles** without a choice: turn on **Show on home page** in a category |
| "too few approved reviews can be shown" | Approve reviews, or lower **Minimum number of reviews** |
| "the blog of the store is turned off" | Turn on **Blog enabled** under **Configuration → Settings → Blog settings** |
| "it finds no posts to show" | Write a post in the store's language, with the right tag if the section asks for one |
| "the newsletter box is turned off" | Turn off **Hide newsletter box** under **Configuration → Settings → Customer settings** |
| "the newsletter needs a captcha" | Turn on **Show the newsletter form** in the tab **Footer**. The section then has a button that leads there |
| "it finds no brands that a visitor may see" | Publish manufacturers, or raise **Number of brands** above 0 |
| "the address of the video is missing or not supported" | Enter an address of YouTube or Vimeo, or of a video file |
| "its content cannot be read" | Open the section, check its fields and save it |
| "its data could not be prepared" | Look into nopCommerce's log for the reason |

Buyers who come from a purchasing system (PunchOut) do not see blog posts, guides from the blog, the newsletter and **Talk to an
expert**. See [Selling to businesses](/b2b/).

## nopCommerce's own blocks and widgets

nopCommerce has home page blocks of its own: a text, categories, products and bestsellers. The tab **Home page** of the theme's settings
decides about them.

| Setting | What it does | Default |
|---|---|---|
| **Replace nopCommerce's home page blocks** | On: nopCommerce's own blocks are left out while at least one section is shown. Off: they stand below your sections | On |

- When no section has anything to show, nopCommerce's own blocks appear, whatever the setting says.
- Widgets of other plugins always stay. If nopCommerce's **Swiper widget** (a picture slider) is active, shoppers see it as well as your
  hero carousel, above or below all sections. Turn one of the two off: the widget under **Configuration → Widgets**, or the hero with
  **Hide**.

## Translate the sections

With more than one language, the form has a tab for each language. **Standard** holds the text for everyone; the other tabs hold the
translations.

- A field you leave empty in a language shows the text of **Standard**.
- Pictures, links and numbers are the same in all languages.
- An empty title of a product slider becomes a text of the theme, such as "New Arrivals", in the shopper's language. How to change such
  texts: [Languages](/languages/).
- **Accent words** are words of the heading in a second colour or in italics. Translate them too, or the translated heading has no accent.

## One list for all stores, or one for each

With several stores in one nopCommerce, **Multi-store configuration for** at the top says whose home page you edit.

- **All stores** is the shared list. Every store without a list of its own shows it.
- Choose a store, then **Customize for this store**: the store gets a copy of the list. From then on, changes of one list do not reach the
  other.
- **Use the shared list again** deletes the store's own list. This cannot be undone.

> If you delete every section of a store's own list, the store shows the shared list again. To show nopCommerce's own blocks there, hide the
> sections instead.

More: [Several stores](/multi-store/).

## Start again with the default sections

**Load default sections** writes the 14 sections of the installation again.

| Setting | What it does | Default |
|---|---|---|
| **Texts for** | The trade the texts speak about: Industrial, AutoParts, Electronics or Packaging | The preset in use |
| **Use sample copy** | Adds example figures to **Why choose us**, such as years in business and customer satisfaction | Off |

> **Delete and load** deletes every section of the list, with its texts and translations. The figures of the sample copy are invented, and
> customers see them at once: replace them with figures you can prove, or leave the box off.
{: .warn}

A store that shows the shared list gets a list of its own; the shared one stays as it is. The box **Use sample copy on the home page** in the
tab **Look & presets** is different: see [Look and presets](/look-and-presets/).

## Tips

- Put the hero carousel first. The main picture of the first two sections loads at once; later pictures load when the shopper comes near.
- Do not edit two stores in two browser tabs. nopCommerce remembers one store for you, not one for each tab.
- Pictures you remove from a section stay in nopCommerce. The builder never deletes a picture.
