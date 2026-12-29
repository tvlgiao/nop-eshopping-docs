---
title: Bulk order
permalink: /bulk-order/
lead: How buyers order many products from one table, and how to offer it for a category.
---

Shoppers see the products of a list as a table. They type a quantity for each product they need and add everything to the cart with one button. This is
made for buyers who know what they want, for example a workshop that orders its monthly supplies.

{% include figure.html src="s-bulk" alt="The bulk order table: two products with a quantity, their subtotals and the bar with the button Add all to cart" eager=true %}

* TOC
{:toc}

## How shoppers use it

1. On a list of products, the shopper presses the button **Bulk order** beside the buttons for grid and list.
2. They type a quantity in the rows they need, or use the plus and minus buttons.
3. The row shows the price for one piece and the subtotal. The bar at the bottom shows the number of pieces and the subtotal of all.
4. **Add all to cart** adds everything. Each row also has its own button **Add to cart**.

The button is on category, manufacturer, vendor, tag, new product and search pages. The shop remembers the view, so the next list opens the same way.

On a phone, and where there is not enough room for a table, each product is a small card with the same fields.

{% include figure.html src="m-bulk" alt="Bulk order on a phone: each product is a card with quantity, price and subtotal, the bar is at the bottom" %}

### Prices

The shop calculates the prices with the same rules as the cart. [Volume prices](/b2b/) and discounts are included, and so are the pieces already in the cart. When a volume price
makes the pieces cheaper, the price of one piece stands above it, crossed out.

The subtotal counts the pieces in the table before discounts on the whole order. When the shop cannot tell a price for one of the products, it shows no
sum. The bar then says "The total is shown in your cart".

### The selection

- The selection stays when the shopper sorts, filters, goes to the next page of the list or loads the page again. It ends when the browser tab is closed.
- Each list has its own selection. The search page has one for all searches, so a buyer can search for one part after the other and add them all at the end.
- A selection can hold 100 products.
- Products on other pages of the list are named in the bar.
- **Clear selection** empties it.

If a product cannot be added, the others still go into the cart. The row stays selected and shows the reason, and the shopper can try again.

## What each row offers

The last column depends on the product:

| Product | What the shopper sees |
|---|---|
| Simple product | A quantity and **Add to cart** |
| Product with options that must be chosen | A quantity and **Choose options**, which opens quick view |
| Pre-order | A quantity and **Pre-order** |
| Sold out | **Sold Out**, and no quantity can be chosen |
| Grouped product, rental, gift card, or a price the customer enters | **View details**, a link to the product page |
| **Call for price** or **Disable buy button** is on | **View details** |
| Prices are hidden for this shopper | Guests see **Log in for pricing**. No quantity |

Options that the shopper does not have to choose are not asked for in the table. The product name leads to the page where they can be chosen. When quick
view is off, products with options get the link **View details**. See [Quick view](/catalogue/#quick-view).

## Quantities

The table follows the settings of the product in nopCommerce. You find them on the page of the product, in the card **Inventory**:

| Field in nopCommerce | In the table |
|---|---|
| **Minimum cart qty** | The plus button starts with this number. A smaller number is raised to it. |
| **Maximum cart qty** | A larger number is lowered to it. The table takes 10,000 pieces of a product at most. |
| **Allowed quantities** | The shopper chooses from a list with only these numbers. |

When the shop changes a typed number, it tells the shopper.

A row shows the availability when **Display availability** is on for the product. With **Track inventory** and **Display stock quantity**, it also tells the number of pieces.

## Switch it on for all lists

Bulk order is on after the installation. To change it, open **Configuration → Local plugins**, choose **Configure** at **eShopping theme core** and open the tab
**Catalog & cards**. The two settings are in the card **Listing pages**.

| Setting | What it does | Default |
|---|---|---|
| **Enable bulk order** | Offers the table on every list. Off removes it everywhere, also for the categories that use the template below. | On |
| **Start in bulk order** | Lists open as a table. Shoppers can still change to grid or list, and the shop remembers what they choose. | Off |

## Force it for a category or a manufacturer

Some categories are only for bulk buyers, such as screws or packaging. For these you can show the table always:

1. Open **Catalog → Categories** and edit the category.
2. Open the card **Display**.
3. At **Category template**, choose "Bulk order (eShopping)".
4. Choose **Save**.

{% include figure.html src="a-bulk-template" alt="The card Display of a category, with the list Category template" %}

For a manufacturer it is the same: **Catalog → Manufacturers**, card **Display**, field **Manufacturer template**.

This page then has no buttons for the view, and shoppers see only the table. The template is for this category alone. Its subcategories keep their own.

To go back, choose another template on the category.

> Do not delete the template "Bulk order (eShopping)" under **System → Templates**. The categories that use it stay in the table view, and the next update
> of eShopping adds the template again.
{: .warn}

When you uninstall eShopping, these categories and manufacturers change back to a normal template by themselves. See [Uninstall](/uninstall/).

## Tips

- Use it where it helps. The table shows small pictures. For products that people choose by their look, the grid is the better start.
- Fill in the SKU. The table shows brand and SKU under the name, and trade buyers often look for the SKU.
- Set minimum and allowed quantities when you sell by the box. The table then offers only numbers that you can deliver.
- Open the page as a customer of your trade role. Prices, hidden prices and volume prices can differ from what a guest sees.
- Link to the table. Add `?viewmode=bulk` to the address of a category, for example in an email to your trade customers. The page opens as a table.

Volume prices, hidden prices and quote requests are explained on the page [Selling to businesses](/b2b/).
