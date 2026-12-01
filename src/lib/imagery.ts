/**
 * Sample photography from the previous Macap site (Sanity project xb4mqxnu).
 * Swap a URL here when the file moves into project u5o31ts3.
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

const cdn = "https://cdn.sanity.io/images/xb4mqxnu/production";

function shot(file: string, alt: string, width: number, height: number, focus = "center"): Shot {
  return { src: `${cdn}/${file}`, alt, width, height, focus };
}

export const pageShots = {
  homeHero: shot(
    "7846d779f999f9987ae2da6aa43bdf47cf9a254f-1400x1050.jpg",
    "Close up of a Macap Supra 68 G Series grinder, with its touchscreen and grind adjustment collar.",
    1400,
    1050,
    "center 42%",
  ),
  homeSplit: shot(
    "bc13d606a47248e2925f0631d01f3da0e1358af3-1920x1080.webp",
    "Macap M2M Domus grinder on a wooden kitchen counter.",
    1920,
    1080,
    "center 62%",
  ),
  professionalSplit: shot(
    "a257bb9ccf284481a23741303e466408eab8ee11-2400x1600.jpg",
    "Macap grinder on a cafe counter with cups and a glass of water.",
    2400,
    1600,
    "center 45%",
  ),
  homeJourney: shot(
    "1aab3f6692d4081c9afa4018ae8d2c17d3ec89aa-1920x1080.webp",
    "Macap M2E Domus grinder on a kitchen counter beside a cup.",
    1920,
    1080,
    "center 58%",
  ),
  professionalJourney: shot(
    "5377a00cd68e1c49e83dba59066f00c125505062-1800x1200.jpg",
    "Black and white photograph of a Macap grinder on a counter, with a blurred crowd behind it.",
    1800,
    1200,
    "center 40%",
  ),
  dose: shot(
    "2b983db56e3ef8f5d15b6889d331377565c3d354-1334x890.jpg",
    "Macap Supra 68 G grinder on a bar.",
    1334,
    890,
    "center 50%",
  ),
  supraWide: shot(
    "bd4298250073711feb9f32eaa056dae7bb3f9db6-1200x801.jpg",
    "Macap Supra 68 grinder on a counter, wide view.",
    1200,
    801,
    "center 48%",
  ),
  aboutHero: shot(
    "d508e46901997608172f5a61d754b3a821b2c55e-1920x1080.webp",
    "Close view of a Macap grinder on the bench, with a hand on the machine.",
    1920,
    1080,
  ),
  aboutDetail: shot(
    "38eec291fa9c0f96986b4316c5d9c0aad3a99479-1920x1920.webp",
    "Black and white photograph of a child between two vintage Doge grinders.",
    1920,
    1920,
  ),
  knowledgeHero: shot(
    "bb5042c0c71080c2e889bf03e789f096ac62b5ef-2400x1600.jpg",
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
    "f08ef94a4a52d60e578e06d20f2f32be54d7e087-1200x1500.jpg",
    "Two people adjusting a white Macap Supra 68 grinder at an exhibition stand.",
    1200,
    1500,
  ),
};

export const collectionShots: Record<string, Shot> = {
  "home-espresso": shot(
    "1aab3f6692d4081c9afa4018ae8d2c17d3ec89aa-1920x1080.webp",
    "Macap M2E Domus grinder on a kitchen counter beside a cup.",
    1920,
    1080,
  ),
  "professional-espresso": shot(
    "7b9da45e760c05371f99e83599d83b9c02c15bdd-1200x800.jpg",
    "Macap Supra 83 grinder on a dark counter.",
    1200,
    800,
  ),
  "grind-by-weight": shot(
    "2b983db56e3ef8f5d15b6889d331377565c3d354-1334x890.jpg",
    "Macap Supra 68 G grinder on a bar.",
    1334,
    890,
  ),
  supra: shot(
    "f790c22536751fe58810ca55372f72a11e82d89f-1200x1200.jpg",
    "Macap Supra grinder, square crop.",
    1200,
    1200,
  ),
  studio: shot(
    "bc13d606a47248e2925f0631d01f3da0e1358af3-1920x1080.webp",
    "Macap M2M Domus grinder on a wooden kitchen counter.",
    1920,
    1080,
  ),
};

export const grinderMedia: Record<string, { hero: Shot; gallery: Shot[] }> = {
  "supra-68": {
    hero: shot(
      "bd4298250073711feb9f32eaa056dae7bb3f9db6-1200x801.jpg",
      "Macap Supra 68 grinder on a counter, wide view.",
      1200,
      801,
      "center 46%",
    ),
    gallery: [
      shot(
        "f790c22536751fe58810ca55372f72a11e82d89f-1200x1200.jpg",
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
      "7b9da45e760c05371f99e83599d83b9c02c15bdd-1200x800.jpg",
      "Macap Supra 83 grinder on a dark counter.",
      1200,
      800,
    ),
    /** No gallery yet. The two frames here were particle size charts, not photographs. */
    gallery: [],
  },
  "supra-68-g-series": {
    hero: shot(
      "2b983db56e3ef8f5d15b6889d331377565c3d354-1334x890.jpg",
      "Macap Supra 68 G grinder on a bar.",
      1334,
      890,
    ),
    /** No gallery yet. The frame here was a photograph of people, not of the grinder. */
    gallery: [],
  },
  "leo-55": {
    hero: shot(
      "f8c9e3eee2773dd1e5ff0e71682547eecda97d3d-1920x1080.webp",
      "Macap Leo 55 grinder, front view.",
      1920,
      1080,
    ),
    gallery: [
      shot(
        "b72312481e5fca2c588d71dd014eb5a066ceb3e7-1000x1000.webp",
        "Macap Leo 55 grinder, detail.",
        1000,
        1000,
      ),
      shot(
        "6cf5140186b54cdba4c9ae4c1dbacc2e54384c14-1000x1000.webp",
        "Macap Leo 55 grinder, side detail.",
        1000,
        1000,
      ),
    ],
  },
  m7: {
    hero: shot(
      "a65083fa8a01dccc017b009cbb444bc45346ab66-3000x1800.webp",
      "Macap M7 doser grinder.",
      3000,
      1800,
    ),
    gallery: [
      shot(
        "20cd1dc98cb88ce66b9703c10e0bd55748ee5431-1000x1000.webp",
        "Macap M7 grinder, detail.",
        1000,
        1000,
      ),
    ],
  },
  mx: {
    hero: shot(
      "a7d22b95f9621812afa48f896067afc0306799f0-3000x1800.webp",
      "Macap MX on-demand grinder.",
      3000,
      1800,
    ),
    gallery: [
      shot(
        "f8e26df866ebe643d20a8f57b181fdc95f132aef-1000x1000.webp",
        "Macap MX grinder, detail.",
        1000,
        1000,
      ),
    ],
  },
  "m2m-domus": {
    hero: shot(
      "bc13d606a47248e2925f0631d01f3da0e1358af3-1920x1080.webp",
      "Macap M2M Domus grinder on a wooden kitchen counter.",
      1920,
      1080,
    ),
    gallery: [
      shot(
        "4f54452240b9979c7e76fcb3f58f3292fe6f98b3-1000x1000.webp",
        "Macap M2M Domus grinder, detail.",
        1000,
        1000,
      ),
      shot(
        "d3210a0c044cf2186657a2296a911bce86f9673c-1000x1000.webp",
        "Macap M2M Domus grinder, second detail.",
        1000,
        1000,
      ),
    ],
  },
  "m2e-domus": {
    hero: shot(
      "1aab3f6692d4081c9afa4018ae8d2c17d3ec89aa-1920x1080.webp",
      "Macap M2E Domus grinder on a kitchen counter beside a cup.",
      1920,
      1080,
    ),
    gallery: [
      shot(
        "230d2d89de3b618dc7725fb41e7469e878a10582-1000x1000.webp",
        "Macap M2E Domus grinder, detail.",
        1000,
        1000,
      ),
    ],
  },
  "m2d-silent": {
    hero: shot(
      "77112bfd8ab9b17f2aeaa40e00e33469af7f64fe-1920x1080.webp",
      "Macap M2D Silent grinder.",
      1920,
      1080,
    ),
    gallery: [
      shot(
        "9d0def52eef83c8158804f405c211f88c8db52e1-1000x1000.webp",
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
 * photograph of the grinder, so the picture changes with the finish.
 * Swap a URL here when the files move into the new Sanity project.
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
        "c0f8909a574a6f2252e03be3d0a9555d5796b76b-81x81.png",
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
        "8baa501cd40077b1109467217c125333dc32b79f-161x161.png",
        "Swatch of the White finish.",
        161,
        161,
      ),
      photo: shot(
        "4f1d78c9e841d332e61ae8d846578748ea59772c-1152x1152.png",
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
        "c0f8909a574a6f2252e03be3d0a9555d5796b76b-81x81.png",
        "Swatch of the Black finish.",
        81,
        81,
      ),
      photo: shot(
        "89d515fdc95b66d7efb9a14b3297bd80418b37a2-1200x1200.png",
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
        "8baa501cd40077b1109467217c125333dc32b79f-161x161.png",
        "Swatch of the White finish.",
        161,
        161,
      ),
      photo: shot(
        "28694b1dccd6b8ce4d0ff5760a546d2b830a1146-1200x1200.png",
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
        "c0f8909a574a6f2252e03be3d0a9555d5796b76b-81x81.png",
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
        "8baa501cd40077b1109467217c125333dc32b79f-161x161.png",
        "Swatch of the White finish.",
        161,
        161,
      ),
      photo: shot(
        "4f1d78c9e841d332e61ae8d846578748ea59772c-1152x1152.png",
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
        "aba6420f9d2c2c25e9406f464d22fb35ff997e55-1000x1000.webp",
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
        "869812acb015e0780fa73e7d0551e39862dbfffb-81x81.png",
        "Swatch of the C04 Wrinkled white finish.",
        81,
        81,
      ),
      photo: shot(
        "e4cd98eace755237b915df7062954b88d6f9c135-1000x1000.webp",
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
        "5f9d948e5a55ca67192f9e83449fa5c088029dd4-81x81.png",
        "Swatch of the C09 Grey satin finish.",
        81,
        81,
      ),
      photo: shot(
        "aa9e71c94c879e36241e6bdd71999d019e6dbb74-1000x1000.webp",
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
        "131236677cad9553c72353cb0080cc5de81b9ce7-1000x1000.webp",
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
        "c0f8909a574a6f2252e03be3d0a9555d5796b76b-81x81.png",
        "Swatch of the C18 Black finish.",
        81,
        81,
      ),
      photo: shot(
        "31aa327c0ed7f1a574e33b90bab7823c67845928-1000x1000.webp",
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
        "b0b5e3dac18d4e46267722bffbac1e736607846c-81x81.png",
        "Swatch of the C05 White finish.",
        81,
        81,
      ),
      photo: shot(
        "63050c517f7c10e5e531d17a69fbb796433b0aaa-1000x1000.webp",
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
        "d32d8bcedebaef687388002c641948c3dd9f2d80-81x81.png",
        "Swatch of the C10 Silver grey finish.",
        81,
        81,
      ),
      photo: shot(
        "4f926a4e238dfd084bda814b72a8888d32af18b2-1000x1000.webp",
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
        "7daf813afd804ffa76e340e62d9063947d98d908-81x81.png",
        "Swatch of the C24 Red finish.",
        81,
        81,
      ),
      photo: shot(
        "cc85cdcf20cbb5e42c789a96284863bf43869ce5-1000x1000.webp",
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
        "d4d49afc6ce773cbb7168dface2cd307c3dbc0ea-1000x1000.webp",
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
        "c0f8909a574a6f2252e03be3d0a9555d5796b76b-81x81.png",
        "Swatch of the C18 Black finish.",
        81,
        81,
      ),
      photo: shot(
        "f0d5e7276ab9cbbb2c4a0b533f6e317714f7ddbb-1000x1000.webp",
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
        "b0b5e3dac18d4e46267722bffbac1e736607846c-81x81.png",
        "Swatch of the C05 White finish.",
        81,
        81,
      ),
      photo: shot(
        "fbe9f7c31acd0499f1ea1adaf9d7b876ab07935a-1000x1000.webp",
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
        "d32d8bcedebaef687388002c641948c3dd9f2d80-81x81.png",
        "Swatch of the C10 Silver grey finish.",
        81,
        81,
      ),
      photo: shot(
        "10ba81372447efb77d746599956c704db281ff3a-1000x1000.webp",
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
        "7daf813afd804ffa76e340e62d9063947d98d908-81x81.png",
        "Swatch of the C24 Red finish.",
        81,
        81,
      ),
      photo: shot(
        "e28ba631192e8f322ae5a6d2c0423b738cccb7e2-1000x1000.webp",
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
        "42b597ac6dcf079b2737e0ea9d4d71093766a67a-1000x1000.webp",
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
        "20a74ad71b3f66d520faea0a2ba6a523225023f4-161x161.png",
        "Swatch of the C18 Black finish.",
        161,
        161,
      ),
      photo: shot(
        "c637eda0b32f1972ba91af924a6ecce1e54a66e1-1000x1000.webp",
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
        "b0b5e3dac18d4e46267722bffbac1e736607846c-81x81.png",
        "Swatch of the C05 White finish.",
        81,
        81,
      ),
      photo: shot(
        "2236ed1873862baa33b4b377dec7a0fb5e8515eb-1000x1000.webp",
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
        "e23085c429aaca09b9043bee7dd9ec19e894c161-80x80.png",
        "Swatch of the C06 Matt ivory finish.",
        80,
        80,
      ),
      photo: shot(
        "d1d58c048e7ea571ef8e8391d70ef3d9651986b8-1000x1000.webp",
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
        "e8f2ebafd9f625535c76d637571243719f37f24d-80x80.png",
        "Swatch of the C10 Silver grey finish.",
        80,
        80,
      ),
      photo: shot(
        "016a1efa10b5f54e92729d498f613b8fc19f4e1e-1000x1000.webp",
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
        "2d345be3ef7b331e1515424e7b84c60cdf8c1777-80x80.png",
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
        "75e9e3fcfa41f0f955605833cd7d4205fc7c1d90-1000x1000.webp",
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
        "c0f8909a574a6f2252e03be3d0a9555d5796b76b-81x81.png",
        "Swatch of the C18 Black finish.",
        81,
        81,
      ),
      photo: shot(
        "d3d162eb84348f193fb8a347fb62b5e5852ccd94-1000x1000.webp",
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
        "b0b5e3dac18d4e46267722bffbac1e736607846c-81x81.png",
        "Swatch of the C05 White finish.",
        81,
        81,
      ),
      photo: shot(
        "e1b153b3b5723d478b246b92e0d495ea788f4117-1000x1000.webp",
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
        "f2d960ea689c1405a10a362ca61d58ba4d4eea81-80x81.png",
        "Swatch of the C06 Matt ivory finish.",
        80,
        81,
      ),
      photo: shot(
        "bc7f6fabc796d74979da5405cb52838c4c7d1d96-1000x1000.webp",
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
        "d32d8bcedebaef687388002c641948c3dd9f2d80-81x81.png",
        "Swatch of the C10 Silver grey finish.",
        81,
        81,
      ),
      photo: shot(
        "21817f8e90e41093a9fbff9a2ab4e5116d24e159-1000x1000.webp",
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
        "353e2fff713e4a1d4dabf7998eee1a8ace73ec93-80x81.png",
        "Swatch of the C48 Matt petroleum finish.",
        80,
        81,
      ),
      photo: shot(
        "5eebf3eca629174d87295e4363da8860574ab46a-1000x1000.webp",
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
        "3c9bee08542010b02d5491c87806c89a830fe49e-1000x1000.webp",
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
        "20a74ad71b3f66d520faea0a2ba6a523225023f4-161x161.png",
        "Swatch of the C18 Black finish.",
        161,
        161,
      ),
      photo: shot(
        "df41a22c7b143275fc7d6d5adf13e64a998ede84-1000x1000.webp",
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
        "f38c5c0c9b1521122d1df4d4a5e9f1ce566166b9-1000x1000.webp",
        "Macap M2D Silent grinder in C83 Chrome.",
        1000,
        1000,
      ),
    },
  ],
};
