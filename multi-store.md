---
title: Several stores
permalink: /multi-store/
lead: How to give each store its own look, home page and texts.
---

One nopCommerce can run several shops, each at its own address. With eShopping, each of them can look different: shoppers of one store see its
colours, home page and texts, and do not notice the others.

* TOC
{:toc}

## Before you begin

1. Create the stores under **Configuration → Stores**. Each needs its **Store URL** and its **HOST values**.
2. Open **Configuration → Settings → General settings**, choose the store at **Multi-store configuration for**, and set **Default store theme**.
3. To limit products, categories, topics, languages or currencies to one store, turn off **Ignore "limit per store" rules (sitewide)** under **Configuration → Settings → Catalog
   settings**, part **Performance**.

> A new nopCommerce has **Ignore "limit per store" rules (sitewide)** turned on. While it is on, the field **Limited to stores** of a product does nothing,
> and every store shows all products.
{: .warn}

A store with another theme does not change. eShopping works only in the stores that use it.

## How settings of one store work

With two or more stores, the settings page of eShopping has a list at the top, **Multi-store configuration for**.

{% include figure.html src="a-store-scope" alt="The settings of eShopping for one store, with the list of stores at the top and a box beside each field" caption="One store is chosen. A box stands beside each field." %}

- **All stores** holds the values for everyone.
- Choose a store, and a box appears beside each field. Tick it to give this store a value of its own. Without a tick, the store uses the value of **All stores**.
- **Check/uncheck all** ticks or clears all boxes of the page.

To go back to the shared value, clear the box and save. The value of the store is then deleted.

> nopCommerce remembers one chosen store for you, not one for each browser tab. Look at the list before you save, and do not edit two stores side by side.

## What each store can have

| Part | Where | For one store |
|---|---|---|
| Preset, fonts, colours, logo sizes | Tab **Look & presets** | Yes. All colours share one box |
| Logo | **Configuration → Settings → General settings**, field **Logo** | Yes |
| Dark mode and its logo | Tab **Dark mode** | Yes |
| Header, announcements, search, sidebar, footer | Tabs **Header & nav**, **Search**, **Sidebar**, **Footer** | Yes |
| Catalogue, product page, cart, popups | Tabs **Catalog & cards**, **Product page**, **Cart**, **Engagement** | Yes |
| Sections of the home page | **Configuration → Home page** | Yes, as a whole list |
| Promotion callout | Card on the page of a discount, field **Store** | One store or all |
| Warranty text of a product | Page of the product | No, the same in all stores |
| Words of the theme, such as button texts | **Configuration → Languages** | No, the same in all stores |

Address and phone number in the top bar come from the store itself, under **Configuration → Stores**.

## A preset for one store

1. Choose the store at **Multi-store configuration for**.
2. On the tab **Look & presets**, choose the preset and then **Apply preset**.

The fonts, colours and texts of the preset now belong to this store only. Other stores keep theirs. More on what a preset replaces:
[Look and presets](/look-and-presets/).

To return to the shared look, clear the boxes of the fonts, the mono font weight and the colours, and save. Texts that the preset brought to other tabs have
boxes of their own there.

## A home page for one store

All stores share one list of sections until you give a store its own:

1. Open **Configuration → Home page** and choose the store.
2. Choose **Customize for this store**. The store gets a copy of the shared list, with its translations.
3. Edit the copy, and its translations too. Changes of one list no longer reach the other.

**Use the shared list again** deletes the store's own list. This cannot be undone. All about sections: [Home page builder](/home-page/).

## Texts and languages

Texts can differ by store or by language. Both at once works only in some places:

| Text | In several languages | In several languages for one store |
|---|---|---|
| Sections of the home page | Yes | Yes, in the store's own list |
| Announcements | Yes | Yes, with **Messages for this store** ticked |
| Other texts on the tabs, such as titles of popups and the promo card | Yes, while **All stores** is chosen | No |

A text that a store has for itself shows in every language of that store. This is a limit of nopCommerce. If a store sells in several languages, leave such
fields unticked and translate the shared text.

## Discounts and orders

- A discount of nopCommerce is valid in all stores. A coupon code that you show in the popup of one store also works in the others.
- Recent sales, "Bought 2 hours ago" and popular searches count each store by itself.

## Check each store

- Open every store in a private window and look at the home page, a category, a product and the cart.
- Compare logo, colours, address and payment icons.
- Read the shipping and warranty texts. What is true for one store may be wrong for another.

## When a change does not show

| You see | Look at |
|---|---|
| A change for all stores does not reach one of them | The store has its own value. Choose it at the top and clear the box |
| All stores changed, not only one | **All stores** was chosen when you saved |
| No list of stores at the top | nopCommerce shows it only with two or more stores |
| A store shows products of another | **Ignore "limit per store" rules (sitewide)** is on, or the product has no store under **Limited to stores** |
| The old look in one store | **Default store theme** of that store |
