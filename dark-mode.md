---
title: Dark mode
permalink: /dark-mode/
lead: How to offer a dark look, choose who sees it first and which logo it shows.
---

In dark mode, shoppers see light text on dark backgrounds. A button with a moon in the header takes them there, and a sun takes them back.
Your products, texts and pages stay the same.

{% include figure.html src="s-home-dark" alt="The home page of the Industrial preset in dark mode" caption="The home page in dark mode." %}

You set it under **Configuration → Local plugins → Configure**, on the tab **Dark mode**. It is off after you install the theme.

{% include figure.html src="a-dark" alt="The tab Dark mode in the admin, with the switch, the default mode and the field for the logo" caption="The tab **Dark mode**." %}

## Do you want it?

Dark mode is a choice, not a must. Before you turn it on:

- You need a second logo, one that is light and has a transparent background.
- You need to look at your own content. Pictures with a white background stay white. Texts with colours of their own keep them.
- You have two looks to check when you change a colour or a page.

If you have no time for this now, leave it off. Every shopper then sees the light colours, also with a device set to dark.

## Settings

| Setting | What it does | Default |
|---|---|---|
| **Enable dark mode** | Adds the dark look to the shop | Off |
| **Default mode** | What shoppers see before they choose: **System**, **Dark** or **Light** | System |
| **Show the light/dark switch** | Shows the button in the header and a row in the mobile menu | On |
| **Logo for dark mode** | The logo in the header while the page is dark | None |

### Which mode does a shopper see?

1. If the switch is shown and the shopper has used it, the shop keeps that choice. It is stored in the browser, so it does not follow
   the shopper to another device.
2. Otherwise the **Default mode** counts. **System** follows the device: a phone set to dark shows the dark shop.

| You want | **Default mode** | **Show the light/dark switch** |
|---|---|---|
| Follow the device, and let shoppers change it | **System** | On |
| Light at first, dark for those who ask for it | **Light** | On |
| Always dark | **Dark** | Off |

With **Light** and no switch, nobody can see the dark look. On phones the button is not in the header: shoppers find the switch in the menu, under
"Preferences". When you turn the switch off, earlier choices of shoppers no longer count. Printed pages are always light.

## Logo for dark mode

A dark logo cannot be read on a dark header, so eShopping never shows your normal logo there. Upload a light version under
**Logo for dark mode**. Without one, the header shows the name of your store as text, and the tab shows a warning.

The sizes come from the [logo settings](/look-and-presets/#logo) and count for both logos. If you set no footer logo, the
[footer](/sidebar-and-footer/#logo-column) uses this logo as well, even while dark mode is off.

## Dark colours

Each preset has its own dark colours, so there is nothing you must set. To change one, edit it under **Dark colours**. The groups and
names are the same as for the [light colours](/look-and-presets/#colours):
**Neutrals**, **Accent**, **Secondary**, **Background**, **Top bar**, **Nav & search**, **Footer**, **Banner**, **Badges**, **Rating**, **Price** and
**Text, links & buttons**.

> In the dark set, the neutral greys run the other way: `n-50` is the darkest and `n-950` the lightest.

Only the colours you change are saved. When you apply another preset, it brings its own dark colours, and your changes stay on top of them. Look
at the shop after you change the preset: a colour you chose for the old one may not fit the new one.

The table **Contrast** below works as on the tab for the light colours: it lists each colour that is hard to read, and the colour that the
shop shows instead. See [Contrast](/look-and-presets/#contrast).

## Check your own texts

eShopping cannot change a colour that is written into a text. Black words in a blog post stay black and can be impossible to read on
a dark page.

> Look in dark mode at your blog posts, topics (pages), product descriptions and, if you use them, news and forum posts. Such colours often
> come from the colour button of the editor, or from text that was copied out of Word or an email.
{: .warn}

To repair a text, open it in the admin, select the words and remove the formatting in the editor. The text then takes the colours of the
theme, in light and in dark.

Look at your pictures too:

- Product photos stand on a white area in both modes, so they stay clear.
- A drawing or logo with dark lines and a transparent background can disappear on a dark page. Give it a white background.
- Banners with text in the picture do not change. Check that they do not dazzle.

## Tips

- Turn dark mode on, then walk through your shop once in dark: home page, a category, a product, the cart, the checkout and your own pages.
- With several stores, each store can have its own settings and its own logo here. See [Several stores](/multi-store/).
