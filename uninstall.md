---
title: Uninstall
permalink: /uninstall/
lead: How to remove eShopping, what is deleted with it and what stays.
not_labels:
  Bulk order (eShopping): name of a template that the plugin adds to nopCommerce
---

After this, shoppers see your shop with another theme. Your products, customers and orders stay. The settings, texts and home page of eShopping are deleted.

> You cannot undo this. Make a backup of files and database first.
{: .warn}

## Do you only want to try another theme?

Then do not uninstall. Choose the other theme under **Configuration → Settings → General settings**, at **Default store theme**. eShopping then shows
nothing in the shop, and all its settings stay. When you choose eShopping again, everything is as before.

## Step 1: Choose another theme

Do this first. Without the plugin, the theme shows the names of its texts instead of the texts.

1. Open **Configuration → Settings → General settings**.
2. At **Default store theme**, choose another theme, and choose **Save**.
3. Do you have several stores? Look at each one with **Multi-store configuration for**.

## Step 2: Uninstall the plugin

1. Open **Configuration → Local plugins**.
2. Choose **Uninstall** at **eShopping theme core**.
3. Choose **Restart application to apply changes**.

The data is deleted during the restart. Until then you can still choose **Discard changes**.

After the restart, look at the list again. If the plugin still has the button **Uninstall**, something went wrong. The reason is in
**System → Log**.

## Step 3: Delete the files

1. In the same list, choose **Delete** at **eShopping theme core** and confirm.
2. Choose **Restart application to apply changes**. This removes the folder `Plugins/Misc.EShoppingCore`.
3. The admin cannot delete a theme. Stop the shop, delete the folder `Themes/EShopping` on the server, and start the shop again.

## What is deleted

- All settings of the 12 tabs, for every store
- All sections of the home page, for every store, with their translations
- All texts of the theme in every language, also those you changed
- The warranty texts of your products
- The callouts of your discounts. The discounts themselves stay
- The message template for questions about a product, with your changes
- The template **Bulk order (eShopping)**. Categories and manufacturers that use it go back to a normal template

## What stays

- Products, categories, customers, orders, reviews, discounts and newsletter subscribers
- Pictures you uploaded in eShopping, for the home page, the footer or dark mode. No page shows them any more, but they stay in nopCommerce
- One setting of nopCommerce: **Number of 'autocomplete' products to display** in **Configuration → Settings → Catalog settings**. A preset sets it to 5, in each store where you applied one. In a new
  nopCommerce it is 10
- The folder `Themes/EShopping`, until you delete it

## Install it again

You can install eShopping again at any time, as in [Getting started](/getting-started/). It begins anew, with the preset **Industrial** and the default home page.
Your earlier settings come back only from a backup.
