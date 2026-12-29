---
title: Popups and messages
permalink: /engagement/
lead: When popups and sales messages show, how to set them, and why one may stay away.
---

While shoppers look around your shop, eShopping can show them a window with a newsletter form or a coupon code, and a small message about a recent sale. These
wait for a quiet moment: nothing opens over a menu, the cart or a form in use.

* TOC
{:toc}

You set them under **Configuration → Local plugins → Configure**, on the tab **Engagement**.

{% include figure.html src="a-engagement" alt="The tab Engagement in the admin, with a note on each group that says whether it shows now" caption="The tab **Engagement**. A note in each group says if it shows now, and if not, why." %}

After the installation, two of them are on: the newsletter popup and the recent sales. The coupon popup and the exit popup are off.

## When they show

A popup or a message appears only when all of this is true:

- The page is a home page, product page, list of products or brands, search page, topic, blog page, sitemap, or the pages of compared and recently viewed products.
  Cart, checkout, sign-in, account and contact pages never show one.
- The cookie bar of nopCommerce is gone.
- Nothing else is open, the shopper is not typing, and the page has been quiet for two seconds.
- The shopper has not seen it within the time you set.

Only one popup is open at a time. When both are due, the coupon popup comes first. Buyers who come from a purchasing system (PunchOut) see none of them.

## Newsletter popup

The shopper enters an email address. The subscription is that of nopCommerce: the shopper gets an email first and must confirm it.

| Setting | What it does | Default |
|---|---|---|
| **Show the newsletter popup** | Turns it on | On |
| **Title** | The heading, 60 characters at most | Text of the preset |
| **Text** | One or two sentences, 160 characters at most | Text of the preset |
| **Button** | The words on the button, 30 characters at most | "Subscribe" |
| **Small print** | The note below the form, 200 characters at most | A note about the confirmation email |
| **Show after (seconds)** | The wait after the page has loaded, or after another popup was closed. 0 to 120 | 20 |
| **Not again for (days)** | How long the popup stays away after it was shown. 0 to 365; 0 means once per visit | 14 |

It does not ask people who subscribed in this browser, or signed-in subscribers.

> Promise a discount in the text only if you really send one. eShopping sends no code by itself.

## Coupon popup

It shows a coupon code with a button to copy it. The discount is one of nopCommerce, and the shopper enters the code in the cart.

{% include figure.html src="s-popup-coupon" alt="The coupon popup in the shop, with a title, a code and the button to copy it" %}

1. Open **Promotions → Discounts** and create a discount that needs a coupon code.
2. Enter the same code under **Coupon code** on the tab **Engagement**.
3. Turn on **Show the coupon popup** and choose **Save**.
4. Read the note in the group. It names the discount and its value.

| Setting | What it does | Default |
|---|---|---|
| **Show the coupon popup** | Turns it on | Off |
| **Title** | As in the newsletter popup | Text of the preset |
| **Text** | Say what the discount really gives | A sentence on how to use the code, the same for every preset |
| **Button** | The words on the button, 30 characters at most | "Continue shopping" |
| **Coupon code** | The code of the discount, spelled as there | Empty |
| **Button link** | Where the button leads, for example `/sale`. Empty: it closes the popup | Empty |
| **First day**, **Last day** | The days on which the popup may show, in the time zone of your store. The last day is included | Empty: no limit |
| **Show after (seconds)** | 0 to 120 | 5 |
| **Not again for (days)** | 0 to 365; 0 means once per visit | 3 |

eShopping asks nopCommerce before it shows the code. A code that has ended, is used up or is not meant for this customer does not appear.

## Exit popup

It shows to shoppers who are about to leave: on a computer, when the mouse leaves the window at the top; on a phone, when nobody has touched or scrolled the
page for some time.

| Setting | What it does | Default |
|---|---|---|
| **Show a popup to shoppers who are leaving** | Turns it on | Off |
| **Content** | **Newsletter form**, **Coupon code** or **Text and button** | **Newsletter form** |
| **Title**, **Text** | As above. **Text and button** needs a text of your own | Text of the preset |
| **Button**, **Button link**, **Coupon code** | As in the coupon popup | As there |
| **On touch screens after (seconds without a touch)** | 10 to 300 | 45 |
| **Not again for (days)** | 0 to 365; 0 means once per visit | 1 |

With **Newsletter form**, it uses the button text and small print of the newsletter popup. It also counts as that popup, so nobody is asked twice.

> Do not put anything here that shoppers cannot find elsewhere.

## Recent sales

A small message at the bottom of the page says, for example, "Someone in Germany bought", with the product and "3 hours ago". It comes from real orders of
your store.

{% include figure.html src="s-recent-sales" alt="The message about a recent sale at the bottom of the page, with picture, product name and time" %}

| Setting | What it does | Default |
|---|---|---|
| **Show recent sales** | Turns it on | On |
| **Orders of the last (days)** | How old an order may be, 1 to 90 | 7 |
| **Place** | **City and country**, **Country** or **No place** | **Country** |
| **At least (buyers)** | With fewer different buyers in that time, nothing shows. 3 to 50 | 3 |
| **At most (sales)** | How many sales are in the list, 1 to 10 | 10 |
| **Home page**, **Product pages**, **Categories and search**, **Other pages** | Where the message shows | All on |
| **First after (seconds)** | The wait after the page has loaded, 0 to 60 | 5 |
| **Show for (seconds)** | 3 to 30 | 5 |
| **Pause between (seconds)** | 5 to 120 | 15 |
| **At most per page** | 0 to 20; 0 means no limit | 5 |
| **Position** | **Bottom left** or **Bottom right**. The sides change places in right-to-left languages | **Bottom left** |

- Only orders that are paid or authorised count, with the status processing or complete. Orders of the last ten minutes are left out.
- Each buyer and each product appears once. A shopper does not see the same sale twice in one visit.
- A shopper who closes a message sees no more of them in this visit.

> The message tells the public something about your orders. Mention it in your privacy policy, and leave it off for products that people buy in private. What
> it shows, and what it never shows, is on the page [Privacy](/privacy/#what-the-shop-shows-about-orders).
{: .warn}

## Motion

| Setting | What it does | Default |
|---|---|---|
| **Page transition cover** | Covers the page with a plain colour and a spinner while the next page loads | Off |
| **Reveal sections on scrolling** | Sections of the home page fade in, from the third one on | On |

Shoppers who set their device to less motion see neither. The cover makes the next page show later, so most shops are better without it.

## Why does it not show?

First read the note in the group. It checks the store you have chosen at the top; with **All stores**, the first one.

| The note says | What to do |
|---|---|
| "the newsletter box is hidden in nopCommerce" | Turn off **Hide newsletter box** under **Configuration → Settings → Customer settings** |
| "nopCommerce asks for a CAPTCHA for the newsletter" | The popup has no CAPTCHA. Turn off **Show in newsletter block** under **Configuration → Settings → General settings**, or use the form in the [footer](/sidebar-and-footer/) |
| "no subscription type is ticked by default" | Open **Promotions → Subscription types** and turn on **Ticked by default** for one of them |
| "there is no discount with this code" | Compare the spelling with the discount |
| "the discount is not active", "starts on", "ended on", "has been used up" | Change the discount under **Promotions → Discounts** |
| "Shown only to shoppers who meet the requirements of the discount" | This is no fault. Other shoppers do not see the popup |
| "buyers in the last … days" | You have too few orders for the message. Wait, or raise **Orders of the last (days)** |
| "choose at least one kind of page" | Tick **Home page**, **Product pages**, **Categories and search** or **Other pages** |

If the note says **Shown.** and you still see nothing:

- You have seen it before. Open the shop in a private window.
- The cookie bar is still open. Choose OK there.
- You are signed in as a subscriber.
- The sales message leaves out the product whose page you look at.

Without any note, the switch is off.

## Tips

- One popup is enough. Each window stands between the shopper and your products.
- Leave texts empty to use those of your [preset](/look-and-presets/). They follow the language of the shopper. Texts of your own need the tab of each
  language.
- After a change, try the popup in a private window, also on a phone.
