/**
 * Sample photography, shown where Sanity has no image of its own. The files came from
 * the previous Macap site and now live in this project, so nothing here depends on it.
 * Left out: author-style portraits, and frames with Italian words set in the picture
 * (Host Milano title card, “qualità costante”).
 */

export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position, so the machine stays in frame. */
  focus: string;
};

const cdn = "https://cdn.sanity.io/images/u5o31ts3/production";

function shot(file: string, alt: string, width: number, height: number, focus = "center"): Shot {
  return { src: `${cdn}/${file}`, alt, width, height, focus };
}

export const pageShots = {
  homeHero: shot(
    "76783c0f549a7305404e5a924f6261e0df664d3a-1400x1050.jpg",
    "Close up of a Macap Supra 68 G Series grinder, with its touchscreen and grind adjustment collar.",
    1400,
    1050,
    "center 42%",
  ),
  homeSplit: shot(
    "2e21f9abfb8fb9b46e6f886c96f6ac4cb3fb11d3-1920x1080.jpg",
    "Macap M2M Domus grinder on a wooden kitchen counter.",
    1920,
    1080,
    "center 62%",
  ),
  professionalSplit: shot(
    "b8c6d68514582f7956e1ac1dfde7567093d618f7-2400x1600.jpg",
    "Macap grinder on a cafe counter with cups and a glass of water.",
    2400,
    1600,
    "center 45%",
  ),
  homeJourney: shot(
    "392e0a417143fb190dde746489791f18dd7e968b-1920x1080.jpg",
    "Macap M2E Domus grinder on a kitchen counter beside a cup.",
    1920,
    1080,
    "center 58%",
  ),
  professionalJourney: shot(
    "3d195324888ac5d4f05314d7c654ff5a93958b31-1800x1200.jpg",
    "Black and white photograph of a Macap grinder on a counter, with a blurred crowd behind it.",
    1800,
    1200,
    "center 40%",
  ),
  dose: shot(
    "6d1108a4a3c6d64705551adfb39324588796ef4a-1334x890.jpg",
    "Macap Supra 68 G grinder on a bar.",
    1334,
    890,
    "center 50%",
  ),
  supraWide: shot(
    "85daa1eac0b6ef314b7b5d67a179e1e609524b0e-1200x801.jpg",
    "Macap Supra 68 grinder on a counter, wide view.",
    1200,
    801,
    "center 48%",
  ),
  aboutHero: shot(
    "479f9f46ed9f9b079fae7a306fadbee2880c90be-1920x1080.png",
    "Close view of a Macap grinder on the bench, with a hand on the machine.",
    1920,
    1080,
  ),
  aboutDetail: shot(
    "d6dfe283e1ca46972e51d963b1a562552ad0ef49-1920x1920.jpg",
    "Black and white photograph of a child between two vintage Doge grinders.",
    1920,
    1920,
  ),
  knowledgeHero: shot(
    "1b591384cf792e52a43c6763b0648fa84389eeca-2400x1600.jpg",
    "Macap grinder on a cafe counter, with a barista at the espresso machine behind it.",
    2400,
    1600,
  ),
} as const;

export const articleShots: Record<string, Shot> = {
  "flat-burrs-and-conical-burrs": shot(
    "d1cf04d17e33b25cb236c5e7b36d6c5da83133f9-2532x1899.png",
    "Black and white photograph of Macap Supra grinders.",
    2532,
    1899,
  ),
  "dialling-in-with-less-waste": shot(
    "a70ad9b280cfdcc297e3c0f539e7c1221fcbe770-1200x1500.jpg",
    "Two people adjusting a white Macap Supra 68 grinder at an exhibition stand.",
    1200,
    1500,
  ),
};

export const collectionShots: Record<string, Shot> = {
  "home-espresso": shot(
    "392e0a417143fb190dde746489791f18dd7e968b-1920x1080.jpg",
    "Macap M2E Domus grinder on a kitchen counter beside a cup.",
    1920,
    1080,
  ),
  "professional-espresso": shot(
    "4834119f861eae801f204d175ac72a8807e7e74d-1200x800.jpg",
    "Macap Supra 83 grinder on a dark counter.",
    1200,
    800,
  ),
  "grind-by-weight": shot(
    "6d1108a4a3c6d64705551adfb39324588796ef4a-1334x890.jpg",
    "Macap Supra 68 G grinder on a bar.",
    1334,
    890,
  ),
  supra: shot(
    "d4525759d03e682c5f8c8de3950ca93c0d19845d-1200x1200.jpg",
    "Macap Supra grinder, square crop.",
    1200,
    1200,
  ),
  studio: shot(
    "2e21f9abfb8fb9b46e6f886c96f6ac4cb3fb11d3-1920x1080.jpg",
    "Macap M2M Domus grinder on a wooden kitchen counter.",
    1920,
    1080,
  ),
};

export const grinderMedia: Record<string, { hero: Shot; gallery: Shot[] }> = {
  "supra-68": {
    hero: shot(
      "85daa1eac0b6ef314b7b5d67a179e1e609524b0e-1200x801.jpg",
      "Macap Supra 68 grinder on a counter, wide view.",
      1200,
      801,
      "center 46%",
    ),
    gallery: [
      shot(
        "d4525759d03e682c5f8c8de3950ca93c0d19845d-1200x1200.jpg",
        "Macap Supra grinder, square crop.",
        1200,
        1200,
      ),
      shot(
        "d1cf04d17e33b25cb236c5e7b36d6c5da83133f9-2532x1899.png",
        "Black and white photograph of Macap Supra grinders.",
        2532,
        1899,
      ),
    ],
  },
  "supra-83": {
    hero: shot(
      "4834119f861eae801f204d175ac72a8807e7e74d-1200x800.jpg",
      "Macap Supra 83 grinder on a dark counter.",
      1200,
      800,
    ),
    /** No gallery yet. The two frames here were particle size charts, not photographs. */
    gallery: [],
  },
  "supra-68-g-series": {
    hero: shot(
      "6d1108a4a3c6d64705551adfb39324588796ef4a-1334x890.jpg",
      "Macap Supra 68 G grinder on a bar.",
      1334,
      890,
    ),
    /** No gallery yet. The frame here was a photograph of people, not of the grinder. */
    gallery: [],
  },
  "leo-55": {
    hero: shot(
      "ea3f72b3ce0fc7b603e64eb5e7554fc3859e026c-1920x1080.jpg",
      "Macap Leo 55 grinder, front view.",
      1920,
      1080,
    ),
    gallery: [
      shot(
        "5e79bc15b64739af4bced5877f62599a45a367d4-1000x1000.png",
        "Macap Leo 55 grinder, detail.",
        1000,
        1000,
      ),
      shot(
        "73a981fd55f58527ade8bebb82df017f62ae8104-1000x1000.png",
        "Macap Leo 55 grinder, side detail.",
        1000,
        1000,
      ),
    ],
  },
  m7: {
    hero: shot(
      "3ed844c9c7bad99da47d860282c398053eb663b3-3000x1800.png",
      "Macap M7 doser grinder.",
      3000,
      1800,
    ),
    gallery: [
      shot(
        "dcdaf8f2f40203ac7fa33f365afa998c775e450f-1000x1000.jpg",
        "Macap M7 grinder, detail.",
        1000,
        1000,
      ),
    ],
  },
  mx: {
    hero: shot(
      "7157313930c506f01c9df1d36b10235832607238-3000x1800.jpg",
      "Macap MX on-demand grinder.",
      3000,
      1800,
    ),
    gallery: [
      shot(
        "36eb3718d0a1b0765063b4b062e33e818c412ea4-1000x1000.jpg",
        "Macap MX grinder, detail.",
        1000,
        1000,
      ),
    ],
  },
  "m2m-domus": {
    hero: shot(
      "2e21f9abfb8fb9b46e6f886c96f6ac4cb3fb11d3-1920x1080.jpg",
      "Macap M2M Domus grinder on a wooden kitchen counter.",
      1920,
      1080,
    ),
    gallery: [
      shot(
        "6ba9c24a73e599e5da169da024b3180b020b0398-1000x1000.jpg",
        "Macap M2M Domus grinder, detail.",
        1000,
        1000,
      ),
      shot(
        "1b638f7a096a995de86c7104ae4f5ac577f2bb3a-1000x1000.jpg",
        "Macap M2M Domus grinder, second detail.",
        1000,
        1000,
      ),
    ],
  },
  "m2e-domus": {
    hero: shot(
      "392e0a417143fb190dde746489791f18dd7e968b-1920x1080.jpg",
      "Macap M2E Domus grinder on a kitchen counter beside a cup.",
      1920,
      1080,
    ),
    gallery: [
      shot(
        "fdf116123c025a6523dae3e6cac7ab4408e659c4-1000x1000.jpg",
        "Macap M2E Domus grinder, detail.",
        1000,
        1000,
      ),
    ],
  },
  "m2d-silent": {
    hero: shot(
      "fc868d3f4efab838877b90cc50db99286251dc06-1920x1080.jpg",
      "Macap M2D Silent grinder.",
      1920,
      1080,
    ),
    gallery: [
      shot(
        "764288e31d5213f355beaeccffa72a9f8b4a3039-1000x1000.jpg",
        "Macap M2D Silent grinder, detail.",
        1000,
        1000,
      ),
    ],
  },
};

export function articleShot(slug: string): Shot | null {
  return articleShots[slug] ?? null;
}

export function collectionShot(slug: string): Shot | null {
  return collectionShots[slug] ?? null;
}

const catalogue: Shot[] = [
  ...Object.values(pageShots),
  ...Object.values(articleShots),
  ...Object.values(collectionShots),
  ...Object.values(grinderMedia).flatMap((item) => [item.hero, ...item.gallery]),
];

export function focusFor(src: string | null | undefined): string {
  if (!src) return "center";
  return catalogue.find((item) => item.src === src)?.focus ?? "center";
}

/**
 * Finishes, taken from the previous Macap site. Each one has its own swatch and its own
 * photograph of the grinder, so the picture changes with the finish. These are the
 * fallback: a grinder in Sanity carries its own finishes on the colours field.
 */
export type ColourShot = {
  name: string;
  code: string | null;
  optional: boolean;
  swatch: Shot;
  photo: Shot;
};

export const grinderColours: Record<string, ColourShot[]> = {
  "supra-68": [
    {
      name: "Black",
      code: null,
      optional: false,
      swatch: shot(
        "d240512009007b5237ff35ae14bf3d573e5faeda-81x81.png",
        "Swatch of the Black finish.",
        81,
        81,
      ),
      photo: shot(
        "dbc043261214f460c8149f1f1dc6981e39e5ad7e-1150x1152.png",
        "Macap Supra 68 grinder in Black.",
        1150,
        1152,
      ),
    },
    {
      name: "White",
      code: null,
      optional: false,
      swatch: shot(
        "f3125d804545d53adf922299854b499c1e6ee064-161x161.png",
        "Swatch of the White finish.",
        161,
        161,
      ),
      photo: shot(
        "c278579e99e9df56515d187dfb069b551d3cf41d-1152x1152.png",
        "Macap Supra 68 grinder in White.",
        1152,
        1152,
      ),
    },
  ],
  "supra-83": [
    {
      name: "Black",
      code: null,
      optional: false,
      swatch: shot(
        "d240512009007b5237ff35ae14bf3d573e5faeda-81x81.png",
        "Swatch of the Black finish.",
        81,
        81,
      ),
      photo: shot(
        "3f4808d58f23f025d53d220c207d39324de04dfc-1200x1200.png",
        "Macap Supra 83 grinder in Black.",
        1200,
        1200,
      ),
    },
    {
      name: "White",
      code: null,
      optional: false,
      swatch: shot(
        "f3125d804545d53adf922299854b499c1e6ee064-161x161.png",
        "Swatch of the White finish.",
        161,
        161,
      ),
      photo: shot(
        "55e7d384232fbd1670161b68175e04db0b5269e9-1200x1200.png",
        "Macap Supra 83 grinder in White.",
        1200,
        1200,
      ),
    },
  ],
  "supra-68-g-series": [
    {
      name: "Black",
      code: null,
      optional: false,
      swatch: shot(
        "d240512009007b5237ff35ae14bf3d573e5faeda-81x81.png",
        "Swatch of the Black finish.",
        81,
        81,
      ),
      photo: shot(
        "dbc043261214f460c8149f1f1dc6981e39e5ad7e-1150x1152.png",
        "Macap Supra 68 G Series grinder in Black.",
        1150,
        1152,
      ),
    },
    {
      name: "White",
      code: null,
      optional: false,
      swatch: shot(
        "f3125d804545d53adf922299854b499c1e6ee064-161x161.png",
        "Swatch of the White finish.",
        161,
        161,
      ),
      photo: shot(
        "c278579e99e9df56515d187dfb069b551d3cf41d-1152x1152.png",
        "Macap Supra 68 G Series grinder in White.",
        1152,
        1152,
      ),
    },
  ],
  "leo-55": [
    {
      name: "Black satin",
      code: "C20",
      optional: false,
      swatch: shot(
        "1dcc5f3a82fa55a7d67fc7f3dbf18fa2ea75322f-81x81.png",
        "Swatch of the C20 Black satin finish.",
        81,
        81,
      ),
      photo: shot(
        "ed98edaafe930732eea23edae87411d3f5055fae-1000x1000.jpg",
        "Macap Leo 55 grinder in C20 Black satin.",
        1000,
        1000,
      ),
    },
    {
      name: "Wrinkled white",
      code: "C04",
      optional: false,
      swatch: shot(
        "edb2f11fc2b0545b6f658c00899cd3cffaf61668-81x81.png",
        "Swatch of the C04 Wrinkled white finish.",
        81,
        81,
      ),
      photo: shot(
        "f38b7b306d48ac7495348a710c91ed01c3294b25-1000x1000.jpg",
        "Macap Leo 55 grinder in C04 Wrinkled white.",
        1000,
        1000,
      ),
    },
    {
      name: "Grey satin",
      code: "C09",
      optional: false,
      swatch: shot(
        "189e319426d8019fa68e9947122c591d3d46b643-81x81.png",
        "Swatch of the C09 Grey satin finish.",
        81,
        81,
      ),
      photo: shot(
        "98d9684213328515ea0dbadd4f5df88f79d66e5f-1000x1000.jpg",
        "Macap Leo 55 grinder in C09 Grey satin.",
        1000,
        1000,
      ),
    },
    {
      name: "Chrome",
      code: "C83",
      optional: true,
      swatch: shot(
        "5b34fdd03e7937eb18631ddb71946bec4610ea16-81x81.png",
        "Swatch of the C83 Chrome finish.",
        81,
        81,
      ),
      photo: shot(
        "40b9e075ed1033716b0471484430d2c4ced2fd9a-1000x1000.jpg",
        "Macap Leo 55 grinder in C83 Chrome.",
        1000,
        1000,
      ),
    },
  ],
  "m7": [
    {
      name: "Black",
      code: "C18",
      optional: false,
      swatch: shot(
        "d240512009007b5237ff35ae14bf3d573e5faeda-81x81.png",
        "Swatch of the C18 Black finish.",
        81,
        81,
      ),
      photo: shot(
        "47ac16b2937f1ac8c09a254b2235d6b64635bc27-1000x1000.jpg",
        "Macap M7 grinder in C18 Black.",
        1000,
        1000,
      ),
    },
    {
      name: "White",
      code: "C05",
      optional: false,
      swatch: shot(
        "d82030e1df02ceeb13109b5ad164cc2f50501cbc-81x81.png",
        "Swatch of the C05 White finish.",
        81,
        81,
      ),
      photo: shot(
        "3b00f5ad80f9c5508cebf37c93f7b661f5a09ab3-1000x1000.jpg",
        "Macap M7 grinder in C05 White.",
        1000,
        1000,
      ),
    },
    {
      name: "Silver grey",
      code: "C10",
      optional: false,
      swatch: shot(
        "60aa6e4c7226643a079d5e103226f6779b39182f-81x81.png",
        "Swatch of the C10 Silver grey finish.",
        81,
        81,
      ),
      photo: shot(
        "5c97edab117f94c72205118ebaf4cd68545a521c-1000x1000.jpg",
        "Macap M7 grinder in C10 Silver grey.",
        1000,
        1000,
      ),
    },
    {
      name: "Red",
      code: "C24",
      optional: false,
      swatch: shot(
        "97edfa5278fe822c1ba69ec4c2c2ff062998369d-81x81.png",
        "Swatch of the C24 Red finish.",
        81,
        81,
      ),
      photo: shot(
        "5fa258cf2306aa3a8909ccbea16e35f890db98d6-1000x1000.jpg",
        "Macap M7 grinder in C24 Red.",
        1000,
        1000,
      ),
    },
    {
      name: "Chrome",
      code: "C83",
      optional: true,
      swatch: shot(
        "5b34fdd03e7937eb18631ddb71946bec4610ea16-81x81.png",
        "Swatch of the C83 Chrome finish.",
        81,
        81,
      ),
      photo: shot(
        "3c8f7a4e8152ae76918f64d8f5c55e2a1ee7ed46-1000x1000.jpg",
        "Macap M7 grinder in C83 Chrome.",
        1000,
        1000,
      ),
    },
  ],
  "mx": [
    {
      name: "Black",
      code: "C18",
      optional: false,
      swatch: shot(
        "d240512009007b5237ff35ae14bf3d573e5faeda-81x81.png",
        "Swatch of the C18 Black finish.",
        81,
        81,
      ),
      photo: shot(
        "f2511811851f3c5b6c631d159aeea027e702cf43-1000x1000.jpg",
        "Macap MX grinder in C18 Black.",
        1000,
        1000,
      ),
    },
    {
      name: "White",
      code: "C05",
      optional: false,
      swatch: shot(
        "d82030e1df02ceeb13109b5ad164cc2f50501cbc-81x81.png",
        "Swatch of the C05 White finish.",
        81,
        81,
      ),
      photo: shot(
        "30139dfd5cedf559e691dce6593a9302e13c0ab3-1000x1000.jpg",
        "Macap MX grinder in C05 White.",
        1000,
        1000,
      ),
    },
    {
      name: "Silver grey",
      code: "C10",
      optional: false,
      swatch: shot(
        "60aa6e4c7226643a079d5e103226f6779b39182f-81x81.png",
        "Swatch of the C10 Silver grey finish.",
        81,
        81,
      ),
      photo: shot(
        "de9ac4d23d57358609da8edb63e7de763f2628d1-1000x1000.jpg",
        "Macap MX grinder in C10 Silver grey.",
        1000,
        1000,
      ),
    },
    {
      name: "Red",
      code: "C24",
      optional: false,
      swatch: shot(
        "97edfa5278fe822c1ba69ec4c2c2ff062998369d-81x81.png",
        "Swatch of the C24 Red finish.",
        81,
        81,
      ),
      photo: shot(
        "b46e24204512f5f669e5e27b2c5168c4a7d02975-1000x1000.jpg",
        "Macap MX grinder in C24 Red.",
        1000,
        1000,
      ),
    },
    {
      name: "Chrome",
      code: "C83",
      optional: true,
      swatch: shot(
        "5b34fdd03e7937eb18631ddb71946bec4610ea16-81x81.png",
        "Swatch of the C83 Chrome finish.",
        81,
        81,
      ),
      photo: shot(
        "e891016eadb95a38973f5b5f6b455ba9d6fb9a83-1000x1000.jpg",
        "Macap MX grinder in C83 Chrome.",
        1000,
        1000,
      ),
    },
  ],
  "m2m-domus": [
    {
      name: "Black",
      code: "C18",
      optional: false,
      swatch: shot(
        "af35c0ce82d75b335bf0d6d065935a01df85625a-161x161.png",
        "Swatch of the C18 Black finish.",
        161,
        161,
      ),
      photo: shot(
        "8c15d8c72d2923ea8043c1a90c15261a65232a15-1000x1000.jpg",
        "Macap M2M Domus grinder in C18 Black.",
        1000,
        1000,
      ),
    },
    {
      name: "White",
      code: "C05",
      optional: false,
      swatch: shot(
        "d82030e1df02ceeb13109b5ad164cc2f50501cbc-81x81.png",
        "Swatch of the C05 White finish.",
        81,
        81,
      ),
      photo: shot(
        "e336eda92c2c3774a3a3da88720752f7291a8614-1000x1000.jpg",
        "Macap M2M Domus grinder in C05 White.",
        1000,
        1000,
      ),
    },
    {
      name: "Matt ivory",
      code: "C06",
      optional: false,
      swatch: shot(
        "fedd8a3e8aada76206e1d6c83dfc9a181e3a2641-80x80.png",
        "Swatch of the C06 Matt ivory finish.",
        80,
        80,
      ),
      photo: shot(
        "40848983ee90a309e46bbf9b8eaa4ff2e09fb0b8-1000x1000.jpg",
        "Macap M2M Domus grinder in C06 Matt ivory.",
        1000,
        1000,
      ),
    },
    {
      name: "Silver grey",
      code: "C10",
      optional: false,
      swatch: shot(
        "0029dee654af19493a1b3ffb09228d61d544542d-80x80.png",
        "Swatch of the C10 Silver grey finish.",
        80,
        80,
      ),
      photo: shot(
        "6db2cd11fe17a3487cd3b00cece69e89b397e202-1000x1000.jpg",
        "Macap M2M Domus grinder in C10 Silver grey.",
        1000,
        1000,
      ),
    },
    {
      name: "Matt petroleum",
      code: "C48",
      optional: false,
      swatch: shot(
        "4fd8a66d796ade4a63fdf8101b24f7a7380f4a9d-80x80.png",
        "Swatch of the C48 Matt petroleum finish.",
        80,
        80,
      ),
      photo: shot(
        "406dc6f637deff1051b4dcff3e3cb7a748f0272a-1000x1000.png",
        "Macap M2M Domus grinder in C48 Matt petroleum.",
        1000,
        1000,
      ),
    },
    {
      name: "Chrome",
      code: "C83",
      optional: true,
      swatch: shot(
        "5b34fdd03e7937eb18631ddb71946bec4610ea16-81x81.png",
        "Swatch of the C83 Chrome finish.",
        81,
        81,
      ),
      photo: shot(
        "b90dbe454ecbd77eb43cda2d84f3983048f4ced1-1000x1000.jpg",
        "Macap M2M Domus grinder in C83 Chrome.",
        1000,
        1000,
      ),
    },
  ],
  "m2e-domus": [
    {
      name: "Black",
      code: "C18",
      optional: false,
      swatch: shot(
        "d240512009007b5237ff35ae14bf3d573e5faeda-81x81.png",
        "Swatch of the C18 Black finish.",
        81,
        81,
      ),
      photo: shot(
        "47ac3ee08e604b7fb35c26b3f4b9ec8a0426100b-1000x1000.jpg",
        "Macap M2E Domus grinder in C18 Black.",
        1000,
        1000,
      ),
    },
    {
      name: "White",
      code: "C05",
      optional: false,
      swatch: shot(
        "d82030e1df02ceeb13109b5ad164cc2f50501cbc-81x81.png",
        "Swatch of the C05 White finish.",
        81,
        81,
      ),
      photo: shot(
        "829f0eec1ec73bfef220cc380231b3e4e91024c5-1000x1000.jpg",
        "Macap M2E Domus grinder in C05 White.",
        1000,
        1000,
      ),
    },
    {
      name: "Matt ivory",
      code: "C06",
      optional: false,
      swatch: shot(
        "d3ec0bb84da20523b35afda7540783c8d63cd455-80x81.png",
        "Swatch of the C06 Matt ivory finish.",
        80,
        81,
      ),
      photo: shot(
        "bfff050a6575fc09fa330616a57344a8fdb2ebd3-1000x1000.jpg",
        "Macap M2E Domus grinder in C06 Matt ivory.",
        1000,
        1000,
      ),
    },
    {
      name: "Silver grey",
      code: "C10",
      optional: false,
      swatch: shot(
        "60aa6e4c7226643a079d5e103226f6779b39182f-81x81.png",
        "Swatch of the C10 Silver grey finish.",
        81,
        81,
      ),
      photo: shot(
        "b3cb788993efebf1eeae71b8cad409389c746693-1000x1000.jpg",
        "Macap M2E Domus grinder in C10 Silver grey.",
        1000,
        1000,
      ),
    },
    {
      name: "Matt petroleum",
      code: "C48",
      optional: false,
      swatch: shot(
        "45c3b872c6b6d6ec34bf6b34feff6037c15cd6b1-80x81.png",
        "Swatch of the C48 Matt petroleum finish.",
        80,
        81,
      ),
      photo: shot(
        "7475bcf83972e8a9a9b593ddfa7076f2b3ad2d0d-1000x1000.jpg",
        "Macap M2E Domus grinder in C48 Matt petroleum.",
        1000,
        1000,
      ),
    },
    {
      name: "Chrome",
      code: "C83",
      optional: true,
      swatch: shot(
        "5b34fdd03e7937eb18631ddb71946bec4610ea16-81x81.png",
        "Swatch of the C83 Chrome finish.",
        81,
        81,
      ),
      photo: shot(
        "21abcea29098e4e6ad7d673723de9070007fa6ce-1000x1000.jpg",
        "Macap M2E Domus grinder in C83 Chrome.",
        1000,
        1000,
      ),
    },
  ],
  "m2d-silent": [
    {
      name: "Black",
      code: "C18",
      optional: false,
      swatch: shot(
        "af35c0ce82d75b335bf0d6d065935a01df85625a-161x161.png",
        "Swatch of the C18 Black finish.",
        161,
        161,
      ),
      photo: shot(
        "40d09b2af5ac646aeffea50831fa4fd93b56cad6-1000x1000.jpg",
        "Macap M2D Silent grinder in C18 Black.",
        1000,
        1000,
      ),
    },
    {
      name: "Chrome",
      code: "C83",
      optional: true,
      swatch: shot(
        "5b34fdd03e7937eb18631ddb71946bec4610ea16-81x81.png",
        "Swatch of the C83 Chrome finish.",
        81,
        81,
      ),
      photo: shot(
        "bc2e3f768ebd566e2c431469f0ad2f3007666a8e-1000x1000.jpg",
        "Macap M2D Silent grinder in C83 Chrome.",
        1000,
        1000,
      ),
    },
  ],
};
