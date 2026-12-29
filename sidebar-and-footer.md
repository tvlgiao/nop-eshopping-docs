---
title: Sidebar and footer
permalink: /sidebar-and-footer/
lead: How to set the category tree, the promo card and everything at the foot of the page.
---

On wide screens, shoppers see a column with all your categories beside the page. At the end of every page stands the dark footer with your logo, links and
payment icons.

Both have a tab of their own under **Configuration → Local plugins → Configure**: **Sidebar** and **Footer**.

* TOC
{:toc}

## Sidebar

{% include figure.html src="a-sidebar" alt="The tab Sidebar in the admin, with the settings of the category tree and the promo card" caption="The tab **Sidebar**." %}

The column holds the category tree, and on category pages the filters below it. A click on the arrow beside a category opens its subcategories. The promo
card is at the end of the column.

Where the filter by brand shows, the block of brands of nopCommerce is left out of the column, because the filter offers the same brands.

| Setting | What it does | Default |
|---|---|---|
| **Show the sidebar on** | **Every page**, or **Catalog and product pages** only: categories, brands, search, tags and products | **Every page** |
| **Open the current category branch** | On a category or product page, the tree is open down to the current category. When off, it starts closed | On |
| **Collapse categories when filters are active** | When a shopper filters the products, the tree folds and the filters move up. If the shopper opens it again, it stays open | On |

Some pages never have a sidebar: the checkout and the account pages.

The tree shows every published category at every level, in the order of nopCommerce (field **Display order** of the category). To show how many
products a category has, turn on **Show the number of products next to each category** under **Configuration → Settings → Catalog settings**.

With **Catalog and product pages**, your home page, blog and topics use the full width.

### Phones and tablets

Up to 1024 pixels wide there is no column. The categories are in the [mobile menu](/header-and-menus/#what-phones-and-tablets-show). On category pages the
filters open with a button. The promo card stands below the content, but not on category, brand and search pages.

## Promo card

A small card with a heading, a short text and a button, for one offer or one piece of news.

| Setting | What it does | Default |
|---|---|---|
| **Show the promo card** | Turns the card on. It also needs a heading | On |
| **Promo heading** | 60 characters at most. Empty: no card | From the preset: "Free Shipping {free_shipping_over}+" |
| **Promo text** | One or two short sentences, 160 characters at most | From the preset |
| **Button text** | 30 characters at most. Empty: no button | From the preset |
| **Button link** | `/page` in your shop, or an address with `https://`. Empty: no button | From the preset: your shipping page |

### Free shipping in the text

Write `{free_shipping_over}` in the heading or the text, and the shop puts in the amount from **Configuration → Settings → Shipping settings**, in the currency of
the shopper. For this, tick **Free shipping over 'X'** there and enter **Value of 'X'**.

> The card is hidden as long as free shipping over an amount is off and the card names it. So a new shop has no promo card, although it is turned on. This keeps the
> card from promising something you do not offer.

The rest of the card is up to you. The presets write "Free ground shipping on qualifying orders" or similar. Change it if it is not true for your shop.

> Applying a [preset](/look-and-presets/#apply-a-preset) replaces heading, text, button and link. Translations stay, so check them too.
{: .warn}

## Footer

{% include figure.html src="s-footer" alt="The footer of the shop with logo, link columns, categories, brands and payment icons" %}
{% include figure.html src="a-footer" alt="The tab Footer in the admin, with logo column, link columns and bottom bar" caption="The tab **Footer**." %}

### Logo column

| Setting | What it does | Default |
|---|---|---|
| **Footer description** | A short text under the logo, 300 characters at most. Line breaks stay | Empty |
| **Footer logo** | A light logo for the dark background | None |
| **Show social links** | An icon for each of your social networks | On |
| **Show the newsletter form** | The form to subscribe to your newsletter | Off |

The footer is dark in every preset, so eShopping never puts your normal logo there. It takes the **Footer logo**. Without one, it takes the
[logo for dark mode](/dark-mode/#logo-for-dark-mode), and without that, the name of your store as text.

You enter the addresses of your social networks under **Configuration → Settings → General settings**, part **Social media**.

If the newsletter form does not show, look at **Hide newsletter box** under **Configuration → Settings → Customer settings**. It must be off. If your home page has a
newsletter section already, one form is enough.

### Link columns

| Setting | What it does | Default |
|---|---|---|
| **Show the Categories column** | A column with your top-level categories | On |
| **Categories shown** | How many, 1 to 20 | 8 |
| **Show the Brands column** | A column with your manufacturers | On |
| **Brands shown** | How many, 1 to 30 | 10 |

The Brands column always ends with the link "View All". The Categories column has it when there are more categories than it shows. That link leads to the sitemap
page, so it needs **Sitemap enabled** under **Configuration → Settings → General settings**.

The other columns are menus of nopCommerce. Each published menu of the type "Footer menu" is one column, and the name of the menu is its heading. nopCommerce brings three:
Information, Customer service and My account. To change them, open **Content management → Menus**. Only the first level of a footer menu shows, and a menu without entries has no column.

> Here is the place for links that shoppers look for: shipping and returns, privacy, terms, contact. On phones it is the easiest place to find them.

### Bottom bar

| Setting | What it does | Default |
|---|---|---|
| **Show copyright** | The line with the year and the name of your store | On |
| **Payment icons** | Pictures of the ways to pay: Visa, Mastercard, American Express, Discover, PayPal, Google Pay and Klarna | None |
| **Show theme credit** | The words "Designed by PapaThemes.com" with a link | On |

**Payment icons** are only pictures. They turn no payment method on. Choose those that your checkout really offers. As long as you choose none, the footer shows none.

**Show theme credit** is yours to decide. Turn it off and the words are gone.

"Powered by nopCommerce" does not belong to eShopping. nopCommerce has its own rules for removing it.

The line "Copyright © …" is a text of nopCommerce. To change it, search for `Content.CopyrightNotice` in the texts of your language. See [Languages](/languages/).

## Several languages

With more than one language, **Promo heading**, **Promo text**, **Button text** and **Footer description** have a tab for each language. Translate while the
store at the top of the page is set to **All stores**. Leave a language empty to show the standard text.
