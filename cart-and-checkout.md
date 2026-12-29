---
title: Cart and checkout
permalink: /cart-and-checkout/
lead: How the cart drawer, the goal bar and the suggestions work, and what checkout keeps from nopCommerce.
---

When a shopper adds a product, the cart opens as a panel at the side of the page. There they see their products, change them and go to checkout without leaving
the page.

{% include figure.html src="s-cart-drawer" alt="The open cart drawer with two products, the goal bar, the total and the checkout button" eager=true %}

* TOC
{:toc}

## Where to set it

1. Open **Configuration → Local plugins**, find **eShopping theme core** and choose **Configure**.
2. Open the tab **Cart**.
3. Change what you need and choose **Save** at the end of the tab.

{% include figure.html src="a-cart" alt="The tab Cart on the settings page of eShopping, with the cart drawer and the goal bar" %}

## Cart drawer

| Setting | What it does | Default |
|---|---|---|
| **Cart drawer** | The cart icon opens the drawer. Off: it opens the cart page. | On |
| **Open after adding** | The drawer opens after a product was added. Off: a message bar shows instead. | On |

The drawer also needs **Show mini-shopping cart** under **Configuration → Settings → Shopping cart settings**. It is on in a new store.

In the drawer shoppers can change quantities and options, remove products, and enter a coupon code or a gift card. They can also estimate the shipping costs.
These nopCommerce settings decide what is offered:

| Setting | Where | Default |
|---|---|---|
| **Show discount box**, **Show gift card box** | **Shopping cart settings** | On |
| **Allow cart item editing** | **Shopping cart settings** | On |
| **Estimate shipping enabled (cart page)** | **Shipping settings** | On |

### Why the button says "Go to cart to check out"

Some questions can only be answered on the cart page. The drawer then sends the shopper there first, and usually says why. This happens when:

- the shopper must accept your terms of service in the cart. nopCommerce also asks for this when a product in the cart is a download, unless
  **Allow return requests for downloadable products** is on under **Configuration → Settings → Order settings**
- a checkout attribute is required, for example a delivery note
- the order is below your **Min order sub-total amount**
- a product in the cart has a problem, for example too little stock

> In a new store, **Terms of service (shopping cart page)** is on under **Configuration → Settings → Order settings**. So the drawer never leads straight to
> checkout. If you want that, turn it off and use **Terms of service (confirm order page)** instead: shoppers then accept the terms at the last step.

## Goal bar

The goal bar shows how much is missing to the next reward, for example "$20.00 away from Free Shipping!". It stands at the top of the drawer and of the order summary on
the cart page. It is off until you turn it on.

> The goal bar only shows rewards. It does not give them. For each reward you need a rule in nopCommerce that gives it. Set up the rules first, then turn on the bar.
{: .warn}

| Setting | What it does | Default |
|---|---|---|
| **Goal bar** | Shows the bar. | Off |
| **Follow nop's free shipping** | The tier with the shipping icon uses the amount from nopCommerce. | On |

There are five tiers: **Tier 1**, **Tier 2**, **Tier 3**, **Tier 4** and **Tier 5**. Each has three fields:

| Setting | What it does | Default |
|---|---|---|
| **Amount** | The cart subtotal that reaches the tier, in your primary store currency. 0 leaves the tier unused. | From the preset |
| **Icon** | **Shipping (truck)**, **Discount (tag)**, **Gift**, **Check mark**, **Bag** or **Star** | From the preset |
| **Label** | The name of the reward, at most 40 characters. | From the preset |

Discounts on products are already taken off this subtotal. Discounts on the order subtotal count only for a tier with the icon **Shipping (truck)**.

The order of the tiers does not matter: the bar sorts them by amount. Two tiers cannot have the same amount.

The preset fills the first three tiers. These are examples, not advice:

| Preset | Tier 1 | Tier 2 | Tier 3 |
|---|---|---|---|
| **Industrial** | 50, Free Shipping | 100, 10% Off | 150, Free Gift |
| **AutoParts** | 50, Free Shipping | 100, 10% Off | 200, Free Gift |
| **Electronics** | 30, Free Shipping | 75, 5% Off | 150, Free Accessory |
| **Packaging** | 75, Free Shipping | 150, 10% Off | 300, Free Samples |

> Applying a preset replaces all your tiers. If a label changes, its texts in other languages are deleted. The bar itself stays on or off as it was.
{: .warn}

### Free shipping

1. Open **Configuration → Settings → Shipping settings**.
2. Turn on **Free shipping over 'X'** and enter the **Value of 'X'**.
3. Leave **Follow nop's free shipping** on.

The bar then uses this value, and the amount in the shipping tier is ignored. The tab **Cart** shows the value that nopCommerce has now. If the rule is off, the
shipping tier does not show. nopCommerce gives free shipping only *above* the value: at exactly 50 it still charges.

Turn **Follow nop's free shipping** off only if you give free shipping in another way. Then the tier's own **Amount** counts.

### Discounts and gifts

Create the discount under **Promotions → Discounts**. Three things to know:

- A discount such as **Assigned to order subtotal** counts for every order, whatever its size. To limit it to orders above an amount, the discount needs a
  requirement in the part **Requirements**. nopCommerce itself comes with only one kind, **Must be assigned to customer role**. A requirement for the amount
  needs an extra plugin for nopCommerce. Or you hand out a coupon code yourself.
- nopCommerce discounts lower a price. They do not put a free gift into the cart. Promise a gift only if you add it to the parcel yourself.
- Mistakes are easy to make here. Try each reward with a test cart before you turn the bar on.

If you cannot give a reward, set its **Amount** to 0.

### When the bar does not show

- No tier has both an amount and a label.
- The only tier is for shipping, and either the rule in nopCommerce is off or no product in the cart needs shipping.
- The shopper may not see prices, or the cart holds a [quote](/b2b/#quote-requests).

## Cross-sell

Under the heading "You May Also Like" the drawer and the cart page offer more products.

| Setting | What it does | Default |
|---|---|---|
| **You May Also Like** | Shows these products. | On |
| **Products on the cart page** | From 0 to 12. 0 hides them there. | 6 |
| **Products in the cart drawer** | From 0 to 8. 0 hides them there. | 4 |
| **Fill with related products** | Adds related products when there are too few cross-sells. | On |

You choose the products on the product itself:

1. Open **Catalog → Products** and edit a product.
2. In the card **Cross-sells**, add the products that go with it.
3. The card **Related products** is the reserve.

Without both lists, nothing shows. Products that are already in the cart are left out. A product with options has the button "Options" in the drawer, all
others can be added at once.

> **Number of 'Cross-Sells'** under **Shopping cart settings** still counts in one way: if it is 0, eShopping shows none either. Any other number makes no difference.

## Cart page

The products stand on one side, the order summary on the other. On phones the summary comes below.

{% include figure.html src="s-cart" alt="The cart page with two products, the goal bar and the order summary" %}

| Setting | What it does | Default |
|---|---|---|
| **Secure checkout note** | The line "Secure checkout" with a small icon under the checkout button. | On |

The note is only a text. It checks nothing, so keep it only if your store runs on HTTPS.

Changes in quantity are saved by themselves. Checkout attributes stand below the products. You create them under
**Catalog → Attributes → Checkout attributes**.

## Checkout

Checkout is that of nopCommerce, in the look of eShopping. Steps, fields, and payment and shipping methods work as you know them, and there is no eShopping
setting for them.

{% include figure.html src="s-checkout" alt="The checkout on one page, with the first step open" %}

| Setting in **Order settings** | What the shopper sees | Default |
|---|---|---|
| **Use one page checkout** | On: all steps on one page. Off: a page for each step, with a line that shows the progress. | On |
| **Anonymous checkout allowed** | Shoppers can order without an account. | On |

What eShopping changes:

- The category sidebar is hidden, so that nothing distracts.
- On the one-page checkout, a mistake is told inside the step and marked at the field, not in a browser window.
- After the order, a page shows the order number and a link to the order.

Payment plugins bring their own forms and buttons. eShopping leaves these as they are, so place a test order with each payment method you use.

## If something does not show

| You see | Look at |
|---|---|
| The cart icon opens the cart page | **Cart drawer** or **Show mini-shopping cart** is off |
| A click on the cart button leads to the cart page | **Display cart after adding a product** is on under **Shopping cart settings** |
| No "You May Also Like" | The products have no cross-sells or related products |
| Saved, but the shop did not change | Check which store you edited, see [Several stores](/multi-store/) |
| The old label shows in one language | Each **Label** has a text per language. Set the store at the top to **All stores** to see them |
