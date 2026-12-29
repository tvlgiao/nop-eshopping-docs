---
title: Header and menus
permalink: /header-and-menus/
lead: How to fill the top bar, the menus and the announcement, and what phones show of them.
---

At the top of every page, shoppers see up to three parts, one below the other:

1. the announcement bar with a short message, if you turn it on
2. the top bar with welcome text, contact, sign-in, currency and language
3. the navigation row with logo, menu, search and the icons for wishlist and cart

The top bar and the navigation row stay in view while the shopper scrolls. On phones only the navigation row stays.

You set them under **Configuration → Local plugins → Configure**, on the tab **Header & nav**. The menus themselves belong to
nopCommerce, under **Content management → Menus**.

{% include figure.html src="a-header" alt="The tab Header and nav in the admin, with the fields of the top bar" caption="The tab **Header & nav**." %}

> This tab has two **Save** buttons: one for the top bar and navigation, one for the announcement bar. Each saves only its own part, and
> changes in the other part are lost. Save one part before you go on to the other.
{: .warn}

* TOC
{:toc}

## Top bar

| Setting | What it does | Default |
|---|---|---|
| **Welcome text** | The text at the start of the bar, 80 characters at most | Empty: "Welcome to" and the name of your store |
| **Show address** | Shows your address | On |
| **Address (overrides the store address)** | Another address than the one of the store, 120 characters at most | Empty: the address of the store |
| **Address link (map)** | A page that opens when the shopper clicks the address, such as a map. Begins with `https://` or `/` | Empty: the address is only text |
| **Show phone** | Shows your phone number. A tap starts the call | On |
| **Phone (overrides the store phone)** | Another number than the one of the store: digits, spaces and `+ ( ) - .` only, 40 characters at most | Empty: the number of the store |
| **Top bar menu** | A small menu with a few links, such as "About us" and "Contact" | None |
| **Show social links in the top bar** | Shows an icon for each of your social networks | On |
| **Sign-in popup in the top bar** | A click on "Sign in" opens a small form. When off, the sign-in page opens | On |

Address and phone come from **Configuration → Stores**, fields **Company address** and **Company phone number**. If both the store and this
tab are empty, nothing shows.

The social links come from **Configuration → Settings → General settings**, part **Social media**. Enter full addresses that begin with
`https://`. A network without an address has no icon. The [footer](/sidebar-and-footer/#logo-column) uses the same addresses.

The sign-in popup shows on screens wider than 640 pixels. Phones open the sign-in page. If you use a CAPTCHA at sign-in, the popup
has it too. Other ways to sign in, such as an outside account, are a link in the popup that leads to the sign-in page.

Currency and language appear by themselves as soon as your store has more than one of them.

## Navigation

| Setting | What it does | Default |
|---|---|---|
| **Navigation menu** | The menu in the navigation row and in the mobile menu | **First published Main menu** |

### Make a menu

1. Open **Content management → Menus** and choose **Add new**.
2. Enter a **Name** and choose "Main menu" as **Menu type**. Save the menu.
3. Under **Menu items**, choose **Add a new menu item** for each entry. **Menu item type** says where it leads: a category, a topic, your own link
   and more.
4. To place an entry under another one, choose that one as **Parent menu item**. A main menu has two levels.
5. Go back to the tab **Header & nav**, choose the menu under **Navigation menu** and save.

To have all your categories in the menu, tick **Display all categories** there. nopCommerce then adds your top-level categories with their
subcategories.

> Choose your menu under **Navigation menu** as soon as you have more than one main menu. With **First published Main menu**, a new menu with
> a lower **Display order** can take the place of the old one.

When the row has no room for all entries, the last ones move into an entry "More".

### Dropdown or mega menu

A mega menu is a wide panel with a card for each entry: the picture beside the title and the links. A dropdown is a narrow list.
You choose for each entry, in the field
**Template** of the menu item:

- "List" gives a dropdown.
- "Grid" gives a mega menu.
- "Simple" gives a link without a panel.

With "Grid", one or two entries without links of their own do not open a wide panel. Their cards open in a small dropdown under the menu entry.

{% include figure.html src="s-mega-menu" alt="An open mega menu under the navigation row, with pictures and links of subcategories" caption="A mega menu opens with the mouse or with the arrow beside the entry." %}

The field **Template** is there for a category, and for the lists of all categories, manufacturers or vendors. nopCommerce fills the panel by
itself, for example with the subcategories of the category. For a mega menu you can also set:

| Field of the menu item | What it does | Default |
|---|---|---|
| **Maximum number of elements** | How many entries the panel shows | 8 |
| **Number of elements per row** | The most columns of the panel, 6 at most. With fewer entries, the panel has as many columns as entries | 4 |
| **Number of subcategories per category item** | Links under each entry. When there are that many, a link "View all" follows | 3 |

The pictures are those of the categories, manufacturers or vendors. A mega menu looks best when every entry has one.

> If you put your own entries under a category, nopCommerce shows them as a dropdown, whatever the template says. Leave the entry without
> children to get a mega menu.

### Menu for the top bar

The **Top bar menu** is a second menu of the type "Main menu". Only its first level shows. Give it a higher **Display order** than your navigation
menu, and publish it: a menu that is not published cannot be chosen. The same menu cannot be used in both places.

## Announcement bar

A thin bar above the header, for news such as holiday times.

{% include figure.html src="s-announcement" alt="The announcement bar with one message and a link" %}

| Setting | What it does | Default |
|---|---|---|
| **Show the announcement bar** | Turns the bar on. It shows only while a message is due | Off |
| **Preview** | Your first saved message in the colours of the shop, light and, if you use it, dark | |
| **Messages for this store** | Shows only when you edit one store. Ticked: the store has its own messages. Not ticked: it shows those for all stores | Not ticked |
| **Show the bar on** | **Every page** or **Home page only** | **Every page** |
| **Rotate the messages** | Changes from one message to the next by itself | On |
| **Seconds per message** | 3 to 10 | 5 |
| **Shoppers can close the bar** | Adds a cross. A closed bar stays closed in that browser until the messages change | Off |

There is room for three messages: **Message 1**, **Message 2** and **Message 3**. Each has these fields:

| Field | What it does |
|---|---|
| **Display order** | The lowest number comes first |
| **Text** | The message, 200 characters at most |
| **Link text** | The words of the link after the text, 40 characters at most |
| **Link** | Where it leads: `/page` in your shop, or an address with `https://`. Without a link text, the whole message is the link |
| **Start** | When the message begins to show. Empty: now |
| **End** | When it stops. Empty: never |

The text is plain, with three signs you can use: `**bold**`, `*italic*` and `|` for a coloured line between two parts. For example:

```
**Free shipping** on orders over $500 | Same-day dispatch
```

> Promise only what your shop does. If you write "free shipping over $500", set the same amount in **Configuration → Settings → Shipping settings**.

Start and end are in the time zone of your store. You find it under **Configuration → Settings → Customer settings**, field
**Default store time zone**.

Shoppers can stop the rotation with a button. It also waits while the mouse is on the bar, and does not run on devices set to less
movement. To remove a message, empty all its fields.

The colours of the bar are in the group **Banner** on the tab [Look & presets](/look-and-presets/#colours).

## What phones and tablets show

On screens up to 1024 pixels wide, a button with three lines opens the menu from the side.

{% include figure.html src="m-menu" alt="The open mobile menu on a phone, with account links, categories and pages" caption="The mobile menu." %}

It holds, from top to bottom:

- links to sign in, to register and to the wishlist
- **Categories**: all your categories, at every level
- "Pages": the entries of your navigation menu that are not in the list of categories already
- "Preferences": currency, language and the switch for [dark mode](/dark-mode/)

When the screen gets narrower, parts of the top bar go: first the address, then the top bar menu, then welcome text and social links.
On phones the top bar has the phone number, sign-in and currency. The language is in the mobile menu, the social links are in the footer, and
the search box has a row of its own.

> Shoppers on a phone do not see the address and the top bar menu. Add important links to a [footer menu](/sidebar-and-footer/#link-columns)
> as well.

## Several languages

With more than one language, **Welcome text**, **Address (overrides the store address)** and the texts of the messages have a tab for each language.
Leave a language empty to show the standard text. For the welcome text and the address, you translate while the store at the top of the page is
set to **All stores**.
