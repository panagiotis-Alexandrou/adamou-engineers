# G. Adamou Engineers

A multi-page site for a family refrigeration practice, with a Supabase content desk in the same shape as the Dionysos admin: settings, collections, sign-in, and saves that only send what changed.

The public site leads with the work. Service, straightforward installation, and lower running cost are the three things the pages keep returning to.

## Pages

- Home, with a Three.js temperature mark, figures, services, a full-width work carousel, and standards
- About
- Services
- Work, with sector filters, another full-width carousel, sectors, and room for real photographs
- Careers
- Contact, posted to [Formspree](https://formspree.io)
- `/login` and `/dashboard` for the content desk

The bar at the top is clear at the start of a page and picks up a dark fill, blur, and a temperature line once the page moves. The mark rotates with that scroll.

## Run it

```bash
npm install
npm run dev
```

The dev server uses port 5180 when it is free. Without Supabase, the site renders the built-in copy and the desk stays locked.

## Supabase

1. Create a project.
2. Run `supabase/migrations/20261119120000_cms.sql` in the SQL editor.
3. In Authentication, create a user for the people who will edit the site. Any signed-in user can edit. Create only the accounts you trust.
4. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.

The anon key is public by design. Row level security allows anyone to read the content and only signed-in users to change it.

## Formspree

Create a form, then put its id in the content desk under Identity, or in `VITE_FORMSPREE_ID`. The id is the last part of `https://formspree.io/f/xxxxxxxx`.

## Before this is shown to clients

The first version does not invent a phone number, an address, client names, or quotations. Sectors stand in for brands. The standards carousel is the practice speaking, not a customer. Replace those from the desk when the real lines, photographs, and contact details are ready. Photograph addresses must be full `https` links.
