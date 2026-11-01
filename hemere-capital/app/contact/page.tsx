import dynamic from "next/dynamic";
import { Navbar } from "@/components/layout/Navbardark";
import { Footer } from "@/components/layout/Footer";
import { FormContact } from "@/components/contact/Formcontact";
import { PageTransition } from "@/components/motion/PageTransition";

export default function Contact() {
  return (
    <PageTransition>
      <Navbar />
      <main>
        <FormContact />
      </main>
      <Footer />
    </PageTransition>
  );
}
