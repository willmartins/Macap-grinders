# Modules

Page sections share one name in code and in Sanity Studio. They are rendered by `src/components/modules/page-builder.tsx`.

| Name | Component file | Sanity schema type | Where used | Description |
| --- | --- | --- | --- | --- |
| heroBanner | src/components/modules/page-builder.tsx | heroBanner | Home, journeys, about, knowledge | A photograph, large headline, short line, up to two links. Layout sets whether the words sit beside the photograph or over it, the second giving a full-height opening. On the front page the first hero opens full height under the see-through header. |
| choiceCards | src/components/site/bleed-hero.tsx (ChoiceCards) | choiceCards (Studio: Choice cards) | Home | Two cards side by side, each a photograph, a title, one line, a button label and a page link. The whole card is the link, and the first button is the main one. On the front page they sit under the hero and send visitors to the home or the professional grinders. A front page still built the old way, with hero links to both audience pages and no choice cards, keeps the old two-door hero. |
| richText | src/components/modules/page-builder.tsx | richText | About, legal, any page | Heading plus portable text. |
| imageText | src/components/modules/page-builder.tsx | imageText | About | Full-width photograph beside a short explanation and an optional link. |
| grinderGrid | src/components/modules/page-builder.tsx | grinderGrid | Home, audience pages, collections, related models | A grid of grinder cards. Each card is one link. |
| collectionCarousel | src/components/modules/page-builder.tsx | collectionCarousel | Audience pages | A sideways list of collections. |
| rangeGrid | src/components/modules/page-builder.tsx | rangeGrid | Home grinders and Professional grinders only, required | The page audience's ranges as cards, then its collections. Filled from the ranges, so it has no list to pick. |
| collectionModels | src/components/modules/page-builder.tsx | collectionModels | Collections only, required | The collection's grinders as cards, in the collection's order. |
| featureList | src/components/modules/page-builder.tsx | featureList | Journeys, collections, about | Three or more short points, such as brew, burr and noise. Ground sets the colour behind it, named as the icon cards name theirs. |
| featuredGrinder | src/components/grinders/featured-grinder.tsx | featuredGrinder | Home | One grinder on the dark ground: an optional film, its photograph, copy, its figures and the way through to its range. The grinder is a reference. |
| immersiveBand | src/components/site/immersive-band.tsx | immersiveBand (Studio: Photo band) | Home, journeys, about, knowledge | A full-width photograph that darkens into black, a centred heading and line with one optional button, then a swipeable row of two to eight cards over the black. A card is a photograph, or a short silent video loop with the photograph as its poster. Home shows sample content from `src/lib/content/home-band.ts` until the page has its own. |
| distributorLocator | src/components/modules/page-builder.tsx | distributorLocator | Home, about | Two columns: a drawn map of the world and the way to a distributor. The map plots nothing, so it claims no coverage. |
| specTable | src/components/modules/page-builder.tsx | specTable | Any page section | A real HTML specification table for one grinder. |
| comparisonTable | src/components/modules/page-builder.tsx | comparisonTable | Journeys | Side-by-side specifications and plain-language differences. |
| faqAccordion | src/components/modules/page-builder.tsx | faqAccordion | Journeys, grinders, articles | Questions and answers, using disclosure elements. |
| ctaBanner | src/components/modules/page-builder.tsx | ctaBanner | Home, journeys, about | A next step, such as compare or contact. |
| videoEmbed | src/components/modules/page-builder.tsx | videoEmbed | Any page section | A YouTube film. Other addresses are shown as links. |
| kbPostGrid | src/components/modules/page-builder.tsx | kbPostGrid | Home, journeys, knowledge | A short list of knowledge articles. |
| quote | src/components/modules/page-builder.tsx | quote | Any page section | A short quotation with an attribution. |
| contactBlock | src/components/modules/page-builder.tsx | contactBlock | Contact | The enquiry form, inline. Offered on the contact page alone. Another page points here with a ctaBanner instead. |

Document types that are not page sections: `siteSettings`, `homePage`, `aboutPage`, `contactPage`, `knowledgeHubPage`, `grindersIndexPage`, `journeyPage` (Audience page), `grinderGroup` (Range), `grinder`, `grinderCollection`, `author`, `kbTopic`, `kbPost`, `legalPage`, `redirect`, `distributor`, `comparisonConcept`, `modelComparison`. Shared objects: `seo`, `link`, `faq`, `blockContent`, `grinderSpecs`, `comparisonProfile`.

## Site structure

Addresses are built in `src/lib/paths.ts`. Do not write a grinder, range or collection address by hand.

| Address | Page | Content | Layout |
| --- | --- | --- | --- |
| `/distributors` | Distributors | `distributor` documents | Fixed: a header with the drawn map, then every active partner by country. Name, countries and website only. |
| `/dealers` | Become a dealer | `dealersPage` singleton | Fixed: hero, why partner, hero commercial grinders, dealer pack form. `/become-a-dealer` redirects here. |
| `/grinders` | Grinders index | `grindersIndexPage` | Two doors to the audience pages, every range by audience, every model with filters. |
| `/grinders/home` | Home grinders | `journeyPage` with slug `home-grinders` | Page builder. A `rangeGrid` is required. |
| `/grinders/professional` | Professional grinders | `journeyPage` with slug `professional` | Page builder. A `rangeGrid` is required. |
| `/grinders/<range>` | Range, such as Supra | `grinderGroup` | Fixed: header, models, about the range, feature cards, collections, a closer look, the lifestyle band, the enquiry and questions, other ranges. Empty parts are left out. |
| `/grinders/<collection>` | Collection, such as G Series | `grinderCollection` | Page builder. A `collectionModels` section is required. |
| `/grinders/<range>/<model>` | Grinder | `grinder` | Fixed. |

A range page closes with three rows before the other ranges. "A closer look" is one picture beside a longer piece, written in the range's `detail` field; without text and without a picture the row is left out. The lifestyle band is one wide photograph of the range in use, with a title and a short piece under it, written in the range's `lifestyle` field; without a picture or without a title the band is left out. The enquiry and questions row is one dark ground: the enquiry on the left, and up to three questions on the right drawn from the range's own models in `src/lib/faqs.ts`. They are not written in Studio.

A grinder belongs to exactly one range, and its address sits under that range. A grinder can be in any number of collections. A collection is a landing page about something models share, such as a technology, and can span ranges and audiences.

Ranges and collections share `/grinders/<slug>`. Studio keeps their slugs unique across both and keeps `home` and `professional` free. If a clash reaches the site anyway, the range wins.

A range's or collection's audience (Home, Professional or Both) sets which audience page lists it. It does not change its address.

Old addresses redirect in `src/proxy.ts`: `/home-grinders`, `/professional`, `/collections/<slug>` and `/grinders/<model>`. The old-site table in `src/lib/redirects/legacy.ts` points straight at the new addresses.

Primary navigation: Home grinders, Professional grinders, then Knowledge and About, then the Contact button. The logo links to `/`.

## Model and range logos

A range or a model can carry its own wordmark in a `logo` field. When it is set, the hero draws the wordmark in place of the typeset title. The heading stays one `h1` with the name as its text, so search and a screen reader still read the name, and the image is decorative with an empty `alt`. Without a logo the typeset title is drawn as before.

The wordmarks are SVG. Sanity does not transform an SVG, so they are served straight from the asset URL with a plain `img`, not `next/image`. They are one near-black colour, so on the model hero's dark ground the mark is drawn white with `brightness-0 invert`. The range header is white, and the mark is drawn as it is.

## Studio

The Studio is at `/studio`, configured in `sanity.config.ts`. Its left-hand list is built in `src/sanity/structure.ts`. Every document type is placed there by hand, and the catch-all at the end of the list adds anything that is not. A type named twice breaks the whole structure, so `placedTypes` holds the ones already placed.

Assets are managed with `sanity-plugin-media`, under Media in the Studio navigation. It lists every image and file already uploaded to the project, with tags, search and replace, and it is offered as a source when an editor picks an image. It is not Sanity's own Media Library, which is a paid add-on on an Enterprise plan and is not enabled for this project.

## Design system

`/design-system` is the internal reference for the agreed parts of the site: colour, type, spacing, surfaces, buttons and links, and voice. It is `noindex`, and it is not in the sitemap or the navigation. Its examples render the real styles, so it cannot drift from the site. Sample text on that page is labelled. A part is added once it is settled.

Colours are named for what they look like: `black`, `off-black`, `grey`, `silver`, `light-grey`, `white`, `sand`, `dark-sand`, `yellow`. They are set once in `src/app/globals.css` and used as Tailwind names, such as `bg-yellow` or `text-grey`, or as `var(--yellow)` in CSS. There are no role names such as `fg` or `muted`.

Special colours sit outside that palette: `sky`, `emerald` and `violet`, each with a `light-` fill and a `dark-` text tone. They are for special circumstances and for tools and apps, such as telling models apart in the compare tool. Do not use them in general page design.

Type sizes sit on one scale that starts from the 15px body size: a minor third (1.2) on a phone and a perfect fourth (1.333) on a desktop, set as `--type-0` to `--type-7` in `src/app/globals.css`. Display is step 7, Heading 1 step 5, Heading 2 step 4, Heading 3 step 2, Lead step 1 and Body step 0. Steps 3 and 6 are spare. The type classes sit in Tailwind's components layer, so a utility on the same element wins, such as `type-body font-semibold`. Navigation, mono and eyebrow are fixed label sizes off the scale. A new size takes a spare step. Do not set a font size by hand.

Buttons use `.btn`, with `.btn-secondary`, `.btn-on-photo` and `.btn-yellow`. An icon is an `svg` inside the button, from `src/components/site/icons.tsx`. `.btn-no-arrow` removes the arrow when a trailing icon takes its place. A text link that stands on its own can add `.link-underline`.

Shared components that are not yet on that page: `SectionHeader` (src/components/site/section-header.tsx), `FeatureCard` (src/components/site/feature-card.tsx, three versions chosen by the content: image, icon on a colour ground, or text only), `FaqList` (src/components/grinders/faq-list.tsx, light or dark).

## Enquiries

The form lives in `src/components/contact/contact-form.tsx`. The contact page shows it inline and has no product field. A grinder page uses `Enquire` (`src/components/contact/enquire.tsx`): Enquire is the primary action, Compare stays secondary. Enquire opens the same form in a native dialog. Escape closes it, focus stays inside while it is open, and focus returns to Enquire. On a phone the dialog is a full-screen sheet. Without JavaScript, Enquire is a link to `/contact?grinder=<slug>`. That page shows the grinder and submits its slug. There is no product picker.

Fields, in order: what you do, country, a distributor note when one applies, message, name, email, phone, mailing list, then Send. The contact block also lists the email, phone and address from site settings, and three steps on what happens next. The country control is a combobox. United Kingdom is listed first. Typing filters the list.

A distributor is a Sanity document (`distributor`), edited under Distributors. Macap adds the partners. The production list stays empty until they do. The document fields are `name`, `countries` (ISO codes, such as `GB`), `enquiryEmail`, optional `website`, `isPrimary`, `active`, and an optional internal `note`. The note is not queried. The browser only receives the partner's name, and only when the role is Cafe, Roastery / coffee supplier or Home barista and the country matches an active partner. If several match, the primary one is used. The note says the message will be shared, with an unchecked box "Only send my message to Macap". Equipment supplier / distributor and Other never see the note. The enquiry email is read on the server when the form is sent. Nothing is imported. A clearly labelled example partner for the United Kingdom exists only in the development fixture (`src/server/distributors.ts`). It is used only when `NODE_ENV` is `development` and Studio has no active partners.

The dealer pack form lives in `src/components/dealers/dealer-enquiry-form.tsx` on `/dealers`, and posts to `POST /api/dealer-enquiry`. With JavaScript it is three steps: About you (name, work email, country), Your business (company, optional website, sales channels), then Your market (optional notes, the potential-dealers opt-in, and send). Next checks the current step. Back returns to a step already reached. Without JavaScript every field is on one form. The same honeypot, rate limit, Turnstile check and Resend delivery as the contact form apply. The lead is labelled as a Dealer Information Pack request and stays with Macap. When `dealersPage.dealerPackPdf` is published, the confirmation offers that PDF. Otherwise it confirms the request and says the pack will be sent once it is ready. The page also reuses the Photo band (`immersiveBand`) and lists up to five grinders in `featuredGrinders`.

Mail goes to `CONTACT_TO_EMAIL` with the sender name, the role, country, grinder, and whether the sender kept the message with Macap. When a partner matches and the box is unchecked, a separate email goes to that partner, with the enquirer as reply-to and Macap copied by `CONTACT_DISTRIBUTOR_COPY` (`cc` or `bcc`). The enquirer gets a short confirmation. A mailing-list opt-in is not sent to a provider. Consent (time and page) is recorded in the Macap email, the subject says "Mailing list sign-up", and the body starts with that block. `src/server/mailing-list.ts` holds the provider slot for later. Enquiries are not stored in Sanity. A sent enquiry fires `generate_lead` (role, country, grinder) through Vercel Analytics, and through GA4 only after analytics consent.

## Text links

Standalone text links use `TextLink` from `src/components/site/text-link.tsx`. The same rule is in `AGENTS.md`.

The arrow is the button glyph (`→`), hidden from assistive technology, kept on the same line as the last word, and nudged slightly on hover and keyboard focus. Reduced motion turns the nudge off. An `http` or `https` address uses a north-east arrow (`↗`) and opens in a new tab. `mailto` and `tel` keep the horizontal arrow.

Use it for view-all and read-more lines, collection links, knowledge links, compare links, footer links, legal links, contact links, and links inside portable text.

Leave these without `TextLink`: buttons (`.btn` already has an arrow), the header navigation, the logo, breadcrumbs, the skip link, and a grinder card. The card is one link and already shows `View model` with the arrow.

## Grinder cards

`GrinderCardView` in `src/components/grinders/grinder-card.tsx` is the shared card for the catalogue, collections, ranges, audience pages, related models, and knowledge articles. `RangeCardView` and `CollectionCardView` in `src/components/grinders/range-card.tsx` use the same frame, plinth and foot, with `View range` and `View collection`. A range's own picture is a photograph and fills the plinth. Without one, the first current model's cut-out stands in. `ArticleCardView` in `src/components/knowledge/article-card.tsx` is the same card for a knowledge article: its photograph, the topic and date, the title, the excerpt and `Read article`. The knowledge hub, topic pages and the end of each article use it.

The whole card is one link to the model. There is no second link inside it. The photograph sits on a neutral plinth inside a hairline frame. The footer shows the line, the model name, up to two figures from that grinder (burr size, then motor power, or grind type when the motor is not set), and `View model` with the button arrow. That arrow is the card's arrow.

On a pointer that can hover, the border and surface change, the photograph scales slightly inside the plinth, and the arrow nudges. Keyboard focus uses the same arrow nudge and the yellow focus ring. Reduced motion turns the scale and the nudge off. On a touch screen the frame, plinth, and `View model` are enough to show that the card is clickable.

Cards stretch to one height in a grid and in a mobile swipe row. A missing figure is left out. Nothing is invented.

## Knowledge articles

An article page opens with the answer-first introduction under "In short", then the author and date. A body with three or more Heading 2 sections gets a contents list: beside the text on a wide screen, and a closed list above it on a narrow one. Heading 2 has an anchor from its text. Consecutive images in the body sit side by side, up to three. The page ends with questions, related grinders and up to three more articles from the same topic.

Body headings: Heading 2 for a section, Heading 3 for a step or a sub-point. Do not set a heading as a bold paragraph.

## Grinder questions

`grinder.faqs` is an array of `faq` (question and answer), edited on the grinder document. Maximum six. The product page renders them in an accordion and adds FAQPage JSON-LD for the questions that are shown.

## Compare

The compare page and the compare block on a grinder page show at most three models. The block uses the same set as its compare link. Discontinued models are left out of the suggestions. A model with no siblings and no related grinders is compared with other current models for the same audience.

Difference notes come from `src/lib/compare.ts`, in this order:

1. A published `modelComparison` whose grinders are exactly the selected set.
2. Each grinder's `comparisonProfile`, plus a `comparisonConcept` when the selected models differ on that topic.
3. The specification differences, from each model's own figures.

Empty fields and missing documents leave the notes on the specifications. The site does not fill in product advice.

If the array is empty, the page builds up to three questions from that grinder's own fields: burr type and diameter, grind adjustment, and home or professional use with output or hopper when those figures exist. A question is left out when the figure is missing. Nothing is invented.

## Spacing and alignment

Check every template at 375, 768, 1280 and 1440.

- Section padding uses `--space-tight`, `--space-standard` or `--space-hero`. Inner gaps use `--gap-inner`. Blocks use `--gap-block`.
- `.frame` and `--frame-inset` are the same inset: 1.25rem below 768, and 2rem from 768 until the 90rem cap, then half the leftover. Header, footer and page text share that left edge.
- A split chapter uses the same inset. Text on the left lines up with the header. Text on the right ends on the header's right edge. The photograph can run to the edge of its half.
- Body copy stays under 80 characters. Headlines can be larger and shorter.
- Grinder cards use `--gap-inner`. Collection rows use `--gap-block`.
- A phone swipe row is inset by `--frame-inset`, with a gap, and the next card peeks. The text inside that row does not add a second inset.
- The logo clear space in the header stays as set. Arrows sit on the same line as the last word, and nudge only on hover or focus. Reduced motion keeps them still.
