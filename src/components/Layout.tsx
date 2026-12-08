import { Outlet } from "react-router-dom";
import NavbarPillCollapse from "@/components/navbars/NavbarPillCollapse";
import FooterCycleWordmark from "@/components/sections/footer/FooterCycleWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="square" data-card="outline" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPillCollapse
          brand="NANO"
          avatarSrc="https://images.pexels.com/photos/8727530/pexels-photo-8727530.jpeg?auto=compress&w=400"
          navItems={[
            {
              name: "About",
              href: "#about"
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
          titleLead="We notice the"
          cycleWords={[
            "details.",
            "nuances.",
            "perspectives."
          ]}
          titleQuiet="that make talent distinctive."
          contacts={[
            {
              label: "Email",
              text: "rayabusinessonly@gmail.com",
              href: "mailto:rayabusinessonly@gmail.com"
            },
            {
              label: "Studio",
              text: "Keizersgracht 421, Amsterdam",
              href: "#"
            }
          ]}
          socials={[
            {
              text: "Instagram",
              href: "https://instagram.com/nanomodelagency"
            }
          ]}
          links={[
            {
              text: "About",
              href: "#about"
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
          copyright="© 2026 NANO Model Agency. KVK 42240677."
          socialsLabel="Social"
          menuTitle="Navigation"
        />
      </footer>
    </div>
  );
}
