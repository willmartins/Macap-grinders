# Launch checklist

The site launches at midnight in Italy on 1 January 2027. The rules are in `src/lib/launch.ts` and `src/proxy.ts`.

Use a private window. `curl -sI <address>` shows the status, `location` and `x-robots-tag`.

## 1. On the preview deployment, before merging

Sign in to Vercel first. Previews are private to the team.

- [ ] The preview shows the new site: front page, a grinder, an article and contact.
- [ ] `/holding` shows the old logo, the photo and "New website coming soon." on a phone and a desktop.
- [ ] The header, fonts and colours of the new site look as they did before this branch.
- [ ] `/studio` opens, and a published change appears on the preview.
- [ ] Set `LAUNCH_OVERRIDE=before` for this branch in Vercel and redeploy. Every page shows the holding page, `/sitemap.xml` is a 404 and `/robots.txt` lists no sitemap.
- [ ] Set `LAUNCH_OVERRIDE=after` and redeploy. The site shows. Send `x-launch-test-host: macap.it` to test the ten redirects in section 5.
- [ ] Remove `LAUNCH_OVERRIDE`.
- [ ] `docs/redirects-review.csv` is checked, starting with the rows marked low and medium.

## 2. After merging, before any DNS change

Check `https://macap-grinders.vercel.app`.

- [ ] `/`, `/grinders`, `/grinders/supra/supra-68`, `/knowledge`, `/contact`, `/llms.txt` and `/any-made-up-address` all show the holding page.
- [ ] Each one has `x-robots-tag: noindex`.
- [ ] `/sitemap.xml` is a 404. `/robots.txt` lists no sitemap.
- [ ] `/studio` opens and saves.

- [ ] `https://macapgrinders.com` is an allowed origin, with credentials, in the Sanity project. Studio and live updates need it there.

Do not change DNS until every line above passes.

## 3. After the Cloudflare change

- [ ] `https://macapgrinders.com` shows the holding page with a valid certificate.
- [ ] `https://www.macapgrinders.com` redirects to the apex.
- [ ] The zone holds only the new apex and www records. There were no email records before the change, and there are none after it.
- [ ] Any regional subdomain that exists by then still shows its own site.

## 4. After the Viscom change

- [ ] `https://macap.it`, `https://www.macap.it/en/about` and `https://macap.it/prodotti/supra` each give a 302 to `https://macapgrinders.com/`.
- [ ] Both macap.it addresses have a valid certificate.
- [ ] `dig +short macap.it MX` still gives `0 macap-it.mail.protection.outlook.com.`
- [ ] `dig +short macap.it TXT` still lists the SPF, Microsoft and Google records.
- [ ] An email to info@macap.it arrives.
- [ ] `https://drive.macap.it` still opens.

## 5. After midnight in Italy on 1 January 2027

- [ ] `https://macapgrinders.com` shows the new site, with no `x-robots-tag` header and `index, follow` in the page.
- [ ] `/sitemap.xml` lists macapgrinders.com addresses. `/robots.txt` names the sitemap.
- [ ] `macap-grinders.vercel.app` still has `x-robots-tag: noindex`.
- [ ] `/studio` opens.
- [ ] These macap.it addresses give a 301 to the page beside them:

| macap.it | macapgrinders.com |
| --- | --- |
| `/` | `/` |
| `/en/about` | `/about` |
| `/contatti` | `/contact` |
| `/en/professional` | `/grinders/professional` |
| `/prodotti/supra/supra-68/supra-68` | `/grinders/supra/supra-68` |
| `/en/products/supra-g-series/supra-83-g-series/supra-83-g-series` | `/grinders/supra-g-series/supra-83-g-series` |
| `/en/products/pro-line/pro-instant/mi40-pro` | `/grinders/mi-line/mi40-pro` |
| `/it/prodotti/linea-leo/leo-55/leo-55-touch` | `/grinders/leo-line/leo-55-touch` |
| `/en/knowledgehub/dialing-in-guide` | `/knowledge/dialling-in-guide` |
| `/en/products/barline/mixer/f4` | `/grinders` |

- [ ] Submit the sitemap and the change of address from macap.it in Google Search Console.
