@AGENTS.md

# Revelrita

Marketing site for Revelrita, Helen's mobile bar cart business in Cardiff, CA (revelrita.com).
Next.js 16 App Router + Tailwind v4, deployed on Vercel. Every marketing page is static except the
inquiry form's server action. Helen's admin (proposals at `/admin`, her event log at `/admin/events`)
and client proposals (`/proposal/<id>`) render per request.

This site was converted from a single-file HTML design (`_source/revelrita-site.html`, gitignored,
not deployed). The design must stay visually identical to it: when in doubt, match the original.

## Commands

- `npm run dev` for local dev on http://localhost:3000
- `npm run build` for a production build (also type-checks)
- `npm run lint` runs ESLint

Run `npm run build && npm run lint` before committing.

## Workflow

Helen wants speed over ceremony: **commit and push straight to `main`**, without branches or pull
requests, unless she asks for one. Few people visit the site and only she uses the admin, so the
risk of a bug going out is low. Pushing to `main` is a release (see Deploying), so still run the
build and lint first. A change that fails to build never goes live: Vercel keeps the last good
deploy. A bug that builds does go live.

## Layout

- `app/(site)/` is the marketing site: its root layout (`app/(site)/layout.tsx`, nav + footer) and
  one folder per page: `/` (home), `/events`, `/cart`, `/behind-the-bar`, `/packages`, `/calculator`,
  `/gallery`, `/press`, `/faq`, `/book`. Each page sets its own `metadata` (title uses the
  `"%s | Revelrita"` template from `app/(site)/layout.tsx`).
- `app/(proposals)/` is a second root layout for `/admin` and `/proposal`, see "Proposals" below.
  Navigating between the two groups is a full page load; that's expected.
- `app/actions.ts` is the `sendInquiry` server action behind every "Check your date" form.
- `/behind-the-bar` is **Revelrita: Behind the Bar**, Helen's in-home service: no trailer, her
  behind the client's own bar, craft cocktails made to order (never batched) in real glassware. Keep
  cart photos (and drinks in cups) off that page. Its header photo is Helen's own (a martini and an
  old fashioned in real glass, `martiniOldFashionedCheers`).
  Its copy is about special nights people will remember, never ordinary ones: each drink designed for
  the occasion, every detail considered, the best drink the guests have had. Plain and confident,
  never sentimental (Helen finds lines like "the margarita from your honeymoon" cheesy). Short plain
  sentences with few commas (comma lists read as AI-written to her), and no "real glass, never
  plastic". Original wording only, never another bar's. It's for groups of 15 or fewer (special
  occasions, dinner parties, intimate nights in); bigger parties are pointed to the cart.
  Its "A look behind the bar" gallery (`PhotoCarousel`) is the cocktail photos Helen picked: add more
  to its `photos` list. The home page has a deep blue Behind the Bar section (`#behind-the-bar`, after `#cart`) linking to it,
  and `/cart` and `/packages` each have a one-line "Hosting ... at home?" link to it.
  Helen likes the voice of an intimate neighborhood cocktail bar: classy, warm, unhurried.
- `components/` holds shared pieces: `Nav` (sticky nav + full-screen menu), `Footer`,
  `ReviewCarousel` / `ReviewCards` / `Stars`, `InquiryForm` (`variant="home" | "book" | "behind"`),
  `DatePicker` (the form's calendar, with a "several possible dates" mode), `PressCards`, `JsonLd`, `HeroSlides`,
  `DrinkCalculator`, `ContactLinks`, `RevealObserver`, `PhotoCarousel` (a swipeable photo strip with
  arrows, on `/behind-the-bar`).
- `lib/site.ts` has contact details, the page list (drives the menu), and `delay()`.
- `lib/reviews.ts` has every review. Add new ones here and both review sections pick them up.
- `lib/press.ts` has every article/interview featuring Revelrita (newest first). `PressCards` renders
  them on `/press` and in the home page "In the press" section (`#press`).
- `lib/images.ts` re-exports every photo in `public/images/` as a static import.
- `lib/addons.ts` has every add-on with its standard price: the Packages page lists them, and every
  new proposal offers them (see "Proposals").

## Styling rules

- Her CSS lives in `app/(site)/globals.css` inside `@layer components`, copied from the original
  unchanged (lines marked `port:` are the only edits). The class names (`.btn`, `.pad`, `.wrap`,
  `.duo`, `.steps`, `.card`, `.eyebrow`, `.lede`, `h2.big`, ...) are the design system. Reuse them.
- Tailwind is imported **without preflight** on purpose, so browser defaults match the original.
  Don't switch to a plain `@import "tailwindcss"`, because the reset would shift spacing and headings.
- Use Tailwind utilities for one-off tweaks (what used to be inline `style=""`), e.g.
  `mt-[14px]`, `text-muted`, `bg-sky`. Utilities override the component layer.
- Colors: only her palette exists as Tailwind colors: `cream ink deep orange ember peach blush sky
  muted paper white`. They map to the CSS variables in `:root`, so change a color there, once.
- Fonts: Bricolage Grotesque (`font-sans`, headings/UI), Newsreader (`font-serif`, body),
  Instrument Serif (`font-fancy`, the italic accents in headlines). They load through the Google
  Fonts `<link>` in `app/(site)/layout.tsx`, exactly as in the original. Don't swap to `next/font`
  without comparing side by side: the original only loads weights 400/600/800, so CSS `700`
  renders as 800, and a variable font would change that.

## SEO

- Each page's `metadata` sets `alternates: { canonical: "/route" }`. Add one to every new page.
- `app/sitemap.ts` lists every entry in `pages` (`lib/site.ts`); `app/robots.ts` allows all and points to it.
- `lib/schema.ts` is the schema.org `LocalBusiness` JSON-LD rendered on every page (via `JsonLd` in the
  root layout). It pulls contact details from `lib/site.ts` and articles from `lib/press.ts`.
- `/faq` also renders `FAQPage` JSON-LD from its `faqs` list. Answers that contain JSX need a plain `text`.
- `/behind-the-bar` should rank for "private bartender", "craft cocktails at home" and "cocktail
  catering" in San Diego: its `<title>` and description lead with those words, it renders a `Service`
  JSON-LD (provider: the business's `@id`), and the FAQ's "Can you bartend a private party at home?"
  links to it. Keep those phrases in its title, description and visible copy when editing it.

## Images

- Put new photos in `public/images/` (kebab-case), export them from `lib/images.ts`, and render
  them with `next/image` using the static import (gives real width/height). Always pass a `sizes`
  that matches the CSS layout, or phones will download desktop-sized files.
- Use `preload` (not the deprecated `priority`) only for the above-the-fold hero image and logo.

## Motion

- Add `className="reveal"` to fade an element up on scroll. Stagger siblings with
  `style={delay(110)}` (sets the `--d` CSS variable). `RevealObserver` in the layout handles it,
  including after client-side navigation.

## Inquiry emails

Both forms call `sendInquiry` (`app/actions.ts`), which posts to the Resend REST API (no SDK).
The visitor gets a branded HTML confirmation (`lib/inquiry-email.ts`: thank-you note plus a copy of
their answers) from `fun@revelrita.com`. Helen gets the same email as a separate message from
`website@revelrita.com` (reply-to the visitor, with a note on top). It is not a BCC on purpose: Gmail
files mail "from" your own address under Sent, so a BCC from fun@ never reaches the fun@ inbox.
If the visitor's confirmation fails, Helen's copy says so.
The email logo is `public/email/logo.png`, loaded from `https://revelrita.com/email/logo.png`.

revelrita.com must be verified in Resend (Domains, DNS records at the domain host). Resend refuses to
send to anyone but the account owner until it is.

Env vars (see `.env.example`; set them in Vercel for Production and Preview):
- `RESEND_API_KEY` (required). Without it the form shows a friendly error and logs the inquiry.
- `INQUIRY_FROM` (optional, default `Revelrita <fun@revelrita.com>`): the visitor's confirmation.
- `INQUIRY_TO` (optional, default `fun@revelrita.com`): where Helen's copy goes.
- `INQUIRY_NOTIFY_FROM` (optional, default `Revelrita website <website@revelrita.com>`): Helen's copy.
- `ADMIN_PASSWORD` (required for `/admin`): the password Helen logs in with. Changing it logs everyone out.
- `KV_REST_API_URL` + `KV_REST_API_TOKEN` (required for proposals): set automatically when Upstash for
  Redis is connected in Vercel (Storage tab). `UPSTASH_REDIS_REST_URL` / `_TOKEN` also work. Without
  them, inquiries still email as before but no drafts are saved.

Sending a proposal also goes through Resend, from `INQUIRY_FROM`. Helen's copy is a separate email to
`INQUIRY_TO` from `INQUIRY_NOTIFY_FROM` (reply-to the client, note on top), for the same BCC reason.

The Behind the Bar form (`variant="behind"`) sends `service=behind-the-bar`: its answers start with a
"Service" row, Helen's subject says "New Behind the Bar inquiry", it asks "What do you love to drink?"
(`favorites`) instead of the package question, and its draft proposal (`contentFromInquiry`) has no
cart: `behindTheBarIncluded`, a "Behind the Bar, in-home craft cocktails" price line, no beer and wine
on the mock-up menu, no cart photo, and the cart/batching lines of What's in the number reworded.

The form has a hidden `company` honeypot field. If a bot fills it, the action returns success without sending.

## Proposals (`/admin`)

A port of Helen's "Revelrita proposal builder" Claude artifact. It isn't linked from the site.
- Every inquiry (`sendInquiry`) also saves a **draft** proposal, prefilled from the form
  (`contentFromInquiry` in `lib/proposals.ts`), and Helen's notification email links to it. The
  visitor is never sent anything about it. If saving fails, the inquiry emails still go out.
- Inquiry drafts get a mock-up menu from `lib/menu.ts` (deterministic, no AI). The occasion (birthday
  with its age, wedding, shower, holiday, work party...) picks a theme: the menu's title ("Cassie
  Turns Thirty-Five") and the drink names ("Make-a-Wish Watermelon Marg"). The season of their date
  picks the flavors. Cocktail packages get Helen's three signatures, a seasonal marg, a bourbon drink
  and the Stoli Olli (`STOLI`, her classic: vodka soaked with pineapple for two weeks), plus a zero
  proof drink, beer and wine. Add themes or retune flavors there. Drafts whose menu is still an
  untouched one from the first generator (`isOldMockUp`) get a themed one when read; sent ones keep
  theirs. The builder's "Make a fresh one from their inquiry" (`menuFor`) rebuilds any proposal's.
  The event type "wedding" is the default, so it never makes a menu wedding-themed on its own.
- **Every proposal shows every section.** `withAllSections` (`lib/proposals.ts`, applied whenever a
  proposal is read) fills an empty quote (Grace Kelly's review), menu (built from the inquiry, or the
  event type and date) or price list (a "Bar cart and two bartenders" line, shown as "TBD" until
  priced). The numbers slide (pricing, "What's in the number", the alcohol) shows if any of it has
  content. The first slide always shows the party's Time: a blank one takes the inquiry's
  "Event time", and shows "TBD" if there's none. It's "Drinkware", never "Glassware".
- **Add ons.** New proposals offer every add-on in `lib/addons.ts` (an "Add ons" card in the builder:
  label, price, note per line), at Helen's prices, shown exactly as she wrote them ("$1.75 per cube",
  "$35 per 40 drinks", "$3 per guest"); never multiply them out. A plain number ("200") also adds to
  the client's running total. The custom menu is included, never an add-on: What's included ends
  with "Custom menu printed and framed" for cocktail and mocktail packages (`contentFromInquiry`
  leaves it off beer and wine). When the standard
  add-ons change, bump `ADD_ONS_VERSION` and teach `migrateAddOns` (`lib/proposals.ts`) the change:
  older proposals are brought up to date once when read (prices she typed stay), and the version is
  stamped on their next save, so lines she removes afterwards stay removed.
- **Standard wording** for What's included (`standardIncluded`) and What's in the number is Helen's.
  When she changes it, add the old version to `withCurrentWording` (`lib/proposals.ts`, applied on
  read in `lib/proposal-store.ts`): every proposal, sent ones too (her call), then gets the new
  wording wherever it still has the old standard list or line word for word. Her own edits stay. The client's page shows them on a "Make it yours" slide after the
  numbers (`components/proposal/AddOnsSlide.tsx`): they tick rows, see a running total, and **Send my
  picks** (`sendPicks` in `app/(proposals)/proposal/actions.ts`, callable by anyone with the link, so it
  only keeps add-ons the proposal offers). Picks are saved on the proposal (`picks`, outside `content`
  so the builder's saves keep them) and emailed to Helen from `INQUIRY_NOTIFY_FROM`; the builder shows
  them. Proposals saved before add-ons existed get none (`normalizeContent`), so a sent one doesn't
  change in front of its client; the builder offers "Use my standard add-ons".
- **Proposal, then agreement.** The proposal sells; the agreement (the contract) comes once they say
  yes. The proposal has no terms: its What's next slide ends with **We want to book!**
  (`components/proposal/BookingCta.tsx`, `requestBooking`), which saves `bookingRequest` and emails
  Helen. She finalizes the details and hits **Send the agreement** in the builder's Agreement card
  (`sendAgreement` in `app/(proposals)/admin/actions.ts`, or "Copy the link instead"): that sets
  `agreementSentAt`, emails the client a link to `/proposal/<id>/agreement`, and their proposal gets a
  ribbon and button to it. Before that, the agreement page 404s for everyone but Helen (preview bar).
- **The agreement page** (`components/proposal/AgreementView.tsx`, the `.agr*` / `.agree*` rules: the
  admin's hero and cream cards, set like a document): the event, what's included, the add-ons (they
  tick more, the total follows), the numbers, the alcohol, the proposal's `terms` ("Key terms",
  "title | sentence" per line, `STANDARD_TERMS` by default, "Use my standard terms" in the builder),
  then `FINE_PRINT` (`lib/proposals.ts`, the same for everyone, with the legal clauses), and the
  signatures. **Sign and book** (`signProposal` in `app/(proposals)/proposal/actions.ts`) only works on
  a sent agreement, once. It saves `signature` (outside `content`, like `picks`): name, time, IP,
  browser, and a copy of the content, the add-ons they signed for and the fine print, because edits
  after sending show live. The signed page shows that copy. Helen gets an email from
  `INQUIRY_NOTIFY_FROM`, the client a copy from `INQUIRY_FROM`.
- **Changes after signing.** On the signed agreement, clients can add any offered add-on they don't
  have yet, and/or write a note (`amendBooking`). Each is kept, dated, in `amendments`, shown on the
  agreement and in the builder; Helen and the client get emails; priced add-ons join the event's fee
  in the event log (`amendedEvent`). Removing something isn't self-serve: they write a note.
- `/admin` lists Drafts, Sent (pill "Wants to book" once they tap it), Agreements out, Booked.
  Signing adds the party to the event log (`bookedEvent` in `lib/events.ts`, id `p-<proposal id>`,
  added only if it isn't there yet): the date from the proposal's Date (`isoDateIn`, needs a year),
  type, venue, guests, and as the fee the service total plus the priced add-ons they signed for.
  Helen adds tips, supplies and bartenders after.
- In the Preview (and Helen's view of a draft's `/proposal/<id>`), the "Back to editor" bar
  (`components/proposal/PreviewBar.tsx`, the `.pbar` rules) is sticky, and those views don't snap,
  because the slides' scroll-snap would otherwise scroll it out of reach. It's styled like the
  editor's bottom bar and lines up with the slides.
- The forms' Start/End time fill a draft's Time ("5:00 to 9:00 PM") and Service window ("4 hours"),
  via `timeRange` / `hoursBetween` in `lib/dates.ts`. Proposals are read back through
  `normalizeContent`, so ones saved before a field existed get it blank instead of missing.
- `/admin` lists drafts and sent proposals (password: `ADMIN_PASSWORD`, `lib/admin-auth.ts`).
  `/admin/<id>` is the builder (`components/proposal/ProposalBuilder.tsx`): the artifact's form,
  saving as Helen types. **Send to client** emails the client a link (`lib/proposal-email.ts`), marks
  it sent and shows a "Sent!" confirmation. Or "Mark it sent and copy the link" if she'd rather text it.
- **Share link** (`components/proposal/ShareLinkButton.tsx`, in the editor's bottom bar and the preview
  bar) hands over just the client link: the share sheet on phones, the clipboard on computers. On a
  draft it also marks it sent, so the link opens. It starts the share/copy before awaiting anything,
  because Safari refuses both once the tap is over. `/proposal/<id>` has Open Graph tags (title,
  description, the cart photo), so a pasted link previews as the proposal, not the page's first text.
- `/proposal/<id>` is what the client sees (`components/proposal/ProposalView.tsx`, a port of the
  artifact's `render()`). Drafts 404 unless Helen is logged in. Once sent, it looks the same for her
  as for the client (no bar), so she can pass the link around. Edits after sending show up live. The
  editor's header shows the link in a box to copy, with an Open button.
- Styling: `app/(proposals)/proposal.css` is the artifact's stylesheet, unchanged, with site-only
  additions at the bottom. Its class names clash with `globals.css`, which is why it has its own root
  layout. Fonts are the artifact's (Fraunces, DM Sans). The client's page (and the builder's Preview)
  must keep looking like the artifact, except the client quote slide, which Helen asked to have
  restyled (big quote mark, large italic, stars, name; the `.quote-slide` rules at the bottom of
  `proposal.css`), and the add-ons slide, which is new (the `.addon*` rules, in the artifact's look). The list, login and editor have their own look (the `.a*` and
  `.e*` classes at the bottom): the proposal hero's gradient and cream cards.
- Photos: `public/images/proposal/` (the artifact's full-size copies), exported from `lib/images.ts`.
- Storage: one JSON value per proposal in Upstash Redis (`lib/proposal-store.ts` on top of `lib/redis.ts`,
  the REST API via fetch, no SDK). Admin server actions are in `app/(proposals)/admin/actions.ts`; each
  checks the login.

## Event log (`/admin/events`)

A port of Helen's "Revelrita event log" Claude artifact: every party with its fee, tips, supplies
bought and bartenders paid, plus the tally of dots, totals, revenue by month/year, by type, and a
bartenders table. The "Proposals / Events" tabs (`components/admin/AdminNav.tsx`) link the two.
- `components/events/EventLog.tsx` is the page (client), `lib/events.ts` the shared types and math,
  `lib/event-store.ts` the storage (`event:<id>` + an `events` sorted set, same Upstash database),
  `app/(proposals)/admin/events/actions.ts` the save / delete / import actions (each checks the login).
- The money (headline, totals, "Waiting on", charts, bartenders) counts parties that have happened
  (dated before today). Ones still coming up, like those booked by a signed proposal, are hollow dots
  in the tally and a "Coming up: $X booked" line, and join the totals the day after the party.
- Type colors (`kindColor` in `lib/events.ts`) were checked as a set for color-blind separation; keep
  them distinct if you change one. Text never takes a type's color; the type is always named next to it.
- "Import events from a file" takes the old artifact's events as JSON (`{ "events": [...] }`, with the
  artifact's ids, so a second import of the same file adds nothing). Her financial data never goes in
  the repo.

## Back bar (`/recipes`)

Helen's home bar inventory: a port of her "The Back Bar" Claude artifact (bottles and levels,
~100 classic specs checked against what she has, her own recipes, favorites, a party menu with
scaled specs and a prep list, shopping list, pairings). Not linked from the site, `noindex`.
- It opens on Drinks: a home of tiles (her favorites, ready now, her recipes, every drink, then each
  spirit and each style). Picking one sets `UI.picked` and shows the filtered list, with a back
  button to the tiles. No counts in the header; she didn't want them.
  Below the tiles, "Every drink" lists the whole book by spirit, A to Z, as even rows (`drow`: photo
  or glass icon, name, glass and ice, Ready/Need). The filtered list uses the same rows. A row opens
  the full card in a pop-up (`#dlg-drink`, `openDrink`, re-rendered by `renderAll`); tapping a photo
  shows it full screen (`#dlg-photo`).
- Tap a bottle to see its drinks: the home's "Your bottles" chips and each bottle's name (or its "In N
  ready drinks") on the Shelf call `showWith(key)`, which sets `UI.ing`. The list then filters with
  `usesKey` and groups into Ready to make / One buy away / Need a few more instead of by spirit.
- Glass and ice icons: `glassOf` reads the glass text, `iceOf` works out no ice / on ice / big cube /
  crushed / blended / hot from the method unless the recipe sets `ice` (the editor's Ice field).
  Icons are the static SVG paths in `ICON`.
- `SHELF_INBOX` (in `init`) adds items to her shelf from code, once, like `INBOX` does for recipes.
- "I always have the non-alcoholic stuff" (Shelf tab, `prefs.assumePantry`, on unless she turns it
  off): `haveSet` then counts every catalog item in `PANTRY_CATS` (syrups, fresh, mixers, pantry) as
  on hand unless she marked it Out, so only liquor (spirits, liqueurs, vermouth/wine, bitters) is
  checked against her bottles.
- It is one self-contained page, `public/recipes.html` (vanilla JS, its own CSS and Revelrita
  tokens, no Tailwind or `globals.css`), served at `/recipes` by a rewrite in `next.config.ts`.
  The ingredient catalog, recipe book (`RAW`), styles (`STY`) and flavor notes live in its script.
- Data: `app/api/bar/route.ts`. Anyone can GET; PUT needs the admin login (`isAdmin`), so the page
  is read-only until she logs in (its note links to `/admin/login?next=/recipes`; the login allows
  that one non-admin `next`). Sections `items`, `shopping`, `recipes`, `prefs` (favorites), `menu`,
  each one JSON value at `bar:<section>` in the same Upstash database. A section never saved yet
  falls back to `lib/bar/seed.json`, her data exported from the artifact at the move.
- Adding recipes for her from code: put them in `INBOX` in `public/recipes.html` (same shape as a
  saved recipe, a stable `id`). On her next logged-in visit each moves into her saved recipes,
  starred, and its id is kept in `prefs.imported`, so one she deletes never comes back. An `INBOX` entry
  with `noStar: true` moves in without the star. `WITHDRAWN` (in `init`) lists recipe ids that were
  added and then taken back at her request; they're removed from her saved recipes on load. Ask
  before adding recipes she only asked to see.
- Every card has **Edit recipe** once she's logged in. Editing a classic from the book saves her
  copy as a recipe with `overrides: <book id>`; `allRecipes()` shows it in the book version's place
  under the same id (favorites and the menu keep working). "Reset to the original" deletes her copy
  and brings the book version back.
- **Delete** is in every recipe's editor. Her own recipes are removed for good (and their photo); a
  classic from the book is hidden by adding its id to `prefs.hidden`, and "Bring them back" under the
  home list clears that. Deleting also takes it out of favorites and the party menu.
- **+ Add a recipe** sits at the top of the home tiles (and on the filtered list).
- Amari each have a type (`amaro-averna`, `amaro-nonino`, ...) in the `amaro` group; `amaro` itself
  is "Amaro (any)", so a recipe calling for it takes any of them. On load, saved bottles still typed
  `amaro` get their own type by name (the `AMARI` list in `init`).
- Ingredients in the recipe editor are typed, with suggestions (a `<datalist>`). `specFor` maps
  what she types to a catalog key through `LBL` (labels, keys, amaro brand names and aliases like
  "lime juice"); anything else is saved as a plain label and isn't checked against the shelf.
- Drink photos: `app/api/bar/photo/route.ts`, one per drink id (a book id, or `mine-<id>`), stored
  as base64 at `bar:photo:<id>` plus `bar:photos` (hash, id -> version; `GET /api/bar` returns it
  as `photos`). The page shrinks them to 1200px JPEG first and asks for `?v=<version>`, so the
  image response caches forever. Added from a card's "Add photo" or the editor; anyone can view.
- The artifact's Claude-powered buttons (paste a recipe, suggest, invent) need the `sample`
  capability, which only exists inside Claude, so that panel stays hidden here.

## Deploying

Vercel builds from `main` automatically and publishes to revelrita.com in a couple of minutes.
No `vercel.json` is needed.
