/**
 * Creates the page documents that do not exist in Sanity yet, so the site stops falling
 * back to the sample content in the repository.
 *
 * It seeds four: the site settings, the front page, the grinders index and the contact
 * page. The copy is the sample copy, carried over as a starting point for an editor to
 * work on in Studio. It deliberately does NOT seed the about page or the legal pages:
 * company history wants Macap's own words, and the legal text is marked PLACEHOLDER and
 * must not be published.
 *
 * It only creates what is missing. A document that already exists is left alone, so
 * running it twice never overwrites an editor's work.
 *
 *   npx sanity exec scripts/import/pages.ts --with-user-token
 *   npx sanity exec scripts/import/pages.ts --with-user-token -- --dry
 */
import { getCliClient } from "sanity/cli";

const dry = process.argv.includes("--dry");
const client = getCliClient({ apiVersion: "2026-02-01" });

const key = (name: string) => ({ _key: name });
const link = (name: string, label: string, href: string) => ({ ...key(name), _type: "link", label, href });
const ref = (id: string, name?: string) => ({
  ...(name ? key(name) : {}),
  _type: "reference",
  _ref: id,
});

/** The front page opens on this photograph. It comes across from the previous site. */
const HERO = {
  url: "https://cdn.sanity.io/images/xb4mqxnu/production/7846d779f999f9987ae2da6aa43bdf47cf9a254f-1400x1050.jpg",
  alt: "Close up of a Macap Supra 68 G Series grinder, with its touchscreen and grind adjustment collar.",
};

/** Choosing a grinder, dialling in, and burr care, in that order. */
const HOME_POSTS = [
  "post-macap-model-comparison",
  "post-dialing-in-guide",
  "post-when-and-how-to-replace-grinder-blades",
];

const FEATURED_GRINDER = "grinder-supra-68-g-series";

async function uploadHero() {
  const response = await fetch(HERO.url);
  if (!response.ok) throw new Error(`Could not fetch the hero photograph: ${response.status}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  const asset = await client.assets.upload("image", buffer, { filename: HERO.url.split("/").pop() });
  return asset._id;
}

async function main() {
  const wanted = ["siteSettings", "homePage", "grindersIndexPage", "contactPage"];
  const existing = await client.fetch<string[]>(`*[_id in $ids]._id`, { ids: wanted });
  const missing = wanted.filter((id) => !existing.includes(id));

  if (existing.length) console.log(`Already in Sanity, left alone: ${existing.join(", ")}.`);
  if (!missing.length) {
    console.log("Nothing to create.");
    return;
  }
  console.log(`To create: ${missing.join(", ")}.`);

  // Check the documents the front page points at, so it is never created with a dead reference.
  if (missing.includes("homePage")) {
    const needed = [FEATURED_GRINDER, ...HOME_POSTS];
    const found = await client.fetch<string[]>(`*[_id in $ids]._id`, { ids: needed });
    const absent = needed.filter((id) => !found.includes(id));
    if (absent.length) throw new Error(`The front page refers to documents that are not here: ${absent.join(", ")}.`);
  }

  const heroAsset = missing.includes("homePage") && !dry ? await uploadHero() : "image-placeholder";
  if (missing.includes("homePage") && !dry) console.log(`Hero photograph uploaded: ${heroAsset}.`);

  const documents: Record<string, Record<string, unknown>> = {
    siteSettings: {
      _id: "siteSettings",
      _type: "siteSettings",
      siteName: "Macap",
      navigation: [
        link("nav-home", "Home grinders", "/grinders/home"),
        link("nav-pro", "Professional grinders", "/grinders/professional"),
        link("nav-knowledge", "Knowledge", "/knowledge"),
        link("nav-about", "About", "/about"),
        link("nav-contact", "Contact", "/contact"),
      ],
      footerNavigation: [
        link("f-grinders", "All grinders", "/grinders"),
        link("f-knowledge", "Knowledge", "/knowledge"),
        link("f-about", "About", "/about"),
        link("f-compare", "Compare", "/compare"),
        link("f-contact", "Contact us", "/contact"),
      ],
      socials: [],
      email: "info@macap.it",
      phone: "+39 041 5030466",
      address: "Via Toniolo 18, 30030 Maerne di Martellago, Venice, Italy",
      organisation: {
        _type: "object",
        name: "Macap",
        legalName: "Macap SRL",
        url: "https://macap.it",
        email: "info@macap.it",
        telephone: "+39 041 5030466",
        address: "Via Toniolo 18, 30030 Maerne di Martellago, Venice, Italy",
        sameAs: [],
      },
    },
    homePage: {
      _id: "homePage",
      _type: "homePage",
      title: "Macap",
      introduction:
        "Macap designs and manufactures coffee grinders in Italy, for the home and for the bar.",
      seo: {
        _type: "seo",
        title: "Macap coffee grinders",
        description:
          "Macap designs and manufactures coffee grinders in Italy. Explore home grinders or professional grinders for the bar.",
      },
      sections: [
        {
          ...key("home-hero"),
          _type: "heroBanner",
          eyebrow: "Macap, since 1930",
          heading: "Coffee grinders for the counter and the bar.",
          image: { _type: "image", asset: ref(heroAsset), alt: HERO.alt },
          links: [
            link("a", "Home grinders", "/grinders/home"),
            link("b", "Professional grinders", "/grinders/professional"),
          ],
        },
        {
          ...key("home-grinder"),
          _type: "featuredGrinder",
          eyebrow: "Supra G Series",
          heading: "The Supra 68 G Series.",
          text:
            "A commercial espresso grinder that doses to a set weight instead of a set time. The burr set of the Supra 68, with grind-by-weight dosing on top.",
          grinder: ref(FEATURED_GRINDER),
          link: link("grinder-go", "See the Supra G Series", "/grinders/supra-g-series"),
        },
        {
          ...key("home-distributors"),
          _type: "distributorLocator",
          heading: "Find your local distributor.",
          text: "Macap grinders are sold and serviced through distributors. Find the partner for your country.",
          link: link("dist-go", "Find a distributor", "/distributors"),
        },
        {
          ...key("home-knowledge"),
          _type: "kbPostGrid",
          heading: "Learn about coffee grinding technology",
          intro: "Choosing a grinder, dialling in, and burr care. Each article answers the question first.",
          posts: HOME_POSTS.map((id, index) => ref(id, `kb-${index}`)),
        },
        {
          ...key("home-contact"),
          _type: "ctaBanner",
          heading: "Contact Macap",
          text: "Ask about a grinder, a part, or the range.",
          link: link("hc", "Contact us", "/contact"),
        },
      ],
    },
    grindersIndexPage: {
      _id: "grindersIndexPage",
      _type: "grindersIndexPage",
      title: "Grinders",
      introduction: "Every Macap range, for the home counter and for the bar.",
      seo: {
        _type: "seo",
        title: "Macap coffee grinders",
        description: "Every Macap grinder range, for the home and for professional service.",
      },
      sections: [],
    },
    contactPage: {
      _id: "contactPage",
      _type: "contactPage",
      title: "Contact us",
      introduction: "Ask about a grinder, a part, or the range. The form sends one message to Macap.",
      seo: {
        _type: "seo",
        title: "Contact Macap",
        description: "Contact Macap about coffee grinders and parts.",
      },
      sections: [
        {
          ...key("contact-form"),
          _type: "contactBlock",
          heading: "Send a message",
          text: "If the form is not switched on yet, use the email on this page.",
        },
      ],
    },
  };

  for (const id of missing) {
    const document = documents[id];
    if (dry) {
      console.log(`Would create ${id}.`);
      continue;
    }
    // createIfNotExists, so a document an editor made in the meantime is never replaced.
    await client.createIfNotExists(document as { _id: string; _type: string });
    console.log(`Created ${id}.`);
  }
  console.log(dry ? "Dry run. Nothing was written." : "Done.");
}

await main();
