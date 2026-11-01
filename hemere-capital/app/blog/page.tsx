import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbardark";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/motion/PageTransition";
import { BlogList } from "@/components/admin/BlogList";

export default function Home() {
  return (
    <PageTransition>
      <Navbar />
      <main>
        <BlogList />
      </main>
      <Footer />
    </PageTransition>
  );
}
