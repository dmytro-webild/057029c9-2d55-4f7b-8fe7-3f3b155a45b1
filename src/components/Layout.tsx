import { Outlet } from "react-router-dom";
import NavbarPillCollapse from "@/components/navbars/NavbarPillCollapse";
import FooterCycleWordmark from "@/components/sections/footer/FooterCycleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="square" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPillCollapse
          brand="NANO"
          avatarSrc="https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796736742899-y6ri6yir.png"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Method",
              href: "#signature-method"
            },
            {
              name: "Talent",
              href: "#work"
            },
            {
              name: "Terms",
              href: "#pricing"
            },
            {
              name: "Apply",
              href: "#services"
            }
          ]}
          cta={{
            text: "Contact",
            href: "#contact-booking-card"
          }}
        />
      </header>
      <main className="flex-grow" data-button="square" data-card="outline" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterCycleWordmark
          brand="NANO"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796736742899-y6ri6yir.png"
          titleLead="We notice the"
          cycleWords={[
            "details.",
            "nuances.",
            "perspectives."
          ]}
          titleQuiet="that make talent distinctive."
          contacts={[
            {
              label: "Founder & Director",
              text: "Raya Hassan",
              href: "mailto:rayabusinessonly@gmail.com"
            },
            {
              label: "Email",
              text: "rayabusinessonly@gmail.com",
              href: "mailto:rayabusinessonly@gmail.com"
            },
            {
              label: "Studio Address",
              text: "Keizersgracht 421, Amsterdam, Netherlands",
              href: "https://maps.google.com/?q=Keizersgracht+421+Amsterdam"
            }
          ]}
          socials={[
            {
              text: "@nanomodelagency",
              href: "https://instagram.com/nanomodelagency"
            }
          ]}
          links={[
            {
              text: "About",
              href: "#about"
            },
            {
              text: "Signature Method",
              href: "#signature-method"
            },
            {
              text: "Talent",
              href: "#work"
            },
            {
              text: "How We Work",
              href: "#pricing"
            },
            {
              text: "Apply",
              href: "#services"
            },
            {
              text: "Contact",
              href: "#contact-booking-card"
            }
          ]}
          copyright="© 2026 NANO Model Agency. Founded by Raya Hassan. KVK 42240677."
          socialsLabel="Instagram"
          menuTitle="Navigation"
        />
      </footer>
    </div>
  );
}
