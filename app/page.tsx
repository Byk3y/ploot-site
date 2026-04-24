import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Cocoa } from "@/components/Cocoa";
import { Voice } from "@/components/Voice";
import { Pricing } from "@/components/Pricing";
import { Waitlist } from "@/components/Waitlist";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  const appStoreUrl = process.env.APP_STORE_URL;
  return (
    <>
      <Nav variant="home" />
      <main id="main">
        <Hero appStoreUrl={appStoreUrl} />
        <Features />
        <Cocoa />
        <Voice />
        <Pricing />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
