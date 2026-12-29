---
title: Search
permalink: /search/
lead: What shoppers see while they type, and where the suggestions come from.
---

The search box stands in the header of every page. A click on it opens a panel with suggested words, if there are any. From the third character on, the panel
shows matching products with picture and price. The shopper does not leave the page.

{% include figure.html src="s-search" alt="The open search panel with suggested words and product cards for the word drill" caption="Products appear while the shopper types." %}

In the search box, shoppers can also:

- choose a category first, with the button at the start of the box
- speak instead of typing, with the microphone
- press Enter for the full page of search results

You set it under **Configuration → Local plugins → Configure**, on the tab **Search**. Some settings belong to nopCommerce: see
[Settings of nopCommerce](#settings-of-nopcommerce).

{% include figure.html src="a-search" alt="The tab Search in the admin, with category scope, keywords and voice search" caption="The tab **Search**." %}

## Category scope

| Setting | What it does | Default |
|---|---|---|
| **Category scope depth** | How many levels of categories the button lists, 1 to 4. With 0, the button is not there | 4 |

A shopper who chooses a category searches in that category and in all its subcategories. This button takes the place of nopCommerce's own list,
so the nopCommerce setting **Show categories for the search box** has no effect.

If you have few categories, or one short level, a depth of 1 or 2 is easier to read.

## Keyword suggestions

Suggested words help shoppers who do not know what to type. They show as small buttons in the panel, at most 10 at a time.

| Setting | What it does | Default |
|---|---|---|
| **Keyword suggestions source** | **Suggested keywords**: only your own words. **Popular searches**: what others searched for. **Both**: yours first | **Both** |
| **Suggested keywords** | Your own words, one on each line. Each has 2 to 40 characters, 50 lines at most | Empty |
| **Popular searches window (days)** | How far back popular searches are counted, 7 to 365 | 90 |
| **Minimum different customers** | How many different customers must search for a word before others see it, 2 to 50 | 3 |

### Your own words

Enter words that lead to products, such as a product group, a brand or a common part number. eShopping does not check your own words, so try
each of them once in the shop.

### Popular searches

A search counts when the shopper opens the page of search results, not while they type. eShopping then leaves out:

- words without any product in your shop
- words that look like an email address, or that hold a number of six digits or more
- words you already have in your own list, also with an "s" or "es" at the end

A new shop has no popular searches yet. Fill your own list first.

> Guests count as customers too, and a guest without a cookie counts as a new one on each visit. A higher number under **Minimum different customers**
> keeps the searches of single persons private, and makes it harder to push a word into the list on purpose. Look at your suggestions now and then. If
> you find words you do not want, raise the number or choose **Suggested keywords** as the source.

A change in the list of popular searches can take 10 minutes to show.

### Recent searches

Each shopper also sees their own last searches, and can remove them one by one. This is a function of nopCommerce: see **Show the term history** below.

## Voice and placeholder

| Setting | What it does | Default |
|---|---|---|
| **Voice search** | Shows a microphone in the search box | On |
| **Animated placeholder** | Types your phrases into the empty search box, one after another | On |
| **Placeholder phrases** | The phrases, one on each line: 6 lines at most, each up to 60 characters | From the preset |

**Voice search** uses the speech service of the shopper's browser. The microphone shows only in browsers that have one, and the browser asks
the shopper for permission. eShopping gets the text, not the recording. The browser may send the voice to its maker, so you may want to mention this in your privacy
policy. See [Privacy](/privacy/).

**Placeholder phrases** come from the [preset](/look-and-presets/#preset), for example "Search for power tools...". Change them to fit your
products. Shoppers who set their device to less movement see only the first phrase. When you turn **Animated placeholder** off, the box
shows the word "Search" instead of your phrases.

> Applying a preset replaces your phrases.
{: .warn}

## Settings of nopCommerce

Open **Configuration → Settings → Catalog settings**, part **Search**. The link **Open the catalog settings** on the tab leads there. Some of these
fields show only in the advanced view.

| Setting | What it does in eShopping | Default |
|---|---|---|
| **Search enabled** | When off, the search box is gone | On |
| **Search autocomplete enabled** | When off, there is no panel: no products and no suggested words while typing | On |
| **Number of 'autocomplete' products to display** | Products in the panel, 12 at most | 5, set by the preset |
| **Show a link to all search results in the autocomplete box** | Adds the link "View all … results" below the products when there are more | Off |
| **Show the term history** | Shows shoppers their own last searches | On |
| **Search term minimum length** | From how many characters the search begins | 3 |

Turn on **Show a link to all search results in the autocomplete box** if you have many products. Shoppers then see that there is more than the five in the panel.

## Several languages

With more than one language, **Suggested keywords** and **Placeholder phrases** have a tab for each language. You see these tabs
while the store at the top of the page is set to **All stores**. Leave a language empty to use the standard list. Popular searches are not separated by language.

## Phones

On phones the search box has a row of its own below the logo and stays in view. The list of categories opens from the bottom of the screen, and products show in
two columns.

## When something does not show

| You see | Look at |
|---|---|
| No panel at all | **Search autocomplete enabled** |
| No suggested words | Your list is empty, and no word has reached **Minimum different customers** |
| No microphone | The browser has no speech service, or **Voice search** is off |
| No category button | **Category scope depth** is 0, or no category is published |
| A product is missing | Is it published, and can this customer role see it? |
