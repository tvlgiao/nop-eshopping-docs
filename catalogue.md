---
title: Catalogue pages
permalink: /catalogue/
lead: How product cards, filters, quick view, compare and the brands page work, and how to set them.
---

Shoppers see your products as cards in a grid, with filters beside them and a bar for sorting above them. The same cards stand on category,
manufacturer, vendor, tag, new product and search pages.

{% include figure.html src="s-category" alt="A category page: filters on the left, the sorting bar and product cards in a grid" eager=true %}

* TOC
{:toc}

## Where to set it

1. Open **Configuration → Local plugins**, find **eShopping theme core** and choose **Configure**.
2. Open the tab **Catalog & cards**.
3. Change what you need and choose **Save** at the end of the tab.

{% include figure.html src="a-catalog" alt="The tab Catalog & cards on the settings page of eShopping" %}

Some features also need a setting of nopCommerce itself, mostly under **Configuration → Settings → Catalog settings**.

## Listing pages

| Setting | What it does | Default |
|---|---|---|
| **Show the category image** | Shows the picture of the category at the end of the card at the head of the page. The whole picture shows. A category without a picture shows none. | On |
| **Show subcategory chips** | Shows the subcategories under the description, as links with their pictures. A subcategory without a picture shows its name only. | On |
| **Show product counts on chips** | Shows the number of products in each chip. See the note below. | On |
| **Enable bulk order** | Adds a table view for ordering many products. See [Bulk order](/bulk-order/). | On |
| **Start in bulk order** | Opens listings in that table until the shopper chooses another view. | Off |
| **Sticky toolbar on mobile** | Keeps the bar with sorting and filters at the top of a phone screen while the shopper scrolls. | On |

On a category page, the title, the description, the subcategories and the picture of the category stand in one card. A category with only a title
shows no card.

> The counts on the chips also need **Show the number of products next to each category** in **Catalog settings**. It is off in a new store, so you
> see no counts until you turn it on.

Shoppers can change between grid and list when **Allow view mode changing** is on in **Catalog settings**. On phones the list looks the same as the grid.

## Product cards

A card shows the picture, the name, a line for the brand or SKU, the rating, the price and round buttons. A card without reviews shows no stars.

| Setting | What it does | Default |
|---|---|---|
| **Sale badge style** | The shape of the sale label: **None**, **Tab**, **Sash** or **Circle**. | Tab |
| **Sold-out badge style** | The shape of the sold-out label, with the same four choices. | None |
| **Sale badge text** | Your own words, at most 30 characters. Empty uses "On Sale!". | Empty |
| **Sold-out badge text** | Your own words, at most 30 characters. Empty uses "Sold Out". | Empty |
| **Card subtitle** | The line with the **Brand**, the **SKU** or nothing. | Brand |
| **Show the rating** | Stars and the number of reviews. | On |
| **Show the quick view button** | The button with the eye. It also needs **Enable quick view**. | On |
| **Show the compare button** | The button that adds the product to the compare list. | On |
| **Show the wishlist button** | The button with the heart. | Off |
| **Card image fit** | **Contain** shows the whole picture. **Cover** fills the frame and may cut off the edges. | Contain |

Good to know about the badges:

- The sale label shows by itself when the old price is higher than the price now. This can come from **Old price** of the product or from a discount.
- A sold-out label wins over a sale label. With the style **None** for sold out, a sold-out product can still show its sale label.
- The **Sash** and the **Circle** are for short words. A text of more than 12 characters shows as a **Tab**.
- The label "New" comes from **Mark as new** on the product page of the admin.
- The badge texts can be written for each language while you edit all stores.
- The product page uses the same badges.

What the cart button does depends on the product. A simple product goes straight into the cart. A product with options opens quick view, so that the
shopper can choose. A grouped product opens its own page.

## Promotion callouts

A callout is a short line under the price, such as "Buy 10, save 5%". It tells shoppers about a discount before they open the cart. You write it on
the discount itself.

{% include figure.html src="a-callout" alt="The card eShopping promotion callout on the page of a discount" %}

1. Open **Promotions → Discounts** and edit a discount. A new discount must be saved once before the card appears.
2. Go to the card **eShopping promotion callout**.
3. Write the text and choose **Save callout**. The **Save** button of the discount does not save this card.

| Field | What it does | Default |
|---|---|---|
| **Callout text** | The line shoppers see, at most 200 characters. There is one field more for each language. | Empty |
| **Priority** | The lowest number shows first. | 0 |
| **Store** | One store or all stores. | All |
| **Active** | Switches the callout off without deleting the text. | On |

To remove a callout, empty the text in every language and save the callout.

A product shows the callouts of discounts that are assigned to it, to one of its categories or to one of its manufacturers. The discount must be active,
and today must be between its start and end date. A card shows the first callout and how many more there are. The product page shows them all.

Two switches in the tab **Catalog & cards** decide what is shown:

| Setting | What it does | Default |
|---|---|---|
| **Show promotion callouts** | Shows callouts on cards and product pages. | On |
| **Show order-level callouts** | Also shows callouts of discounts on the order total, the order subtotal or shipping. These appear on every product. | Off |

> A callout is only a text. eShopping does not check coupon codes or the **Requirements** of the discount: every shopper sees the callout, also those who
> do not get the discount. Name the condition in the text, for example "With code SAVE10" or "For trade customers".
{: .warn}

## Sidebar filters

On a computer the filters stand in the sidebar. On phones and tablets the shopper opens them with the button **Filter**. There, nothing changes until
the shopper presses **Apply** or **Done**. Chosen filters stand above the products and can be removed one by one.

{% include figure.html src="m-filters" alt="The filters on a phone, open at the bottom of the screen, with the buttons Clear All and Apply" %}

| Setting | What it does | Default |
|---|---|---|
| **Filter by rating** | Shoppers can choose, for example, "4 stars & up". | On in a new installation, off after an update |
| **Filter by stock** | Shoppers can choose "In stock". | On in a new installation, off after an update |
| **Show filter counts** | Shows the number of products next to each option. It works on category and manufacturer pages. | On |
| **Visible filter options** | How many options show before **Show More**, from 3 to 20. | 5 |
| **Collapse filters by default** | Filter groups start closed. A group with a chosen option stays open. | Off |

### Rating and stock

These two filters come from eShopping. They work on category, brand and search pages.

- **Filter by rating** compares the average of the approved reviews. Products without a review are left out as soon as a shopper chooses stars. The filter does not show in a
  category or brand where no product has a review. If you have several stores, the reviews of all stores count together.
- **Filter by stock** shows what you can send now. With several warehouses, one of them must have free pieces. With stock by attributes, one combination must be in stock, or be
  allowed when out of stock. A product that can only be backordered is left out. A product without stock control always counts as in stock.
- The price range follows these two filters until the shopper chooses a price.

If you updated from an older version, both are off. Turn them on in the tab **Catalog & cards**.

> The two filters need the product search of nopCommerce. If another plugin replaces it, they do not show, and a note in the tab names that plugin. They also do not show
> on the search page when an AI plugin of nopCommerce answers the search.

### Filters of nopCommerce

The other filters come from nopCommerce. If one is missing, check these places:

- By property: **Enable specification attribute filtering** in **Catalog settings**, and **Allow filtering** for the attribute on the product.
- By brand: **Enable manufacturer filtering** in **Catalog settings**.
- By price: **Enable price range filtering** in **Catalog settings**, and **Price range filtering** on the category or manufacturer.

## Quick view

Quick view opens the product in a window over the page. The shopper can look at the pictures, choose options and add the product to the cart without
leaving the list.

{% include figure.html src="s-quick-view" alt="Quick view over a category page, with pictures, options and the button to add to the cart" %}

| Setting | What it does | Default |
|---|---|---|
| **Enable quick view** | Quick view on cards, in the compare panel and in the quick search. | On |

If you switch it off, products with options open their own page. In the bulk order table, they then get a link instead of a button for the options.

With Google Analytics or Facebook Pixel, each quick view counts as a page view of its own, with an address that begins with `/eshopping/quickview/`.

## Compare products

When a shopper adds a product to the list, a tab with the number of products appears at the side of the page. It opens a panel with the list. With two or more products the shopper
can open the compare page, which shows them side by side.

{% include figure.html src="s-compare" alt="The compare page with three products side by side" %}

| Setting | What it does | Default |
|---|---|---|
| **Enable the compare panel** | Shows the tab and the panel. | On |

Compare also needs **'Compare Products' enabled** in **Catalog settings**. It is on in a new store. The list holds four products in a new store. If the shopper adds
one more, the oldest leaves the list, and a message says so.

## Brands page

The brands page lists all manufacturers. Its address in your store is `/manufacturer/all`. Shoppers can search for a brand, jump to a letter or change
between the two layouts.

{% include figure.html src="s-brands" alt="The brands page with the search field, the letters and the logos of the brands" %}

| Setting | What it does | Default |
|---|---|---|
| **Brands page layout** | **A-Z** groups the brands by letter. **Grid** shows them without letters. | A-Z |

The browser remembers what a shopper chooses. A manufacturer without a picture shows its first letter in a circle.
Names that do not begin with a letter from A to Z stand under #.

## Search page

The search page shows the number of results and, above the products, categories and brands that match. A second tab can show pages and blog posts.

| Setting | What it does | Default |
|---|---|---|
| **Show the content tab on search** | Adds the tab with topics and blog posts. It appears only when something is found. | On |

The suggestions while typing have their own page: [Search](/search/).

## If something does not show

- Saved, but the shop did not change: check which store you edited. See [Several stores](/multi-store/).
- No brand on the card: the product has no manufacturer, or the manufacturer is not published.
- No callout: check **Active** on the callout, **Is active** and the dates on the discount, and what the discount is assigned to.
- No quick view button: both **Enable quick view** and **Show the quick view button** must be on.
