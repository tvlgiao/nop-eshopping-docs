---
title: Update
permalink: /update/
lead: How to install a new version and keep your settings and your own words.
---

After an update, shoppers see your shop with your settings and your texts, as before. You replace two folders on the server; nopCommerce does the
rest when it starts. The shop is closed during this time.

> Do not upload the new ZIP file in the admin. nopCommerce refuses it with the message "A theme with 'EShopping' system name is already defined", and nothing is
> changed. The upload window says that a folder that exists will be overwritten. That is not so for a theme that is in use.
{: .warn}

* TOC
{:toc}

## What stays and what changes

| | What happens |
|---|---|
| Your settings | Stay. New settings start with their default value |
| Sections of the home page | Stay, also when you deleted some of the default ones |
| Texts of the theme that you changed yourself | Stay |
| Texts of the theme that you did not change | Get the wording of the new version, in every language |
| Warranty texts, promotion callouts, categories with the bulk order table | Stay |
| Uploaded pictures | Stay |
| Files that you or a developer changed in the two folders | Are lost. See [For developers](/developers/) |

The update compares each text letter by letter. If you put the original English text into another language on purpose, the update sees it as a text of the theme
and may translate it.

## Before you begin

You need access to the files on the server. If you do not have it, send this page to your hosting company.

1. Read the [release notes](/release-notes/) of the new version.
2. Make a backup of these three things. They belong together:
   - the folders `Themes/EShopping` and `Plugins/Misc.EShoppingCore`
   - the database
   - the file `App_Data/plugins.json`
3. If your shop is busy, try the update on a copy of it first.

nopCommerce can save the database under **System → Maintenance**, button **Backup now**. This works with Microsoft SQL Server only, and only when it runs on
the same server as the shop. With PostgreSQL and MySQL the button is not there. In all other cases ask your hosting company.

> Keep the backup outside the folders `Themes` and `Plugins`. nopCommerce reads every folder in there. When it finds a second copy, it does not start.
{: .warn}

## Install the new version

1. Unpack the new ZIP file on your computer.
2. Stop the shop on the server.
3. Delete the folders `Themes/EShopping` and `Plugins/Misc.EShoppingCore`.
4. Copy the two folders with the same names from the ZIP file to the same places.
5. Start the shop. The plugin updates its data now, so this start can take longer than usual.

Delete the old folders first; do not copy over them. Otherwise old files stay that the new version does not know.

Do not choose **Uninstall** for an update. It deletes your settings, texts and home page.

## Check the result

1. Open **Configuration → Local plugins** and look at **eShopping theme core**. **Version** must be the new number.
2. Open the shop in a private window: home page, a category, a product, the cart.
3. Look at **System → Log**. Lines such as "scheduled task failed" with "Connection refused" from the minutes of the update are
   harmless: nopCommerce tried to run its tasks while the shop was stopped. There should be no other new error.

## If the shop does not start

| Message on the server | What to do |
|---|---|
| "A plugin with 'Misc.EShoppingCore' system name is already defined" | There is a second copy of the plugin in the folder `Plugins`. Move it to another place |
| "A theme with 'EShopping' system name is already defined" | There is a second copy of the theme in the folder `Themes`. Move it to another place |
| Another message | Go back to the old version, as below, and [write to us](/support/) with the message |

## Go back to the old version

1. Stop the shop.
2. Delete the two new folders and put the old ones back.
3. Restore the database.
4. Put the old file `App_Data/plugins.json` back.
5. Start the shop.

Do not leave out step 4. In this file nopCommerce keeps the number of the installed version, and it must match
the folders and the database. The same is true when you restore only the database, at any time: put back the `plugins.json` of the same day too. Otherwise
nopCommerce does not update the data of the plugin.

Orders and customers that came after the backup are lost with step 3. So check the new version soon after the update.
