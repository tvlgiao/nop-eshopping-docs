---
title: Selling to businesses
permalink: /b2b/
lead: How to set prices by quantity and customer role, hide prices, and take quote requests.
---

A business customer sees what they pay for 1, 10 or 100 pieces, and how many more they need for the next price. You can show
these prices to everybody or only to customers you know.

{% include figure.html src="s-tier-table" alt="The volume price table of a product, with quantities, unit prices and savings" eager=true %}

* TOC
{:toc}

Most of this is set in nopCommerce itself. eShopping shows it. To order many products from one table, see [Bulk order](/bulk-order/).

## A role for your business customers

Prices and rights in nopCommerce belong to customer roles. Make a role first:

1. Open **Customers → Customer roles** and add a role, for example "Wholesale".
2. Open **Customers → Customers**, edit the customer and add the role in the field **Customer roles**.

A new customer does not get your role by themselves: you give it to each one. To look at every new account first, set
**Registration method** to **A customer should be approved by administrator** under **Configuration → Settings → Customer settings**.

## Prices by quantity

nopCommerce calls them tier prices.

1. Open **Catalog → Products** and edit the product. Switch the page to **Advanced** if you do not see the part.
2. In the card **Prices**, find **Tier prices** and choose **Add new tier price**.
3. Fill in the fields and save.

{% include figure.html src="a-tier-prices" alt="The tier prices of a product in the card Prices of the admin" %}

| Field | What to enter |
|---|---|
| **Quantity** | From how many pieces this price counts |
| **Price** | The price for one piece, not for the whole quantity |
| **Customer role** | Who gets it. **All customer roles** means everybody |
| **Store** | One store, or **All stores** |
| **Start date**, **End date** | Optional, in Coordinated Universal Time (UTC) |

- For a fixed wholesale price, enter a tier with quantity 1 and your role. These customers then pay it from the first piece.
- If two tiers with the same quantity fit a customer, the lower price counts.
- Each customer sees only their own prices in the table, not those of other roles.

### What the shopper sees

The table marks the row the shopper is in now with "Your price". It counts the pieces that are already in the cart. Under the quantity, a line suggests the next
price, for example "Add 2 more to save 8%".

You can turn these parts off under **Configuration → Local plugins → Configure**, on the tab **Product page**, in the group
**Volume prices, backorders and quotes**:

| Setting | What it does | Default |
|---|---|---|
| **Show the volume price table** | Off shows the simpler table of nopCommerce. | On |
| **Suggest the next volume price** | The line under the quantity. | On |
| **Show how many will be backordered** | See [Backorders](#backorders). | On |
| **Show the "Request a quote" button** | See [Quote requests](#quote-requests). | On |

### Different options of one product

A customer orders 5 small and 5 large shirts. Does the price for 10 pieces count? That is your choice in nopCommerce: turn on
**Group tier prices for distinct shopping cart items** under **Configuration → Settings → Shopping cart settings**. It is off in a new store.

> Avoid discounts with a **Maximum discounted quantity** on products with tier prices. One order line can then have two prices, and eShopping hides the
> table where it could not be right.

## Quantities

These fields stand in the card **Inventory** of the product.

| Field | What it does |
|---|---|
| **Minimum cart qty** | The smallest quantity a customer can order |
| **Maximum cart qty** | The largest quantity in one cart |
| **Allowed quantities** | A list such as `10,20,50`. The shopper chooses from this list and cannot type another number |

For a smallest order as a whole, use **Min order sub-total amount** under **Configuration → Settings → Order settings**.

## Backorders

Business customers often order more than you have in stock. eShopping can tell them how many pieces will come later: "3 will be backordered". It stands on the
product page, in the bulk order table and in the cart.

In the card **Inventory** of the product:

1. Set **Inventory method** to **Track inventory**.
2. Set **Backorders** to **Allow qty below 0 and notify customer**.
3. Turn on **Display availability** and **Display stock quantity**.

With **Allow qty below 0**, customers can order too, but nothing tells them that the stock is short. The number is not saved with the order.

## Hidden prices

You can show prices only to customers who are signed in, or only to one role.

{% include figure.html src="s-hidden-price" alt="Product cards without prices, each with the link Log in for pricing" %}

1. Open **Configuration → Access control list**.
2. Find the permission **Public store. Display Prices** and choose **Edit**.
3. Remove the role "Guests". Customers who are signed in still see prices.
4. If only your business customers may see prices, remove "Registered" too, and add your role. Leave "Administrators" in the list.
5. Choose **Save**, and look at your shop in a private browser window.

| Customer without this permission | Sees |
|---|---|
| Guest | The link "Log in for pricing" in place of the price |
| Signed in | No price and no link, because signing in again would not help |

They have no cart button either. The volume price table, price filter and sorting by price are gone too. A cart that was filled
earlier stays, without amounts. Checkout still shows amounts, because it must say what will be paid. If these customers must not order at all, take away
**Public store. Enable shopping cart** as well.

> Two plugins of nopCommerce work out prices by themselves. With hidden prices, turn off **Enable eCommerce** in **Google Analytics** and
> **Track "AddToCart" event**, **Track "AddToWishlist" event** and **Track "InitiateCheckout" event** in **Facebook Pixel**. Otherwise they can give away the
> hidden prices.
{: .warn}

To hide the price of a single product from everybody, use **Call for price** in the card **Prices**.

## Quote requests

Customers can ask for a price for their whole cart. You answer with an offer, and they order at the offered prices. The plugin **"Request for quote" and "Quotes"**
does this work. It comes with nopCommerce, and eShopping gives it the look and the button on the product page.

1. Open **Configuration → Local plugins**, find the plugin and choose **Install**. Restart the application when the page asks for it.
2. Choose **Configure** and check that **Enabled** is on.

After the installation, all registered customers can send requests. The right is called
**Public store. Access to the customer’s Request and Price Offer functionality** in the **Access control list**.

{% include figure.html src="s-quote" alt="The page for a new quote request, with the products of the cart and a field for notes" %}

### From request to order

1. The customer presses "Request a quote" on the product page, in the cart drawer or on the cart page. Guests are asked to sign in.
2. The customer checks the products, can enter a wished price, writes notes and sends the request.
3. You get an email. Open the request under **Sales → Requests for quote** and choose **Create the quote**.
4. Choose **Edit** on each product, set the **Offered unit price** and the quantity, and save the row.
5. If you want, enter an **Expiration date** and choose **Save and Continue Edit**.
6. Choose **Send quote**. The customer gets an email. After this step, the products of the quote can no longer be changed.
7. The customer opens the quote in their account and presses **Create the order**. The offered products replace what is in their cart, and they go
   through checkout.

> Check every price before you send the quote. The offer starts with the price in the request. If the customer entered none, this is your normal price. With
> hidden prices, an unchanged offer tells the customer the price you hide.
{: .warn}

While a quote is in the cart, quantities and options cannot be changed. If the customer adds another product, to the cart or to a wishlist, the quoted products are
removed. The shop warns about this. The quote itself stays in the account.

### When the button does not show

The button on the product page is missing when:

- the plugin is not installed, or **Show the "Request a quote" button** is off
- the customer may not see prices, or may not send requests
- the product has **Disable buy button** or **Call for price**, or is a grouped product
- this product, or one in the cart, is rented out or has a price the customer enters
- the cart already holds a quote

## PunchOut

Large companies order from their own purchasing system. With PunchOut, the buyer comes from there into your shop, fills the cart and sends it back for
approval. The plugin **PunchOut cXML Integration** comes with nopCommerce. Install it under **Configuration → Local plugins**.

Under **Configure** you find:

| Setting | What it does | Default |
|---|---|---|
| **Is active** | Turns the plugin on. | Off |
| **Time to expire** | After how many hours a visit ends. | 24 |
| **Restricted customer roles** | Roles that cannot use PunchOut. | Administrators |
| **Identity** | The name and the **Shared secret** for the purchasing system. | None |

During such a visit:

- The cart has the button **Submit for Approval** in place of checkout.
- Quick view, coupon codes, gift cards and quote requests are off.
- The cart shows no total, because the buyer's own system works it out.

> Do a test with your customer and their purchasing system before you offer it. Do not use discounts with a **Maximum discounted quantity** for these
> buyers: the plugin would send a price that is too low.
