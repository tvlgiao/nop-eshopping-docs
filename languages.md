---
title: "Languages, right to left"
permalink: /languages/
lead: Which languages are included, how to change words, and what a right-to-left store looks like.
---

Shoppers choose a language at the top of the page, and the shop then speaks it: buttons, filters, cart and messages. eShopping brings its own words in English
and 14 translations. In Arabic the whole page also runs from right to left.

{% include figure.html src="s-home-arabic" alt="The home page in Arabic: the logo stands at the right and the text runs from right to left" %}

* TOC
{:toc}

## Which languages are included

Arabic, Danish, Dutch, French, German, Italian, Japanese, Norwegian, Polish, Portuguese, Portuguese (Brazil), Spanish (Spain), Spanish (Latin America) and
Swedish.

> **Translated by machine, not checked by a native speaker.** Before you sell in one of these languages, let somebody who speaks it read your shop from the home
> page to the end of the checkout.
{: .warn}

The admin pages of eShopping are translated in the same way.

### Which words come from where

A page of your shop has words from three places. Each is translated in its own way.

| Words | Example | How they get translated |
|---|---|---|
| eShopping's own | "Quick view", "Bought together" | They are included |
| nopCommerce's own | "Log in", "My account" | You need the language pack of nopCommerce |
| Yours | Products, home page sections, texts of the preset, topics | You translate them yourself |

The texts that come with a [preset](/look-and-presets/) are English only: sections of the home page, search phrases, the cards on shipping and
warranty, the promo card and the rewards of the goal bar. The default texts of the [popups](/engagement/) are included in the 14 translations.

## Add a language

1. Open **Configuration → Languages** and choose **Add new**.
2. Fill in **Name**, **Language culture**, **Unique SEO code** and **Flag image file name**. For Arabic, also turn on **Right-to-left**.
3. Save. eShopping now adds its own texts for this language by itself.
4. Get the language pack of nopCommerce from its website, the page of translations. The tab **Languages** has the link. Open your language, choose
   **Import resources** and select the file.
5. Restart nopCommerce if the admin asks for it.
6. Translate your own texts. In the forms of the admin, each language has a tab. **Standard** is the text for all languages without one.
7. Look at the shop in the new language, then turn on **Published**.

The **Language culture** decides which translation eShopping uses:

| Language culture | Translation |
|---|---|
| `es-ES` | Spanish (Spain) |
| Other Spanish ones, such as `es-MX` | Spanish (Latin America) |
| `pt-BR` | Portuguese (Brazil) |
| `pt-PT` | Portuguese |
| `nb-NO`, `nn-NO` | Norwegian |
| The other languages of the list, such as `de-DE` or `de-AT` | The one of the language |
| All others | English, until you translate the words |

## The tab Languages

Open **Configuration → Local plugins → Configure**, tab **Languages**.

{% include figure.html src="a-languages" alt="The tab Languages: a table with the languages of the store, and below it the form to import the texts" %}

### Theme texts

The table shows each language of your nopCommerce.

| Column | What it says |
|---|---|
| **Language**, **Culture** | Name and culture, as in nopCommerce |
| **Translation in use** | The translation eShopping takes, or **English** |
| **Shop texts translated** | How many words that shoppers see are translated |
| **Reviewed** | How many of them are marked as checked by a person |
| **Your own texts** | How many words differ from those of the theme, because you changed them |

### Import theme texts

You seldom need this button. Installation, updates and new languages bring the texts by themselves. Use it after you change the **Language culture** of a language,
or when words are missing.

| Setting | What it does | Default |
|---|---|---|
| **Language** | One language, or **All languages** | **All languages** |
| **Overwrite texts I changed** | Also replaces the words you changed yourself | Off |

Then choose **Import theme texts**. A message says how many texts were added, updated and kept.

> With **Overwrite texts I changed**, your own wording is lost. This cannot be undone.
{: .warn}

### Good to know

This part repeats what the import does not do: nopCommerce's words, and the texts of sections, presets and promo card.

## Change words

You can change every word of the theme, in English too:

1. Open **Configuration → Languages** and choose **Edit** beside the language.
2. Open the part **String resources**.
3. Enter the word you see in the shop under **Value** and search. The names of our words begin with `EShopping.`
4. Choose **Edit** in the row, change the value and save it.

- Keep places such as `{0}`. The shop puts a number or a name there.
- An update keeps the words you changed. Words that you did not change get the wording of the new version.
- If you put our English text into another language on purpose, an update translates it again. Change one letter, and it stays.

## Translate into another language

For a language without a translation, such as Czech, the shop shows eShopping's words in English. Change them one by one as above. For a whole translation:

1. Open the English language and choose **Export resources** for a file with all words.
2. Translate the values whose names begin with `EShopping.`, and delete the others.
3. Open your language and choose **Import resources**.

Keep a copy of your file. eShopping treats these words as yours and does not change them in an update.

## Right to left

When **Right-to-left** is on for a language, the page is mirrored: the logo and menu begin at the right, the cart drawer opens from the other side, arrows point the
other way. Coupon codes keep their direction.

Look at these yourself, because eShopping cannot mirror them:

- Pictures with text in them, and pictures that point in one direction
- Your own texts with a fixed alignment from the editor
- Pages of other plugins

## Tips

- With several stores, you can offer a language in only some of them, with **Limited to stores**. See [Several stores](/multi-store/#texts-and-languages).
- Translate at least the home page, the menu, the shipping and warranty texts and your legal pages before you publish a language.
- Long words take more space. Look at the shop on a phone, German and Polish above all.
