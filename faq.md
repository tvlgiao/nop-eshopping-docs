---
title: Frequently asked questions
permalink: /faq/
lead: Short answers to common questions, with a link to the page that tells more.
---

Shoppers see something else than you expect, or you look for a switch? Find your question here.

* TOC
{:toc}

## Installation and updates

### Which versions of nopCommerce does eShopping need?

nopCommerce 5.00, such as 5.00.1 or 5.00.2. Other versions, such as 4.90, do not work. You find yours under **System → System information**, in the
line **nopCommerce version**.

### Why is eShopping not in the list of themes?

Restart nopCommerce and look again at **Default store theme**. If it is still missing, upload the ZIP file again and read the message: "0 plugins and
0 themes have been uploaded" means that your nopCommerce has another version. See [Getting started](/getting-started/#step-1-upload-the-zip-file).

### Why do I see words like `eshopping.sidebar.categories` in the shop?

The theme is chosen, but its plugin is not installed. Open **Configuration → Local plugins**, choose **Install** at **eShopping theme core** and restart.
See [Install the plugin](/getting-started/#step-2-install-the-plugin).

### Can I upload a new version in the admin?

No. nopCommerce refuses a theme that is already there, and nothing is changed. Replace two folders on the server, as on the page [Update](/update/).
Do not uninstall the old version first: that deletes your settings, texts and home page.

### How do I go back to my backup?

Put back three things of the same day: the two folders, the database and the file `App_Data/plugins.json`. If only some of them are old, a later update can
be left out. The steps are under [Go back to the old version](/update/#go-back-to-the-old-version). Orders that came after the backup are lost.

## Settings and texts

### I saved a setting. Why does the shop not change?

Look at three things:

- With several stores: which store was chosen at **Multi-store configuration for**? If a store has its own value, a change for **All stores** does not reach it.
  See [Several stores](/multi-store/#when-a-change-does-not-show).
- Each tab saves only its own fields. The tab **Header & nav** even has two **Save** buttons, and each one saves its own part.
- Open the shop in a private window, so that you see it as a new visitor.

### How do I change a word in the shop?

Open **Configuration → Languages**, choose **Edit** beside the language, and search for the word under **String resources**. An update keeps the words you
changed. The steps are under [Change words](/languages/#change-words). Texts of the home page, the cards and the popups stand in their own forms.

### Why is my text missing in another language?

You changed only the standard text. A text that has its own version in a language shows that version. Open the tab of the language in the same form and change
it there. With several stores, choose **All stores** first. See [Texts and languages](/multi-store/#texts-and-languages).

### I took another preset. Why does the home page still speak of tools?

A preset changes fonts, colours and some texts, but not the home page. Its texts are still those of **Industrial**. Before you write your own, open
**Configuration → Home page**, choose **Load default sections** and then your preset at **Texts for**. This deletes all sections in the list. See
[Match the home page to the preset](/getting-started/#match-the-home-page-to-the-preset).

### Why can I not save an emoji?

With MySQL, nopCommerce cannot save emoji in names and settings, and shows an error page. Leave the emoji out. Or ask your hosting company to make a backup and
then run this line, after which the settings of eShopping take emoji:

```sql
ALTER TABLE `Setting` MODIFY `Value` varchar(6000) CHARACTER SET utf8mb4 NOT NULL;
```

### Why are my own texts gone after I applied a preset?

A preset replaces some texts, such as the shipping and warranty cards, the promo card and the rewards of the goal bar. There is no undo. The whole list is
under [Apply a preset](/look-and-presets/#apply-a-preset).

## Home page and popups

### Why does a section of the home page not show?

A new section is hidden until you choose **Show**. If it is shown but has nothing to show, the list under **Configuration → Home page** gives the reason, for
example "no slide has a picture". See [Why a section does not show](/home-page/#why-a-section-does-not-show).

### Why does a popup or sales message not show?

Read the note in its group on the tab **Engagement**. If it says **Shown.**, the usual reasons are:

- You have seen the popup before. It stays away for some days. Try a private window.
- The cookie bar is still open. Choose OK there.
- You are on a page without popups, such as the cart, the checkout or the account.

More reasons: [Why does it not show?](/engagement/#why-does-it-not-show)

## Products and cart

### Why does nothing happen when I click on a product picture?

The full-screen view needs **Picture zoom** under **Configuration → Settings → Media settings**. It is off in a new nopCommerce. See
[Pictures](/product-page/#pictures).

### The goal bar says that a reward is reached. Why does the customer not get it?

The goal bar only shows rewards. nopCommerce must give them. For free shipping, turn on **Free shipping over 'X'** in **Shipping settings**. For a discount from a
certain amount, nopCommerce needs an extra plugin, and it cannot put a gift into the cart. See [Discounts and gifts](/cart-and-checkout/#discounts-and-gifts).

### Why does the cart drawer lead to the cart page and not to the checkout?

Most often the shopper must accept your terms of service on the cart page. In a new nopCommerce, **Terms of service (shopping cart page)** is on. When you turn
it off, a cart with a download still asks for the terms there. See [the other reasons](/cart-and-checkout/#why-the-button-says-go-to-cart-to-check-out).

### Where is the button "Request a quote"?

It needs nopCommerce's own plugin **"Request for quote" and "Quotes"**. The button also stays away from some products and customers. See
[When the button does not show](/b2b/#when-the-button-does-not-show).

## Stores, security and code

### Why does every store show all products?

A new nopCommerce ignores the field **Limited to stores**. Turn off **Ignore "limit per store" rules (sitewide)** under
**Configuration → Settings → Catalog settings**, part **Performance**. See [Several stores](/multi-store/#before-you-begin).

### Is an account locked after many wrong passwords?

Not in a new nopCommerce. Open **Configuration → Settings → Customer settings** in the advanced view, part **Password and security**. Enter a number at
**Maximum login failures**; 0 means never. **Lockout time (login failures)** is the time in minutes. This is a function of nopCommerce, with every theme.

### Can I change the files of the theme?

Yes, but an update replaces them, and your changes are lost. Many changes need no file: colours, words, or a few styles of your own. See
[For developers](/developers/#choose-the-smallest-change).

## Your question is not here?

See [Support](/support/) for where to write and what to send.
