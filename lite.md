---
title: eShopping Lite
permalink: /lite/
lead: The free version of eShopping. How to install it, what is in it, and how to move to the full version later.
not_labels:
  eShopping Lite theme core: name of the plugin of eShopping Lite
---

Shoppers see a shop in one of the four looks of eShopping, with menu, search, filters and a home page of sections. eShopping Lite costs nothing. It
is a theme and a plugin of its own, so it can stand beside the full version in one nopCommerce.

* TOC
{:toc}

## Install

You need nopCommerce 5.00, an administrator account and a backup. The steps are those of [Getting started](/getting-started/), with other names:

1. Open **Configuration → Local plugins** and choose **Upload plugin or theme**. Choose the ZIP file of eShopping Lite, and do not unpack it.
2. In the same list, choose **Install** at **eShopping Lite theme core**, then **Restart application to apply changes**.
3. Open **Configuration → Settings → General settings**. At **Default store theme**, choose eShopping Lite, then **Save**.
4. Open **Configuration → Local plugins** and choose **Configure** at **eShopping Lite theme core**. On the first tab, **Look & presets**, you choose one of
   the four presets.

A new home page has seven sections with sample texts in English. The large banner is hidden until a slide has a picture. Read the list
[Before you open](/getting-started/#before-you-open), because customers can read some of the sample texts as promises. The parts about warranty cards, the
goal bar and popups do not concern eShopping Lite.

To update, replace the folders `Themes/EShoppingLite` and `Plugins/Misc.EShoppingLite` as on the page [Update](/update/). nopCommerce refuses the upload of a theme
that is already there.

## What is in it

| Part | In eShopping Lite | Guide |
|---|---|---|
| Looks | Four presets, all light. Colours, fonts and the logo can be changed | [Look and presets](/look-and-presets/) |
| Header | Top bar, announcement bar, menu with dropdowns and mega menus, menu for phones | [Header and menus](/header-and-menus/) |
| Search | In one category; nopCommerce's own suggestions while the shopper types | [Search](/search/#category-scope) |
| Sidebar and footer | The same as in the full version | [Sidebar and footer](/sidebar-and-footer/) |
| Lists of products | Filters by price, brand and specification, with the filters in use above the products | [Catalogue pages](/catalogue/) |
| Product page | Pictures, tabs, shipping cards, share menu, and nopCommerce's own table of prices by quantity | [Product page](/product-page/) |
| Hidden prices | As in the full version, by the roles in nopCommerce | [Hidden prices](/b2b/#hidden-prices) |
| Home page | Five kinds of section: **Hero carousel**, **Trust strip**, **Category tiles**, **Product slider** and **Newsletter** | [Home page sections](/home-sections/) |

The settings stand in nine tabs. The guides describe the full version, so they also name tabs and fields that you do not see in eShopping Lite.

## What only the full version has

- Dark mode
- Bulk order, and a price table that marks the shopper's own price
- The cart that opens at the side of the page, with the goal bar
- Quick view, and the panel to compare products
- The large search panel with products, search by voice, and filters by rating and by stock
- Ten more kinds of home page section
- Popups, promotion callouts and messages about recent sales
- Warranty texts, product questions, products that are bought together, and lines about stock and sales
- The look of quotes and PunchOut
- The 14 translations. eShopping Lite has English texts, and you can write your own words as under [Change words](/languages/#change-words). There the names of
  the words begin with `EShoppingLite.`

## Move to the full version

The full version copies what you set in eShopping Lite. It does this once, while you install it, and it reads the data of eShopping Lite for that. So the order counts:
install the full version, choose its theme, and only then uninstall eShopping Lite.

> Do not uninstall eShopping Lite first. That deletes your settings, your home page and the texts you changed, and nothing is left to copy.
{: .warn}

### Step 1: Install the full version beside it

1. Make a backup of files and database.
2. Upload the ZIP file of eShopping, choose **Install** at **eShopping theme core** and restart, as in [Getting started](/getting-started/#step-1-upload-the-zip-file).
   The shop still shows eShopping Lite.

Do not choose a preset now. It would replace the colours and some of the texts that were just copied.

### Step 2: Choose the theme

1. Open **Configuration → Settings → General settings**.
2. At **Default store theme**, choose eShopping, then **Save**. If a store has a theme of its own, first choose that store at **Multi-store
   configuration for** and tick the box beside **Default store theme**.
3. Look at the shop in a private window: home page, a category, a product, the cart.

Did you change something in eShopping Lite after step 1? Open **Configuration → Local plugins**, choose **Configure** at **eShopping theme core**, and then
**Copy the settings of Lite** in the card **eShopping Lite is installed too**. This replaces what you have set in the full version for the same options, and the home page
sections of all stores.

If something is not right, choose eShopping Lite again at **Default store theme**. It is still complete.

### Step 3: Uninstall eShopping Lite

1. When all is as you want it, open **Configuration → Local plugins**.
2. Choose **Uninstall** at **eShopping Lite theme core**, then **Restart application to apply changes**.
3. Choose **Delete** at the same plugin and restart again.
4. Stop the shop, delete the folder `Themes/EShoppingLite` on the server, and start the shop.

### What comes along

| | What happens |
|---|---|
| Settings of all stores: colours, fonts, header, sidebar, footer, lists, product page | Copied, with their translations |
| Sections of the home page | Copied for each store, with their order, texts and pictures |
| Texts of the theme that you changed | Copied |
| Products, customers, orders, menus, uploaded pictures | Belong to nopCommerce and stay as they are |
| Files that you or a developer changed | Not copied |

In a shop with other languages, the full version brings its own translations, so texts that were English until now change to the language of the shopper.

What eShopping Lite does not have starts with the default values of the full version. Look at these before you go on. The newsletter popup, the messages about recent
sales, and the lines about stock and sales are on. So are products bought together, the tab with product questions, the filters by rating and by stock, search by voice,
and the link to ask for a quote if you use the plugin for quotes. See [Before you open](/getting-started/#before-you-open).

If the copy fails, nothing is changed, and the full version starts with its normal values. The reason is in **System → Log**.

## Licence and help

eShopping Lite is free, for any number of websites, your own and those of your clients. You may change it for those websites. You may not sell it, share it or publish it, changed or
not. It comes without warranty and liability. The full text is `LICENSE.txt` in the folder of the theme.

eShopping Lite comes without personal support. These pages are open to everybody.
