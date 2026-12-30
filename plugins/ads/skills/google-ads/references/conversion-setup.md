# Conversion setup and why Google differs from the store

As of 5 Nov 2026. URLs in `sources.md`. "Unverified" means seen only in a search summary.

## Primary and Secondary actions

- **Primary** actions fill the "Conversions" column and are used for bidding. **Secondary** actions only show in "All conversions" and are observation only, unless they are part of a custom goal (Google).
- GA4-imported actions are Secondary by default (Google).
- "Non-purchase actions set to Primary with values can inflate conversion values" (Google).

**One purchase source in Primary.** If the Google tag purchase action and an uploaded purchase action (or a GA4 purchase import) are both Primary in the same goal, both are counted in Conversions. The Google pages read for this skill describe no rule that merges a tag purchase and an uploaded purchase of the same order. Treat two Primary purchase actions as a double count until proven otherwise.

How to check:
1. Conversions, Segment by Conversion action. List every action with a value.
2. If two purchase actions each carry roughly the store's order count, set one to Secondary.
3. Keep Primary the one that matches the store's real orders and values most closely. If you're not sure, leave the other as Secondary and compare both against store orders for a few weeks ("All conv." still shows the Secondary one).
4. Expect Learning: changing which actions bid likely counts as a goal change (our reading; Google says goal changes trigger Learning).

## Conversion values

- Retailers should pass transaction-specific values (Google).
- **Conversion value rules** change value by audience, location or device (or with no condition for some goals). They change both reporting and Smart Bidding, appear in the conversion value column, and cannot be negative (Google).

## New customer acquisition (customer lifecycle goals)

- Modes: "New customer value" (Search, PMax, Shopping, Demand Gen), "High-value new customer" (PMax, Search), "New customer only" (all four). Value modes need value bidding and a purchase goal (Google).
- Google: "We recommend 'New customer value' for all advertisers with purchase conversion goals."
- The added value lands in reported conversion value. Use **Original conv. value** for the unadjusted number and **New customer lifetime value** for the adjustment. Google's example: 5 acquisitions at $25 each add $125.
- Google Ads does not report a new-customer ratio and does not support incrementality tests of lifecycle settings; Google points to Conversion Lift.
- From Oct 2025, "Unknown" customers are no longer shown; Google estimates new vs existing for them.
- Practitioners warn that the added value inflates ROAS under value bidding (unverified). Judge new-customer acquisition on the store's own new-customer numbers.

## Enhanced conversions

- Sends hashed (SHA256) email, name, address or phone with the conversion (Google).
- Between Apr and Jun 2026 enhanced conversions for web and for leads merged into one on/off setting. The choice between tag, Tag Manager and API was removed, and Google Ads accepts tag, Data Manager and API data at the same time. Activation needs Google's customer data terms; existing users were migrated (Google, with detail from PPC Land).
- Google's pages read here give no lift number for enhanced conversions. Don't quote one.

## Offline conversion import and click conversion uploads

- **Since 15 Jun 2026**, offline conversion uploads (`UploadClickConversions`) and enhanced conversions for leads move to the **Data Manager API**. Developer tokens with no offline-conversion upload between 17 Dec 2025 and 15 Jun 2026 get `CUSTOMER_NOT_ALLOWLISTED_FOR_THIS_FEATURE` (Google Ads API deprecations page). The help page says "January through June 2026" instead, so the two Google pages disagree on when the window starts.
- From 2 Feb 2026, new adopters can no longer send session attributes or IP address with conversion imports through the Google Ads API.
- For advertisers new to offline import, Google says start with enhanced conversions for leads.
- Offline-uploaded engaged-view conversions must arrive within 14 days of the conversion.
- Building a new upload today: use Data Manager or the Data Manager API, not the old Google Ads API method.
- An order upload to an "upload clicks" action is a click conversion upload (offline conversion import), not "enhanced conversions for web". The names matter when reading Google's docs.

## Consent mode

- **Basic:** tags blocked until consent; nothing sent if declined; Google uses a general model.
- **Advanced:** cookieless pings before consent; an advertiser-specific model.
- Modeling needs "700 ad clicks over a 7 day period, per country and domain grouping". Modeled conversions appear in the Conversions column.
- EEA traffic must pass `ad_user_data` and `ad_personalization`.
- Uplift shows after at least 7 full days.

## Attribution and windows

- Data-driven attribution is the default for most actions. Only data-driven and last click remain; old rule-based models were upgraded to data-driven (Google).
- Click-through window: default 30 days, range 1 to 90. View-through: default 1 day. Engaged-view: range 1 to 30 days. Smart Bidding optimizes to whatever window you set (Google).
- The PMax channel report uses each action's own model.

## Click date vs order date

- The Conversions column reports on the **click date**. The "(by conv. time)" columns report on the conversion date, which is the fair comparison with a store's order date (Google's page, unverified).
- Recent days are incomplete. For complete data Google suggests ending the date range "at least 30 days ago (or longer if you have a longer conversion window)" (unverified).
- Conversions can be reported up to 90 days after the click (Google).
- Modeled conversions can take up to 5 days to settle (unverified).

## Why Google's number differs from the store's

Google's own list (Data discrepancies page):
- click date vs conversion date;
- conversions reported up to 90 days after the click;
- look-back windows;
- count settings (one vs every conversion per click);
- Primary vs Secondary;
- modeled cross-device conversions;
- view-through not in Conversions by default;
- invalid traffic removed;
- Google only reports conversions that had a Google Ads interaction.

Add:
- engaged-view conversions are in the Conversions column;
- consent-mode modeled conversions are in the Conversions column;
- data-driven attribution splits credit into fractions;
- every platform credits itself, so Google plus Meta can exceed the store's total.

For a full reconciliation method, use the platform-vs-store-roas skill.
