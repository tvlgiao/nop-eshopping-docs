---
title: Look and presets
permalink: /look-and-presets/
lead: How to choose a preset and make its fonts, colours and logo your own.
---

Every page of your shop has the same fonts and colours. They begin with a preset: a complete look for one kind of trade. You choose
one of four, then change what you like.

You find all of this under **Configuration → Local plugins → Configure**, in the row **eShopping theme core**, on the tab
**Look & presets**.

{% include figure.html src="a-look" alt="The tab Look and presets in the admin, with the fields for fonts and the first colours" caption="The tab **Look & presets**." %}

* TOC
{:toc}

## Preset

| Preset | Made for | Fonts |
|---|---|---|
| Industrial | Tools and shop supplies | Playfair Display for headings, Source Sans 3 for text |
| AutoParts | Car parts and fluids | Inter for both |
| Packaging | Boxes and shipping supplies | DM Sans for both |
| Electronics | Consumer electronics | Space Grotesk for headings, Inter for text |

A new shop starts with Industrial. See each preset at work in the [live demos](/live-demos/).

{% include figure.html src="s-home-industrial" alt="Home page in the Industrial preset: warm grey and rust, headings with serifs" caption="Industrial" %}
{% include figure.html src="s-home-autoparts" alt="Home page in the AutoParts preset: cool grey and amber" caption="AutoParts" %}
{% include figure.html src="s-home-packaging" alt="Home page in the Packaging preset: neutral grey and green" caption="Packaging" %}
{% include figure.html src="s-home-electronics" alt="Home page in the Electronics preset: neutral grey and blue" caption="Electronics" %}

### Apply a preset

1. Choose one under **Preset**.
2. Choose **Preview in showcase**. A new browser tab shows buttons, forms, cards and other parts in that preset. Only
   administrators can open this page, and it changes nothing in your shop.
3. Go back and choose **Apply preset**. The admin asks you to confirm.

> Applying a preset replaces values you may have changed yourself. There is no undo. Write down your own colours and texts first.
{: .warn}

| Replaced | Kept |
|---|---|
| Fonts and all colours on this tab | All logo settings |
| Amounts, icons and labels of the goal bar in the [cart](/cart-and-checkout/) | Whether the goal bar is on |
| Heading, text, button and link of the [promo card](/sidebar-and-footer/#promo-card) | Translations of the promo card |
| Phrases in the [search box](/search/#voice-and-placeholder) | Translations of the phrases |
| Texts of the shipping and warranty cards on the [product page](/product-page/) | Their icons and translations |
| The number of products in the quick search, set to 5 | Your menus, products and pages |

If a preset changes a goal bar label, the translations of that label are removed. Changes on the tab that you have not saved are lost.

After you change a font or a colour, the list shows the name with "(modified)", for example "Industrial (modified)".

### Sample copy

Tick **Use sample copy on the home page** before you apply a preset, and the home page gets the texts of that preset too. The question
that follows lists the sections that change. Their translations are deleted. You need the right to manage widgets for this; without
it, the box is not there.

> The sample copy holds example figures, such as years in business and customer satisfaction. Customers read them as claims about your
> shop. Replace them with figures you can prove, or remove them, before you open. [Home page sections](/home-sections/) shows where they are.
{: .warn}

## Fonts

| Setting | What it does | Default |
|---|---|---|
| **Heading font** | The font of headings | Playfair Display |
| **Body font** | The font of text, buttons and forms | Source Sans 3 |
| **Mono font** | The font of codes, such as the code in the coupon popup, where all letters have the same width | IBM Plex Mono |
| **Mono font weight** | How thick that font is: 400 or 500 for IBM Plex Mono, 400 only for JetBrains Mono | 400 |
| **Load Google Fonts** | Loads the fonts that do not come with the theme from Google | Off |

The defaults are those of the Industrial preset.

Fonts marked "(self-hosted)" come with the theme and load from your own shop: Playfair Display, Source Sans 3, Inter, DM Sans, Space
Grotesk and IBM Plex Mono. The other fonts in the lists come from Google. They show only when **Load Google Fonts** is on. While it is off,
shoppers see a standard font of their device instead.

> With **Load Google Fonts** on, the browser of each visitor asks Google for the fonts, so Google receives the visitor's IP address. In
> many countries you need the visitor's consent for this. With the self-hosted fonts, this question does not come up. See [Privacy](/privacy/).
{: .warn}

## Colours

A colour is written as `#rrggbb`, for example `#bf5b33`. You can also click the coloured square beside a field and pick one. The short
form `#rgb` works too. **Colours** stand in 12 groups:

| Group | What it colours |
|---|---|
| **Neutrals** | Greys from light (`n-50`) to dark (`n-950`): text, labels, lines and quiet backgrounds |
| **Accent** | Main buttons, icons, selected items and the frame around the active field |
| **Secondary** | Breadcrumb links, some badges and the promo card in the sidebar |
| **Background** | The page (`page-bg`), cards and fields (`surface`), and white text on dark or coloured parts (`white`) |
| **Top bar** | Background, text and links of the top bar |
| **Nav & search** | The row with logo and menu, the search box and its round button |
| **Footer** | Background, text, headings, links and lines of the footer |
| **Banner** | The [announcement bar](/header-and-menus/#announcement-bar) |
| **Badges** | Badges on products: `badge-sale` for sale prices, `badge-soldout` for sold-out products, `badge-staff` for the tag of a [product slider](/home-sections/#product-slider), unless the slider shows bestsellers or new products |
| **Rating** | Filled and empty stars |
| **Price** | `price-sale` colours every price, not only sale prices. `price-original` colours the old price that is crossed out |
| **Text, links & buttons** | Headings, links, less important text, normal buttons and promotion callouts |

To change the main colour of your shop, begin with the four fields under **Accent**, then set `link`, `link-hover`, `btn-border-hover` and
`search-btn` to match.

Messages for success, warning and error have fixed colours. You cannot change them here.

Light colours are on this tab. The colours for dark mode have a tab of their own: see [Dark mode](/dark-mode/#dark-colours).

## Contrast

Text is hard to read when its colour is too close to the background. eShopping compares your saved colours with the contrast that the
web standard WCAG asks for at level AA. For text this is a ratio of 4.5 to 1, for icons and lines 3 to 1.

When a colour fails, the shop shows a version of it that is a little darker or lighter. Your own value stays in the field. The table
**Contrast** lists each such colour:

| Column | What it shows |
|---|---|
| **Colour** | The name of the colour and where the shop uses it |
| **Stored** | The colour you saved |
| **Ratio (stored)** | The contrast of that colour |
| **Shown** | The colour that shoppers see |

An entry in this list is no fault: a preset can have some too. If you want to see exactly your own colour, choose one with more contrast. The
list changes after you choose **Save**.

> The check covers the colours on this tab. It cannot check pictures, or colours that you write into a text yourself.

## Logo

You upload the logo in nopCommerce itself: **Configuration → Settings → General settings**, field **Logo**. On this tab you set where it
stands and how large it is.

| Setting | What it does | Default |
|---|---|---|
| **Logo position** | **Left**: logo, menu, search, icons. **Center**: menu, logo, search and icons. **Right**: the logo stands at the end of the row | Left |
| **Logo height (px)** | Largest height, 24 to 120 | 50 |
| **Logo height on mobile (px)** | Largest height on phones, 24 to 80 | 36 |
| **Logo maximum width (px)** | Largest width, 40 to 400 | 200 |
| **Logo maximum width on mobile (px)** | Largest width on phones, 40 to 240 | 160 |

The logo keeps its shape and is never made larger than the file you upload. If it looks too small, look at the maximum width first: a wide
logo reaches it before it reaches the height. The position counts on screens wider than 1024 pixels. On smaller screens the logo follows the menu button, and on phones it stands in the middle.

The footer and dark mode have dark backgrounds and need a light logo. See [Footer](/sidebar-and-footer/#logo-column) and
[Dark mode](/dark-mode/#logo-for-dark-mode).

## Tips

- Choose **Save** at the end of the tab. Each tab has its own button and saves only its own fields.
- To go back to the colours of a preset, apply that preset again. Mind the list of what it replaces.
- With several stores, choose the store at the top of the page before you change anything. See [Several stores](/multi-store/).
