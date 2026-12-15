# Galley

Galley is a free storefront theme for **Wave**, the Swell storefront app with a visual editor and an AI agent. It is warm: a soft serif on cream, terracotta and deep green, with the facts food shoppers look for beside the photos. It suits coffee roasters, bakeries and specialty food shops with a counter, pickup and regulars on subscriptions.

![Galley on a desktop screen](assets/preview.png)

- Listing copy (the Swell Theme Store page): [`DESCRIPTION.md`](DESCRIPTION.md)
- The installable theme app: [`app/`](app)

## Using it

1. Install Galley from the Swell Theme Store. It is free.
2. Customize it in the Wave editor: click any section or line of text to change it, set fonts, colors, spacing and Galley's own settings in the Theme tab, or ask the AI agent for a change in plain words.
3. Publish when it's ready. Until then every change stays a draft.

Galley reads the store's own Swell data (products and their attributes, such as Dietary, Tasting notes and Allergens, product tags, subscription plans, gift cards, categories, menus, the blog and store details), so set those up in the Swell dashboard first. Shoppers check out on Swell's hosted checkout, where they also choose pickup or delivery from the store's shipping services.

## What's inside

Galley changes the store's look and adds what a food shop needs: menus, subscriptions, pickup and food facts. Its own sections:

- `service_bar`: a slim row under the header: up to four short prompts with icons and links, and where the store ships
- `welcome_hero`: the home page opening: a heading, text, two links, up to three short facts and an optional round stamp, beside a rounded photo or over a full-width one; a drawn plate stands in until a photo is added
- `menu_board`: a counter menu: up to four named groups of products, two side by side on wide screens; each row has a round photo, the name, a dotted line to the price, the tasting line, diet tags, "Subscribe & save", "Pickup only" and a quick add
- `product_shelf`: products as cards or as a menu, with the line under the name, a reviews app's rating, diet tags and quick add; it can show only products sold by subscription; on category pages, the count, sort, filters and pages
- `category_intro`: a category's opening: the trail, its name, description and photo, and its subcategories as chips
- `product_overview`: the product page: photos beside a buy box of blocks
- `tasting_notes`: the product's facts from its attributes: flavor notes as chips, attributes such as Roast or Acidity as scales, and the rest as facts
- `subscription_plans`: a subscribe band: how it works beside a product's own subscription plans, each with its frequency, price and saving from Swell, bought in place
- `origin_story`: the merchant's story of a farm, a producer or the shop itself, with a photo, a quote and a few facts
- `recipe_feature`: the latest post large, optionally with products to buy for it beside it, and the next posts as small cards
- `gift_card_band`: the store's gift card drawn in its colors with the store's name and the card's amounts, and a link to choose one
- `locations`: the shops typed into the section, each with a photo, address, opening hours, phone, a note, directions and whether orders can be picked up there; with no shop, the store's phone and email
- `pickup_delivery`: pickup, local delivery and shipping side by side, with the store's order cutoff line; where the store ships comes from Swell
- `cookie_note`: the store's cookie banner as a paper card in a corner, with Accept all, Reject all and Customize, shown while the storefront's cookie banner setting is on

Its own blocks go in the product page's buy box, where the merchant can reorder, hide and add them: `tasting_line` (the tasting notes on one line), `diet_tags` (diet tags as chips), `pickup_note` (the order cutoff line, and "Pickup only" for products with the pickup tag), `goes_well` ("Goes well with": the product's up-sells, each with one-click add) and `food_facts` (ingredients and allergens in folds).

Its own templates are home, product, collection, cart, password and the cookie banner, plus About, Subscriptions and Visit page layouts; its own Header group holds the announcement bar, the header and the pickup and delivery bar, and its own Footer group holds the footer with an email sign-up. Its theme settings (`theme/config/settings_content.json`) cover: the cards' and menu rows' second photo on hover, quick add and Subscribe and save line; the attributes that hold diet tags and tasting notes; the product page's quantity box; the pickup-only tag and the order cutoff line; a sticky header; what happens after adding to the cart; Powered by Swell. Its colors, fonts and style choices are in `theme/config/settings.json`.

## How it's built

Galley is built on Swell's shared theme core, like every Wave theme. The core provides the sections every theme has (header, footer, cart, account, search, blog, policies and the rest) and Store text, and every theme must show a Header and a Footer group on every page; Galley adds its own sections, templates, settings and design over it. `app/` is the assembled theme, built from the core and the files here; change Galley's own files and rebuild it, never edit `app/` by hand.

How a section is written, the repository layout and how a theme is assembled are the same for every theme on the core: see the README of [Tide](https://github.com/swellstores/wave-tide-theme), Swell's first free theme.

## License

Galley is open source under the MIT license (`LICENSE`).
