/**
 * Holding page shown on macapgrinders.com until launch. src/lib/launch.ts decides when,
 * and src/proxy.ts returns it.
 *
 * It uses the branding of the old macap.it site, not the new design system. It is a whole
 * HTML document, so the root layout, global CSS and fonts of the new site never load here,
 * and nothing here reaches the rest of the site.
 *
 * To remove it after launch, delete this folder and public/holding.
 */

const styles = `
@font-face{font-family:"Macap Elza";font-weight:400;font-display:swap;src:url("/holding/elza-regular.woff2") format("woff2")}
@font-face{font-family:"Macap Elza";font-weight:700;font-display:swap;src:url("/holding/elza-bold.woff2") format("woff2")}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{display:flex;flex-direction:column;min-height:100vh;min-height:100svh;margin:0;border-top:12px solid #1d1d1b;background:#fff;color:#1d1d1b;font:400 .875rem/1.5 "Macap Elza",Arial,sans-serif}
header,footer{padding:20px;text-align:center}
img{display:block}
header img{width:150px;height:auto;margin:0 auto}
main{display:flex;flex:1;flex-direction:column;padding:0 20px}
h1{margin:0;padding:12px 0 28px;font-size:clamp(1.5rem,3.2vw,2.5rem);font-weight:700;line-height:1.2;text-align:center;text-wrap:balance}
.photo{position:relative;flex:1;min-height:280px;overflow:hidden;border-radius:20px;background:#0b0b0b}
.photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:75% 50%}
p{margin:0}
@media (min-width:900px){
header img{width:200px}
main{padding:0 32px}
}
`;

const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>New website coming soon | Macap</title>
<meta name="description" content="New Macap website coming soon.">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#1d1d1b">
<meta property="og:title" content="New website coming soon | Macap">
<meta property="og:image" content="https://macapgrinders.com/holding/share.jpg">
<link rel="icon" href="/holding/favicon.ico">
<link rel="preload" href="/holding/elza-bold.woff2" as="font" type="font/woff2" crossorigin>
<style>${styles}</style>
</head>
<body>
<header><img src="/holding/macap-logo.svg" alt="Macap" width="293" height="46"></header>
<main>
<h1>New website coming soon.</h1>
<div class="photo"><img src="/holding/supra-g-series-1400.webp" srcset="/holding/supra-g-series-700.webp 700w, /holding/supra-g-series-1400.webp 1400w" sizes="(min-width:900px) calc(100vw - 64px), calc(100vw - 40px)" width="1400" height="1050" alt="White Macap Supra G Series coffee grinder" fetchpriority="high"></div>
</main>
<footer><p>Macap SRL. P.IVA 03336810274</p></footer>
</body>
</html>
`;

export function holdingPage(): Response {
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      // Never kept by a browser or the CDN, so nobody sees it after midnight on launch day.
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
