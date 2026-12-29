---
title: Getting started
permalink: /getting-started/
lead: What you need, how to install the theme and its plugin, and what to change before you open.
---

At the end of this page, shoppers see your shop in the new look, with your own logo and texts. The work has two parts: install the theme, then
replace the sample texts.

* TOC
{:toc}

## What you need

- nopCommerce 5.00. You find your version under **System → System information**, in the line **nopCommerce version**. It must begin with 5.00.
- The ZIP file of eShopping. Do not unpack it.
- An administrator account that may manage plugins and settings.
- A backup of your shop: its files and its database.

If your shop is already open to customers, try everything on a copy of it first.

## Step 1: Upload the ZIP file

1. Open **Configuration → Local plugins**.
2. Choose **Upload plugin or theme** at the top.
3. At **Zip file**, choose the ZIP file of eShopping.
4. Choose **Upload plugin or theme** in the window.

{% include figure.html src="a-plugins-upload" alt="The window for the upload on the page Local plugins, with the field for the ZIP file" %}

nopCommerce now restarts by itself and comes back to the list. The message says "1 plugins and 1 themes have been uploaded".

| Message | What it means |
|---|---|
| "0 plugins and 0 themes have been uploaded" | Your nopCommerce has another version than 5.00. Nothing was installed |
| "A theme with 'EShopping' system name is already defined" | The theme is already there. To install a new version, see [Update](/update/) |
| "Only zip archives are supported" | The file is not a ZIP file. Choose the file as you received it |

## Step 2: Install the plugin

Do this before you choose the theme. The theme needs the plugin for its texts and settings.

1. In the same list, find **eShopping theme core**. You can search for it at **Plugin name**.
2. Choose **Install**.
3. Choose **Restart application to apply changes** at the top.

After the restart, the plugin has the buttons **Configure** and **Uninstall**. If the shop does not come back after a few minutes, start it on
the server or ask your hosting company.

## Step 3: Choose the theme

1. Open **Configuration → Settings → General settings**.
2. At **Default store theme**, choose eShopping.
3. Choose **Save**.

{% include figure.html src="a-theme-select" alt="The setting Default store theme with the themes as pictures, eShopping is chosen" %}

Do you have several stores? Then choose the store at **Multi-store configuration for** first, and tick the box beside **Default store theme**.
Stores with another theme do not change.

> When **Allow customers to select a theme** is on, a customer who chose another theme before still sees that one.

## Step 4: Choose a preset

A new installation has the preset **Industrial**. To take another one:

1. Open **Configuration → Local plugins** and choose **Configure** at **eShopping theme core**.
2. Stay on the first tab, **Look & presets**.
3. At **Preset**, choose one of the four. **Preview in showcase** opens a sample page with it, which only administrators can see.
4. Choose **Apply preset**.

{% include figure.html src="a-configure" alt="The settings page of eShopping with its row of tabs, the tab Look and presets is open" %}

> Choose the preset before you write your own texts. A preset replaces the fonts, the colours and some texts, such as the shipping and warranty cards
> and the promo card.
{: .warn}

### Match the home page to the preset

The preset does not change the home page: its texts still speak of tools and welding, as in **Industrial**. To get the texts of your preset:

1. Open **Configuration → Home page**.
2. Choose **Load default sections**.
3. At **Texts for**, choose your preset.
4. Leave **Use sample copy** off. It adds invented figures.
5. Choose **Delete and load**.

This deletes every section in the list, so do it before you change the home page.

## Step 5: Add your own details

- Logo: **Configuration → Settings → General settings**, field **Logo**. Its size and place are on the tab **Look & presets**.
- Address and phone: **Configuration → Stores**, fields **Company address** and **Company phone number**. The top bar shows them.
- Menu: see [Header and menus](/header-and-menus/).
- Banners: the large banner of the home page shows only when a slide has a picture. Until then it is hidden. See
  [Home page sections](/home-sections/).

## Before you open

The theme starts with sample texts. Customers can read some of them as promises, and you have to keep what your shop promises. Go through this list,
and change or empty what is not true for you. All tabs are under **Configuration → Local plugins → Configure**.

| Where | What stands there | What to do |
|---|---|---|
| **Configuration → Home page** | Texts about the goods of the preset, in English. Some offer help with the choice of a product | Read every section. Write your own texts or hide the section |
| **Product page**, group **Buy box** | Three promises on every product page, one row for each card: free shipping, shipping costs at checkout, questions about a product | Check each title and text. An empty title hides the card |
| **Product page**, group **Warranty cards** | What a warranty covers, what it does not cover, how to claim | Replace them with your own terms. They show only on products with a **Warranty text** |
| **Sidebar**, group **Promo card** | "Free Shipping" with an amount, and a button | Check text and **Button link**, or turn off **Show the promo card** |
| **Footer**, field **Payment icons** | Nothing: a new shop shows no payment icons | Choose those that you accept |
| **Search**, field **Placeholder phrases** | Examples such as "Search for power tools..." | Name goods that you sell |
| **Cart**, group **Goal bar** | Rewards such as "10% Off" and "Free Gift". The bar is off | Before you turn it on, make sure that customers get each reward. nopCommerce alone cannot give a discount from a certain amount. See [Discounts and gifts](/cart-and-checkout/#discounts-and-gifts) |
| **Engagement** | The newsletter popup and the messages about recent sales are on | Decide if you want them, and name them in your privacy policy. See [Privacy](/privacy/) |

Three things to know about this list:

- Free shipping. The first card of the **Buy box** and the promo card take their amount from **Free shipping over 'X'** in
  **Configuration → Settings → Shipping settings**. While that is off, both are hidden. When you turn it on, both appear.
- Warranty. The sample cards say, for example, that manufacturing defects are covered. That may be more, or less, than you owe your customers. If you are
  not sure, ask a lawyer.
- Figures. If you used the sample copy, the section **Why choose us** shows invented figures: 15 years, 8M orders, 99% satisfaction. Replace them with
  figures you can prove, or delete them.

## Last look

- Open the shop in a private window of your browser, so that you see it as a new visitor.
- Look at the home page, a category, a product, the cart and the checkout, also on a phone.
- Place a test order.
- Do you sell in several languages? Look at each one. See [Languages, right to left](/languages/).

## If something is not right

| What you see | What to do |
|---|---|
| eShopping is not in the list at **Default store theme** | Restart nopCommerce. If it is still missing, do step 1 again and read the message |
| Words like `eshopping.sidebar.categories` in the shop | The plugin is not installed. Do step 2 |
| The old look is still there | Check the theme for this store, see step 3 |
| A section of the home page does not show | The list in **Configuration → Home page** gives the reason. See [Home page builder](/home-page/) |
