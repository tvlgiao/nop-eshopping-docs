---
title: For developers
permalink: /developers/
lead: How to change a view and still update, and which places the theme offers to other plugins.
---

Your client's shoppers see one shop, and you can change every part of it. But an update replaces the two folders of eShopping, and with them every file you edited
there. This page goes from the changes that survive an update to those that need work after it.

* TOC
{:toc}

## What is in the package

| Folder | What it is |
|---|---|
| `Themes/EShopping` | The theme: views, styles, scripts, fonts. It has no C# |
| `Plugins/Misc.EShoppingCore` | The plugin **eShopping theme core**: settings, home page sections, data, addresses for the scripts |

The theme needs the plugin. The plugin does nothing in a store with another theme.

## Choose the smallest change

| You want to | Use | Survives an update |
|---|---|---|
| Change colours, fonts, sections | The settings of eShopping | Yes |
| Change a word | **Configuration → Languages**, see [Change words](/languages/#change-words) | Yes |
| Add a few styles or a script | **Header custom HTML**, **Footer custom HTML** | Yes |
| Add content in a certain place | A plugin of your own in a widget zone | Yes |
| Change the markup of a page | A view of the theme | No, see [Change a view](#change-a-view) |

## Add styles and scripts

Open **Configuration → Settings → General settings**, part **Custom HTML**, in the advanced view. **Header custom HTML** goes to the end of the head,
**Footer custom HTML** to the end of the body.

```html
<style>
  .eshopping-footer { border-top: 4px solid var(--es-accent); }
</style>
```

- All styles of the theme are in cascade layers. Styles outside a layer win over them, so you need no `!important`.
- Use the variables that begin with `--es-`, such as `--es-accent`, `--es-surface` and `--es-text`. They hold the colours and fonts of the store and change
  with the preset and with dark mode. The full list is in `Content/css/eshopping-tokens-static.css`.
- Write `margin-inline-start` instead of `margin-left`, and so on. Then the change also fits [right-to-left](/languages/#right-to-left) languages.
- Class names of ours begin with `eshopping-`. They can change with a new version, so look at your styles after an update.

Do not edit the style files of the theme: an update replaces them.

## Widget zones

nopCommerce plugins write into widget zones. A view of eShopping keeps the zones of the nopCommerce view it replaces, so plugins that use them find their
place. These zones are extra:

| Zone | Place |
|---|---|
| `eshopping_head_start` | First in the head, before the styles |
| `eshopping_announcement` | Above the header |
| `eshopping_topbar_start`, `eshopping_topbar_contact`, `eshopping_topbar_social` | Top bar: start, contact, social links |
| `eshopping_nav_actions_before`, `eshopping_theme_toggle` | Header, before the buttons and at the light/dark button |
| `eshopping_logo_dark` | Inside the link of the logo |
| `eshopping_mobile_menu_theme_toggle` | Menu on phones, at the light/dark switch |
| `eshopping_quick_search` | After the header, at the panel of the search |
| `eshopping_sidebar_top`, `eshopping_sidebar_promo`, `eshopping_sidebar_bottom` | Sidebar: above the categories, promo card, end |
| `eshopping_catalog_filters_after` | Below the filters; the filters by rating and by stock stand here |
| `eshopping_card_callout` | Product card, below the price |
| `eshopping_cart_summary_top`, `eshopping_cart_after_summary` | Cart: first in the summary, and after the cart |
| `eshopping_footer_brand`, `eshopping_footer_social`, `eshopping_footer_payment_icons` | Footer: description, social links, payment icons |
| `eshopping_content_image` | Card in the list of news, at the picture |
| `eshopping_home_after_…` | After a section of the home page. The end is the type, for example `eshopping_home_after_hero` or `eshopping_home_after_category_products` |

- Zones on cards, filters, cart and footer pass the model of the view as additional data. The zone after a home page section passes the number of the section.
- Some of these zones hold a part of eShopping already, for example the promo card. Your widget stands beside it.
- Register your widget as nopCommerce describes it for widget plugins. Nothing special is needed for eShopping.

## Change a view

nopCommerce looks for a view in the theme first, and then in its own folder. So you change the file of the theme, or add one that the theme does not have:

| Page | Copy from | To |
|---|---|---|
| A view the theme has | – | `Themes/EShopping/Views/…`, edit it there |
| Another view of nopCommerce | `Presentation/Nop.Web/Views/…` of your version | `Themes/EShopping/Views/…`, same path |

1. Put the original of eShopping into version control before you change it. You need it at the next update.
2. Edit the view. Keep the widget zones, the attributes that begin with `data-eshopping-`, and the ids. The scripts and other plugins look for them.
3. Restart the shop.
4. Test the page on a phone and a computer, in dark mode, and with a right-to-left language if the shop has one.

> Views in the folder `Plugins/Misc.EShoppingCore` cannot be replaced from the theme. Edit them only if there is no other way.

### Update with changed views

An update deletes your changes, because it replaces both folders. So that you do not lose them:

1. Keep three versions in git: the original of the old version, your changes on top of it, and the original of the new version.
2. Merge the new version into yours, and read the files with conflicts.
3. Try the result on a copy of the shop, then install it as on the page [Update](/update/).

Keep a list of the files you changed, with the reason. The fewer they are, the shorter this work is.

## Scripts

The scripts of the theme are ES modules. They set these objects on `window`:

| Call | What it does |
|---|---|
| `eshoppingOverlay.open(name, { lockScroll })` | Says that a layer of yours is open. Popups and sales messages wait. `lockScroll` is `true` if you leave it out |
| `eshoppingOverlay.close(name)` | Says that it is closed |
| `EShopping.popups.open(id)` | Opens a popup, for example from a link: `newsletter`, `promo` or `exit`. It must be on for this page. Gives a promise of `true` or `false` |
| `EShopping.popups.isOpen()` | Whether a popup is open |

`EShopping.popups` is there only on pages where a popup or the sales message can show.

These events come on `document`:

| Event | When |
|---|---|
| `eshopping:overlay-change` | A layer opened or closed. `detail.open` holds the names |
| `eshopping:popup-closed` | A popup closed. `detail.id` says which |
| `eshopping:cookie-consent` | The shopper chose OK in nopCommerce's cookie bar |
| `eshopping:cart:added` | Something was put into the cart |

Use `type="module"` for your own script, in **Footer custom HTML**. It then runs after ours.

## Consent tools

The cookie bar of nopCommerce holds our popups and sales messages back by itself. A consent tool of another maker can do the same:

```html
<script type="module">
  // the banner of your tool is open
  window.eshoppingOverlay?.open('consent', { lockScroll: false });

  // call this when the shopper has decided
  function decided() {
    window.eshoppingOverlay?.close('consent');
  }
</script>
```

Connect `decided` to the event of your tool. Call `open` at once, not after a wait, and only when the banner really shows.

What this does, and what it does not do:

- While `consent` is open, no popup and no sales message shows, and none of them writes its note into the browser. Two seconds after `close`, they may show.
- The theme still reads whether a popup was shown before.
- The cart button at the bottom of phones hides in that time, as with any open layer.
- It does not stop the other notes and the cookies of the theme, nor Google Fonts, nor scripts of other plugins. See [Privacy](/privacy/) for the whole list.
- There is no call for "never show popups to this shopper". If you keep `consent` open on every page, none appear, but the cart button at the bottom of
  phones stays hidden too. To be sure, turn the popups off in the tab **Engagement**.

A modal `<dialog>` that is open holds popups back without any call.

## Before you hand over

- Are bundling and disk cache on again? See [Speed](/performance/#app-settings).
- Is the list of changed files in the hands of your client?
- Does the home page work for a new visitor, in a private window?
