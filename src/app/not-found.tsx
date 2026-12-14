import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { NotFoundContent } from "@/components/site/not-found-content";
import { ThemeFrame } from "@/components/site/theme-frame";
import { loadShell } from "@/sanity/lib/load";

export const metadata = { title: "Page not found" };

export default async function NotFound() {
  const shell = await loadShell("published");
  return (
    <ThemeFrame>
      <Header links={shell.settings.navigation} />
      <main id="content" className="flex-1">
        <NotFoundContent />
      </main>
      <Footer shell={shell} />
    </ThemeFrame>
  );
}
