# Analytics

GA4 (gtag.js) and an optional Meta Pixel, both loaded only after the visitor accepts the cookie banner.

| Concern | File |
| --- | --- |
| Consent state and the gate every tag goes through | `src/lib/consent.ts`, `src/components/ConsentBanner.tsx` |
| GA4 setup, event list, `track()` / `trackLead()` | `src/lib/analytics.ts` |
| Meta Pixel | `src/lib/meta-pixel.ts` |
| Automatic link and CTA clicks | `src/components/AnalyticsClickTracker.tsx` |
| Source/medium/campaign saved on leads | `src/lib/utm.ts` |
| Allowed network origins | `src/lib/csp.ts` |

## Events

| Event | Sent when | Parameters |
| --- | --- | --- |
| `page_view` | Automatic: GA config + Enhanced Measurement. Never send it manually. | |
| `generate_lead` | A form is accepted by the server, or a WhatsApp chat is opened from a form | `form` (contact, popup, audit), `method` (email, whatsapp, form), `topic`, `category`; audit adds `business_type`, `team_size`, `budget`, `timeline` |
| `cta_click` | Click on a link to `/contact` or `/business-systems/audit`, or any internal button-styled link | `cta_id`, `cta_location`, `link_path`, `link_text`, `page_path` |
| `booking_click` | "Book a call/demo" links (torqOS, audit success). Opens `/contact`; not a booked meeting. | same, plus `product` |
| `whatsapp_click`, `email_click`, `phone_click` | Click on a contact link | `cta_location`, `page_path` |
| `audit_form_step_1` … `_7` | Visitor reaches that step (once per form load) | |
| `audit_form_start` | First answer given | |
| `audit_form_complete` | Server accepted the audit form | |
| `lead_popup_view`, `lead_popup_dismiss` | Popup shown / closed without submitting | `page_path` |
| `chat_open`, `chat_message_sent` | Assistant opened / message sent (never its text) | `is_suggestion` |
| `business_systems_view`, `torqos_view` | Landing page loaded | |
| `video_demo_play` | torqOS demo played | `cta_id`, `product` |

`generate_lead` with `method = whatsapp` means the chat was opened. The site cannot see whether the
message was sent, so report it separately from `email` and `form` leads.

`generate_lead` replaced `lead_submitted` on 27 December 2026. For reports that span that date, include both.

## Settings needed in GA4 (Admin)

1. **Key events**: mark `generate_lead`. Unmark `lead_submitted`. Leave clicks as ordinary events.
2. **Custom dimensions** (event scope): `form`, `method`, `topic`, `category`, `cta_id`, `cta_location`, `link_path`,
   `product`, `budget`, `timeline`, `business_type`, `team_size`. Unregistered parameters don't appear in reports, and
   registering is not retroactive.
3. **Data stream → Enhanced Measurement**: keep "Page changes based on browser history events" **on**, or navigation
   between pages is not counted.
4. **Data retention**: 14 months (the default is 2).
5. **Internal traffic**: define office IPs, then activate the filter.
6. **Links**: Search Console, and Google Ads when campaigns run (import `generate_lead` as the conversion).
7. **Funnel exploration**: `audit_form_step_1` → `audit_form_start` → `audit_form_step_2` … → `audit_form_complete`.

## Rules

- Never send names, emails, phone numbers or message text. Enhanced Measurement also reports the full URL of clicked
  outbound links, so a link whose URL holds visitor input (a pre-filled WhatsApp chat) must be a button, not an `<a>`.
- Send new events through `track()`; add the name to `ANALYTICS_EVENTS` and the table above.
- Name a CTA with `data-cta-id`, or use `<TrackedCtaLink>` for a different event. Don't also call `track()` on it.

## Testing

Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` and `NEXT_PUBLIC_ANALYTICS_DEBUG=1`, run the site, accept the banner, and watch
GA4 → Admin → DebugView. Debug hits go to the same property, so use a test property for heavy testing.
