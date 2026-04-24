import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The terms of using Ploot, written in English. No lawyer voice unless we absolutely have to.",
};

const updated = "2026-04-01";

export default function TermsPage() {
  return (
    <>
      <Nav variant="blog" />
      <main id="main" className="legal">
        <span className="eyebrow">terms of service</span>
        <h1>the deal, in plain english.</h1>
        <p className="meta">last updated · {updated}</p>

        <p>
          This page is the agreement between you and Ploot. We&apos;ve done
          our best to write it without lawyer voice. If something here is
          confusing, email{" "}
          <a href="mailto:hi@ploot.app">hi@ploot.app</a> and we&apos;ll fix
          the wording.
        </p>

        <h2>using the app</h2>
        <p>
          Ploot is free to use. You can put whatever tasks you want in it
          (within reason — don&apos;t try to use your grocery list to commit
          a crime). We&apos;re not responsible for the content of your
          tasks. That&apos;s your to-do list, not ours.
        </p>

        <h2>ploot plus (the paid tier)</h2>
        <p>
          If you subscribe to Ploot Plus, you&apos;re paying Apple (via
          in-app purchase), and Apple pays us. You can cancel any time from
          your Apple ID subscription settings — we can&apos;t cancel it for
          you, because we don&apos;t run the billing. If Plus stops working
          for you for reasons that are our fault, email us and we&apos;ll
          sort it out.
        </p>

        <h2>what we promise</h2>
        <p>
          We&apos;ll try to keep the app working and the waitlist email
          promise intact (one email, with the App Store link, when we
          launch). That&apos;s it. We&apos;re a small team. We don&apos;t
          guarantee uptime, 24/7 support, or that the app will meet every
          need — just that we&apos;ll try our best and be honest when we
          mess up.
        </p>

        <h2>what we don&apos;t promise</h2>
        <p>
          That the app will never crash. That a feature you love will stay
          forever. That we&apos;ll never change pricing (we&apos;ll give
          notice if we do). That Ploot will make you a productive person —
          that part&apos;s up to you.
        </p>

        <h2>if something goes wrong</h2>
        <p>
          If the app loses your data, we&apos;re sorry. Ploot stores
          everything locally on your phone, which means iOS&apos;s backup
          system (iCloud or your encrypted iTunes/Finder backup) is what
          protects you. We can&apos;t recover anything that didn&apos;t get
          backed up. That&apos;s a trade-off for keeping your tasks
          private.
        </p>

        <h2>the boring legal bit</h2>
        <p>
          To the extent allowed by law, Ploot is provided &quot;as
          is&quot;, without warranty of any kind, and our liability is
          limited to whatever you paid us (which is probably zero, maybe
          $18). This paragraph is the one the lawyer made us write.
        </p>

        <h2>changes</h2>
        <p>
          If we update these terms, we&apos;ll post the new version here and
          update the date at the top. Material changes get an email.
        </p>

        <p>
          Questions? <a href="mailto:hi@ploot.app">hi@ploot.app</a>. Thanks
          for being here.
        </p>
      </main>
      <Footer />
    </>
  );
}
