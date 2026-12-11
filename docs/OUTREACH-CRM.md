# Outreach CRM

Admin → **Outreach** (`/admin/outreach`). One place for every business we contact first: their website and socials, what we saw wrong online, why they can pay, every message we sent and every reply, the status and the next follow-up date.

It sits behind the same admin login (password and two-step code) as the rest of `/admin`, the pages send `noindex`, and `/admin/` and `/api/` are blocked in `robots.txt`.

## Setup (once)

1. Supabase → SQL Editor → run `supabase/outreach-2026-12.sql`.
2. Deploy. The Outreach link appears in the admin menu.

## Privacy

This repository is public. Prospect names, emails, phone numbers and messages live **only in Supabase**. Never commit an import or export file. Keep them in a private folder.

## How a day works

- **New draft:** open the business, use the draft's **Open in Gmail** or **Open in WhatsApp** button. It opens with the message filled in; nothing is sent until you press Send there. Then press **I sent it**.
- **They replied:** open the business → **Log a message or reply** → "Their reply", paste it. Status moves to Replied.
- **Follow-ups:** set **Next follow-up**. The **Follow up due** filter lists everything due today or earlier.
- Status moves forward by itself when you log a sent message (Contacted) or a reply (Replied). Talking, Won, Lost and Not interested are yours to set.

## Import file format

**Import** takes a JSON file. **Export** gives the same shape back, so a file can go out, be updated and come back in.

```json
{
  "prospects": [
    {
      "key": "ng-bluehedge-realtors",
      "name": "Bluehedge Realtors",
      "niche": "Real estate",
      "country": "Nigeria",
      "city": "Lagos",
      "area": "Lekki",
      "website": "example.com",
      "email": "info@example.com",
      "phone": "",
      "whatsapp": "",
      "instagram": "@handle",
      "facebook": "",
      "linkedin": "",
      "tiktok": "",
      "otherLinks": [{ "label": "Portal profile", "url": "https://..." }],
      "diagnosis": "What we saw wrong online",
      "fit": "Why they can pay",
      "offer": "Growth Suite",
      "score": 120,
      "source": "Where we found them",
      "bestTime": "Tue-Thu 9-11am local",
      "status": "contacted",
      "nextFollowUp": "2026-12-18",
      "messages": [
        {
          "channel": "email",
          "direction": "out",
          "status": "sent",
          "sentAt": "2026-12-11T12:56:00Z",
          "to": "info@example.com",
          "subject": "A website for ...",
          "body": "Hi ...",
          "externalRef": "gmail:thread-id"
        }
      ]
    }
  ]
}
```

Rules:

- `key` identifies a business across imports. Same key = same business, so importing again updates instead of duplicating.
- Only fields in the file change. Your private **notes** are never overwritten by an import.
- Status only moves forward (an import never moves Talking back to Contacted).
- A message with the same `externalRef`, or the same channel, subject and text, is not added twice.
- `channel`: email, whatsapp, instagram, facebook, linkedin, phone, other. `direction`: out or in. `status`: draft, sent, received.
