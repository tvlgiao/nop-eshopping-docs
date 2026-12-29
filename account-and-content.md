---
title: Account and content
permalink: /account-and-content/
lead: How account, wishlist, blog and the other content pages look, and what some of them need.
---

Your customers see the same look everywhere: in their account, on the wishlist, in the blog and on your text pages. These pages have no settings page of
their own in eShopping. You fill them in nopCommerce, and this page shows where.

* TOC
{:toc}

## Account

A row of buttons at the top leads to the parts of the account. On phones, the row scrolls sideways. The category sidebar is hidden here, so that orders and
addresses have more room.

{% include figure.html src="s-account" alt="The account page with the row of buttons and the form for customer info" eager=true %}

Which buttons show depends on your settings. These are the most common:

| Button | Set in nopCommerce | In a new store |
|---|---|---|
| **Customer info**, **Addresses**, **Orders**, **Change password** | Always there | Shown |
| **Return requests** | **Enable Returns System** in **Order settings**. Shows when the customer has a request | On |
| **Downloadable products** | **Hide 'Downloadable products' tab** in **Customer settings** | Shown |
| **Back in stock subscriptions** | **Hide 'Back in stock subscriptions' tab** in **Customer settings** | Shown |
| **Requests for quote**, **Quotes** | The plugin for quotes, see [Selling to businesses](/b2b/#quote-requests) | Not installed |
| **Forum subscriptions** | The plugin **Forums**, see [below](#news-forums-and-polls) | Not installed |

You find the settings under **Configuration → Settings**.

### Orders

The list shows each order with its date, total and status. The status has a colour, which is the same in all presets. The page of an order holds
addresses, products, shipments and notes, and has buttons to print it.

| Setting in **Order settings** | What it does |
|---|---|
| **Is re-order allowed** | A button puts the products of an old order into the cart again |
| **Allow customers to cancel orders** | A button cancels the order, after a question |

### Private messages

Customers can write to each other when **Allow private messages** is on under **Configuration → Settings → Customer settings**. It is off in a new store.

## Wishlist

Shoppers save products with the wishlist button on the product page. Guests have a wishlist too. To have the button on the product cards as well, turn on
**Show the wishlist button** on the tab **Catalog & cards** under **Configuration → Local plugins → Configure**. It is off by default.

{% include figure.html src="s-wishlist" alt="The wishlist with three products, the button to add them to the cart and the link to share the list" %}

On the wishlist page they can:

- change the quantity, remove products, and add selected products to the cart
- keep several lists, for example one for each project
- copy a link to the list, or send it by email

The settings stand in the part **Wishlist** under **Configuration → Settings → Shopping cart settings**:

| Setting | What it does | Default |
|---|---|---|
| **Allow multiple wishlists** | Registered customers can make more lists. Guests always have one. | On |
| **Maximum number of custom wishlists** | How many more lists. | 10 |
| **Allow customers to email their wishlists** | Shows the button **Email a friend**. For guests, turn on **Allow guests to email their wishlists** too. | On; for guests off |
| **Move items from wishlist to cart** | On: products leave the list when they are added to the cart. Off: they stay. | On |

Anyone who has the link to a list can open it, and sees the name of the customer. The link cannot be turned off.

> To remove the wishlist from the whole shop, take the permission **Public store. Enable wishlist** away from the roles under
> **Configuration → Access control list**.

## Blog

The blog shows your posts as cards with a picture, the date and the first words. Below a post, three of your newest posts follow under
the heading "More from the blog".

{% include figure.html src="s-blog" alt="The blog page with posts as cards, each with a picture, a date and a short text" %}

Write posts under **Content management → Blog posts**. The settings are under **Configuration → Settings → Blog settings**, and the blog is on in a new store.

nopCommerce has no field for a picture of a post. eShopping takes the first picture from the text:

| On the card | Where it comes from |
|---|---|
| Picture | The first picture in **Body overview**. If there is none, the first picture in **Body** |
| Text | The beginning of **Body overview**, or of **Body** if the overview is empty: 200 characters at most, without formatting |

Without a picture, the card shows a small drawing of a book.

Some tips:

- Put a wide picture at the very beginning of **Body**, before any text. It then becomes the large picture at the top of the post.
- If text stands before the picture, or the picture has a link, it stays where it is and is not shown large.
- Write a short **Body overview**. It makes better cards than a cut text.
- Add your pictures with the editor. A picture from another website can disappear at any time.

## Text pages

Pages such as "About us" or "Shipping info" are topics. Edit them under **Content management → Topics (pages)**. The text stands in one column that is easy
to read. Wide tables scroll sideways on phones.

> Do not set colours for text in the editor. eShopping does not change them, so black text can be unreadable in [dark mode](/dark-mode/).

### Contact page

The contact page has a form and, beside it, the text of the topic `ContactUs`. On phones and small screens the form follows below the text. Write your address, phone number
and opening hours into this topic. If you delete the topic, the form stands alone.

To protect the form against spam, turn on **CAPTCHA enabled** and **Show on contact us page** under
**Configuration → Settings → General settings**, part **CAPTCHA**.

### Page not found

When an address does not exist, the shopper sees the text of the topic `PageNotFound`, a search box and links to the home page and the contact page.

### Sitemap

The page lists your categories, products and text pages in cards. Under **Configuration → Settings → General settings**, part **Sitemap**, you turn
it on with **Sitemap enabled** and choose what it lists.

### Store closed

With **Store closed** under **Configuration → Settings → General settings**, visitors see only a message and your logo. The login link stays, so that you can still
get in.

## News, forums and polls

In nopCommerce 5.00 these three are plugins. Without them, the pages do not exist. eShopping has a look ready for each.

1. Open **Configuration → Local plugins** and find **News**, **Forums** or **Polls plugin**.
2. Choose **Install**, and restart the application when the page asks for it.
3. Write your content under **Content management**.

| Plugin | Menu | Good to know |
|---|---|---|
| **News** | **News items** | The list looks like the blog and takes the first picture of the text. With **Show on home page**, the newest items also stand at the end of the home page |
| **Forums** | **Forums** | The names of the buttons in the text editor are always English |
| **Polls plugin** | **Polls** | A poll can stand in the sidebar and, with **Show on home page**, on the home page. Results show as bars |

## If something does not show

| You see | Look at |
|---|---|
| A blog card without a picture | The post has no picture, or its address is not a full one. Add the picture again with the editor |
| The picture is not large at the top of the post | Something stands before it, or it has a link |
| No button for more wishlists | The shopper is a guest, or has reached the maximum |
| A news, forum or poll page leads to the home page | The plugin is not installed |
