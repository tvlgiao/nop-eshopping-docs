---
title: Product page
permalink: /product-page/
lead: How to set the tabs, cards, questions and messages of the product page.
---

Shoppers see the pictures on one side, and the price, the options and the cart button on the other. Below them, tabs hold the description, the
specifications and the reviews.

{% include figure.html src="s-product" alt="A product page with the pictures, the price, the volume price table and the cart button" eager=true %}

* TOC
{:toc}

## Where to set it

1. Open **Configuration → Local plugins**, find **eShopping theme core** and choose **Configure**.
2. Open the tab **Product page**.
3. Change what you need and choose **Save** at the end of the tab.

{% include figure.html src="a-product" alt="The tab Product page on the settings page of eShopping" %}

> eShopping puts sample texts into the cards about shipping, help and warranty. Shoppers read them as your promises. Read and change them before you open the store:
> see [Buy box](#buy-box) and [Warranty cards](#warranty-cards).
{: .warn}

## Pictures

A click on the picture opens it in full screen, where shoppers can zoom in and go to the next picture.

{% include figure.html src="s-lightbox" alt="A product picture in full screen, with buttons to zoom and to change the picture" %}

> This needs **Picture zoom** under **Configuration → Settings → Media settings**. It is off in a new store. Until you turn it on, a click on the picture
> does nothing.

## Layout

| Setting | What it does | Default |
|---|---|---|
| **Show sections as tabs** | Off shows the sections below each other. | On |
| **Specifications tab title** | Your own title for this tab, at most 40 characters. Empty uses "Specifications". | Empty |
| **Show the FAQ tab** | The tab with the form for questions. See [Product questions](#product-questions). | On |
| **Show the sticky add-to-cart bar** | On phones, a bar with the price and the cart button stays at the bottom while the main button is out of sight. | On |

{% include figure.html src="m-sticky" alt="A product page on a phone with the bar for price and cart button at the bottom" %}

A tab appears only with content:

| Tab | Where the content comes from |
|---|---|
| **Description** | **Full description** of the product |
| **Videos** | The videos of the product, eight at most |
| **Specifications** | The specification attributes of the product |
| **Warranty Information** | The warranty text of the product, see [below](#warranty-text-of-a-product) |
| **FAQs** | The question form |
| **Reviews** | Shown when **Allow customer reviews** is on for the product |

## Product info list

The small list with SKU, availability and similar facts.

| Setting | What it does | Default |
|---|---|---|
| **Show weight** | Shows the weight of the product. | On |
| **Show dimensions** | Shows length × width × height. | Off |

## Attributes

| Setting | What it does | Default |
|---|---|---|
| **Show the selected value** | Shows the name of the chosen value beside the option, for example the name of a colour. | On |

## Buy box

### Cards on shipping and help

Under the button stand up to three short promises, as rows of one panel: each with an icon, a title and a text. The settings call them cards.

| Setting | What it does | Default |
|---|---|---|
| **Card 1 icon**, **Card 2 icon**, **Card 3 icon** | One of 17 icons. | Truck, Box, Phone |
| **Card 1 title**, **Card 2 title**, **Card 3 title** | At most 40 characters. An empty title hides the card. | Sample text |
| **Card 1 text**, **Card 2 text**, **Card 3 text** | At most 60 characters. | Sample text |

**Card 1** speaks of free shipping. Its text holds `{free_shipping_over}`, and the shop replaces this with the amount from nopCommerce. With this text, the card shows
only when **Free shipping over 'X'** is on under **Configuration → Settings → Shipping settings**. It is off in a new store.

The sample texts come from the preset. If you apply a preset again, it replaces the titles and texts of these cards. See
[Look and presets](/look-and-presets/). Texts that you wrote for one language stay.

### Share menu

The menu behind the button **Share** can hold **Facebook**, **X**, **LinkedIn**, **Pinterest**, **Email**, **Print** and **Copy link**. Each has its own switch, and
all are on by default. They are plain links and load nothing from these networks. **Pinterest** shows only for a product with a picture.

The menu also needs **Show a share button** under **Configuration → Settings → Catalog settings**. It is on in a new store.

### Volume prices, backorders and quotes

| Setting | What it does | Default |
|---|---|---|
| **Show the volume price table** | Shows the tier prices as a table and marks the price the shopper gets now. Off shows the table of nopCommerce. | On |
| **Suggest the next volume price** | A line under the quantity, such as "Add 2 more to save 8%". | On |
| **Show how many will be backordered** | Tells how many pieces are not in stock now. | On |
| **Show the "Request a quote" button** | Works only with nopCommerce's plugin for quotes, see [Quote requests](/b2b/#quote-requests). | On |

The number of backordered pieces shows only when **Backorders** of the product is **Allow qty below 0 and notify customer** and both **Display availability**
and **Display stock quantity** are on. See also [Selling to businesses](/b2b/).

## Urgency

These are short lines above the cart button: "Only 3 left in stock", "5 viewing now" and "Bought 2 hours ago". They come from your real stock, visitors and
orders, never from invented numbers. When there is nothing to say, the line does not show.

| Setting | What it does | Default |
|---|---|---|
| **Show low stock** | Tells how many pieces are left. | On |
| **Low stock threshold** | The line shows at this number of pieces or less, from 1 to 100. | 10 |
| **Show viewers** | Tells how many other shoppers look at the product. | On |
| **View window (minutes)** | How long a visit counts, from 5 to 60 minutes. | 15 |
| **Minimum viewers** | With fewer other shoppers than this, the line does not show. From 1 to 50. | 3 |
| **Show last purchase** | Tells when the product was last bought. | On |
| **Order window (days)** | Older orders are not used, from 1 to 90 days. | 30 |

When a line does not show, this is often the reason:

- Stock: the product needs **Track inventory** as **Inventory method**, with **Display availability** and **Display stock quantity** on.
- Viewers: the shopper who reads the line is not counted. The numbers are kept in the memory of the server and start again after a restart. From one
  network, for example one office, three visitors count at most.
- Last purchase: the order must be paid or authorised, and its status must be processing or complete. A new order shows after 10 to 20 minutes.

## Frequently bought together

This card offers other products beside this one. The shopper ticks what they want and adds everything with one button. The card shows the price of all
together. It gives no discount.

{% include figure.html src="s-fbt" alt="The card Frequently bought together with this product, two more products and the bundle price" %}

| Setting | What it does | Default |
|---|---|---|
| **Products to offer** | **Customers also bought** uses your orders. **Related products** and **Cross-sells** use the lists of the product. | Customers also bought |
| **Number of products** | How many are offered next to this one, from 0 to 3. 0 turns the card off. | 2 |

A new store has no orders. The card then uses the related products of the product, so fill this list in first.

Products that are sold out, or that need a minimum quantity above 1, are left out. A change can take up to 10 minutes to show.

## Warranty cards

Up to four cards stand in the warranty tab, under the warranty text of the product. They are the same for all products.

| Setting | What it does | Default |
|---|---|---|
| **Card 1 icon**, **Card 2 icon**, **Card 3 icon**, **Card 4 icon** | One of 17 icons. | Shield, Cross, Badge, Plus |
| **Card 1 title**, **Card 2 title**, **Card 3 title**, **Card 4 title** | At most 40 characters. An empty title hides the card. | Sample text |
| **Card 1 text**, **Card 2 text**, **Card 3 text**, **Card 4 text** | At most 200 characters. | Sample text |

The sample texts say what a warranty covers and what not. They are examples, not your terms. Applying a preset replaces them too.

### Warranty text of a product

The cards alone do not make a tab. The tab appears only for products with their own warranty text:

1. Open **Catalog → Products** and edit the product. A new product must be saved once first.
2. Go to the card **eShopping: Warranty**.
3. Write the **Warranty text**. A language without its own text shows the standard one.
4. Choose **Save warranty**. The **Save** button of the product does not save this text.

To remove the tab, empty the text in every language and save the warranty.

## Product questions

In the tab **FAQs** shoppers can ask about the product. The form asks for a name, an email address and a question of at most 1,000 characters. The question
goes to your store by email, and you answer by email. The tab does not show questions and answers.

| Setting | What it does | Default |
|---|---|---|
| **Show CAPTCHA on the question form** | Asks for the CAPTCHA before the question is sent. | On |

> The CAPTCHA works only when **CAPTCHA enabled** is on under **Configuration → Settings → General settings**. It is off in a new store. The link
> **CAPTCHA settings** below the switch takes you there.

A shopper can send five questions in ten minutes.

The email is the message template `EShopping.ProductQuestion.StoreOwnerNotification` under **Content management → Message templates**. It goes to the address of
the email account that is set there. If questions cannot be sent, check that the template is active and has an email account.

## If something does not show

- Saved, but the shop did not change: check which store you edited. See [Several stores](/multi-store/).
- The old text shows in one language: the titles and texts can be written for each language, and that text wins. Open the language and change it there.
- No "Frequently bought together": the product is sold out, its price is hidden, or no other product fits.
