import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CookieBanner } from "@/components/site/CookieBanner";
import { NAVIGATION } from "@/lib/site";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar links={NAVIGATION} />
      <main>{children}</main>
      <Footer />
      <CookieBanner />
    </>
  );
}
