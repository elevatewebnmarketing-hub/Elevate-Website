# Profile and enquiry implementation, 29 November 2026

## Applied in Google tools

- Google Business Profile website URL now uses `utm_source=google&utm_medium=organic&utm_campaign=google_business_profile&utm_content=website`. Google accepted the URL during the session.
- Submitted normalized WhatsApp URL `https://wa.me/2347086039012`; pending review when checked.
- Added Local SEO and Google Business Profile setup and optimisation under the primary Internet marketing service category. Added factual scope descriptions. Google reports service edits pending review.
- Added the existing Calendly 30-minute meeting as the profile's booking link, with profile attribution parameters. Verified the calendar loads under Elevate's name and offers a future appointment date. The Booking editor displayed the saved calendly.com link.
- Published a short Mansa Luxe Realty case-study summary on the profile, with common ownership disclosed. The post is shown as Published. A custom Learn more link could not pass the editor's validation, so that custom button was removed before publication.
- Published GTM-M5H9XHZ8 version 5. New GA4 Event tag uses the existing G-PSBW7N8XZN Google tag, `{{Event}}`, `enquiry_channel` from a data-layer variable and `page_path` from Page Path. Custom Event trigger: `^enquiry_(click|form_start|form_success)$`.
- Tag Assistant verified no enquiry tag on page load, then one successful enquiry_form_start hit with channel `form` and path `/get-quote` after selecting a service. No form answers are sent by this tag.
- Marked `enquiry_form_success` as a GA4 key event with no assumed monetary value. Removed key-event status from `ads_conversion_Contact_Us_1`, which had counted contact-page visits. This also stops that old event being associated with conversions in linked accounts, including Google Ads. Historical reports are not rewritten.

## Website changes

- Booking popup buttons now emit the same enquiry_click event as booking links.
- Fixed YouTube link to the verified public handle.
- Added relevant Runway Refined client proof to website design; corrected outdated package inclusion and removed unsupported first-enquiry timing.
- Clarified the distinction between contact clicks, forms and actual qualified enquiries on service pages.
- WhatsApp fallback before form submission no longer says a form was already sent.

## Still requiring completion

- Logo is ready from the site's existing `/logo.png`, downloaded to the browser machine. Upload was blocked by the ChatGPT extension's file-URL permission. No logo upload succeeded.
- Confirm real opening hours, whether the Asaba location receives customers with staff present, and appointment requirements before changing operating details or local service areas.
- Finish a successful form submission end-to-end and check the new success event in Analytics. The form-start preview passed; that does not establish form-success delivery.
- Additional service entries can be added after the first new entries finish review.
- Legitimate third-party listings require checking for existing profiles and any sign-in/terms requirements. No independent editorial mention has been obtained or claimed.

## Independent mention brief, ready for a relevant publisher

Business: Elevate Web & Marketing, Nigeria. Website: https://www.elevatewebandmarketing.com/ . Public contact: hello@elevatewebandmarketing.com, +234 708 603 9012.

Suggested angle: What a Nigerian property website's Search Console data can and cannot tell a small business about SEO. Source: https://www.elevatewebandmarketing.com/case-studies/mansa-luxe-realty . Disclose that Ufuoma operates both businesses. Explain the work and the difference between visibility, clicks, enquiries and sales. Do not describe this as independent client validation or imply that impressions establish revenue.

Ask for editorial consideration only where this evidence fits a publication's audience. Do not purchase ranking links, manufacture reviews or imply coverage exists before a publisher accepts it. This brief has not been sent.
