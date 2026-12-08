import HeroCardHand from "@/components/sections/hero/HeroCardHand";
import AboutPortraitHistory from "@/components/sections/about/AboutPortraitHistory";
import SignatureMethodDetailStudy from "@/components/sections/signature/SignatureMethodDetailStudy";
import GalleryCardHandGrid from "@/components/sections/gallery/GalleryCardHandGrid";
import PricingTiltedCard from "@/components/sections/pricing/PricingTiltedCard";
import FeaturesToolStackList from "@/components/sections/features/FeaturesToolStackList";
import ContactBookingCard from "@/components/sections/contact/ContactBookingCard";
import LaunchfolioLoader from "@/components/kit/LaunchfolioLoader";

export default function HomePage() {
  return (
    <>
      <LaunchfolioLoader
        name="NANO"
        role="Editorial Model Agency"
      />

      {/* Block: Hero */}
      <div id="home" data-webild-section="HeroCardHand" data-webild-section-id="HeroCardHand-1" data-section="home" data-scene>
        <HeroCardHand
          introDelay={0.25}
          availability="Amsterdam • Runway & Editorial"
          titleQuiet="The agency that casts"
          title="by the detail."
          descriptionLead="NANO discovers beauty at a microscopic level."
          description="Bringing subtle features into focus and magnifying them beyond what the naked eye first sees. Operating from Amsterdam for global fashion clients."
          primaryButton={{
            text: "Apply to agency",
            href: "#services",
            avatarSrc: "https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796736742898-5yt79tco.jpg"
          }}
          secondaryButton={{
            text: "Signature Method",
            href: "#signature-method"
          }}
          images={[
            {
              src: "https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796736742899-y6ri6yir.png",
              alt: "NANO logo mark card - Detail Study symbol"
            },
            {
              src: "https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796736742898-5yt79tco.jpg",
              alt: "Raya Hassan - NANO Founder & Visual Reference"
            },
            {
              src: "https://img.b2bpic.net/free-photo/high-fashion-look-glamor-closeup-portrait-beautiful-sexy-stylish-brunette-caucasian-young-woman-model-with-bright-makeup_158538-2907.jpg",
              alt: "High fashion editorial portrait"
            },
            {
              src: "https://img.b2bpic.net/free-photo/natural-abstract-shadows_23-2149054742.jpg",
              alt: "Minimalist abstract architectural detail"
            }
          ]}
        />
      </div>

      {/* Block: About */}
      <div id="about" data-webild-section="AboutPortraitHistory" data-webild-section-id="AboutPortraitHistory-1" data-section="about">
        <AboutPortraitHistory
          titleQuiet="Discovering beauty at a"
          title="microscopic level."
          imageSrc="https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796736742898-5yt79tco.jpg?_wi=1"
          imageAlt="Raya Hassan - Founder & Agency Director"
          name="Raya Hassan"
          role="Founder & Agency Director"
          signatureSrc="https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796736742899-y6ri6yir.png"
          signatureAlt="NANO Identity Ring Mark"
          socials={[
            {
              text: "@nanomodelagency",
              href: "https://instagram.com/nanomodelagency"
            },
            {
              text: "rayabusinessonly@gmail.com",
              href: "mailto:rayabusinessonly@gmail.com"
            },
            {
              text: "Keizersgracht 421, Amsterdam",
              href: "#contact-booking-card"
            }
          ]}
          paragraphs={[
            {
              lead: "Microscopic detail discovery.",
              text: "Nano is about discovering beauty at a microscopic level: the subtle details that make each model distinctive, even when they are difficult to name. It brings those details into focus and magnifies them beyond what the naked eye first sees, revealing qualities that models may not yet recognise in themselves."
            },
            {
              lead: "Unexplained attraction.",
              text: "Nano is drawn to the excitement of seeing someone whose beauty captures attention before it can be explained. Rather than reducing that feeling to a fixed standard, the agency explores the features, expressions and presence that make it memorable."
            },
            {
              lead: "High-fashion & editorial narrative.",
              text: "Nano envisions working across high-fashion runway shows and editorial photography, where a model’s presence becomes part of a larger visual story. Its creative direction moves in both directions: translating the feeling of attraction into a narrative, and using a narrative to reveal a model’s distinctive appeal."
            },
            {
              lead: "Casting by character & tension.",
              text: "Casting is central to this process. Each model is chosen not only for individual beauty, but also for the character and feeling they bring to an image or a runway. Nano is interested in both an elusive, otherworldly beauty that is difficult to explain and a more conventional beauty whose appeal is immediately recognisable. Both can become powerful starting points for storytelling and deep aesthetic portrayal."
            }
          ]}
        />
      </div>

      {/* Block: Signature Method Detail Study */}
      <div id="signature-method" data-webild-section="SignatureMethodDetailStudy" data-webild-section-id="SignatureMethodDetailStudy-1" data-section="signature-method">
        <SignatureMethodDetailStudy
          titleQuiet="Signature Method"
          title="The Detail Study"
          subtitleLead="Magnifying small details."
          subtitle="Our casting and creative direction process explores the productive tension between extreme conventionality and subtle deviation."
          steps={[
            {
              step: "01",
              title: "Detail Micro-Study",
              lead: "Microscopic Observation.",
              description: "Isolating and magnifying unrepeatable facial structure, subtle expressions, and presence that standard casting metrics miss.",
              icon: "Search",
              tag: "Discovery"
            },
            {
              step: "02",
              title: "Casting Tension",
              lead: "Conventionality & Deviation.",
              description: "Balancing immediately recognisable elegance with elusive, otherworldly features to build compelling visual narratives.",
              icon: "Sliders",
              tag: "Equilibrium"
            },
            {
              step: "03",
              title: "Bi-Directional Direction",
              lead: "Narrative Translation.",
              description: "Translating visceral attraction into high-fashion storytelling, while leveraging editorial concepts to illuminate a model's intrinsic traits.",
              icon: "Sparkles",
              tag: "Creative"
            },
            {
              step: "04",
              title: "Runway & Editorial",
              lead: "High-Fashion Storytelling.",
              description: "Positioning talent in international runway shows, lookbooks, and high-fashion editorial spreads with global fashion houses.",
              icon: "Layers",
              tag: "Placement"
            }
          ]}
          rulesTitle="Rules of Conventionality & Deviation"
          rules={[
            {
              title: "Conventionality vs. Otherworldly Beauty",
              text: "NANO values both immediately recognisable conventional beauty and elusive, otherworldly beauty. Either trait serves as a powerful starting point for visual storytelling."
            },
            {
              title: "Character & Presence Over Fixed Standards",
              text: "Models are chosen for the emotional character and presence they bring to an image or runway, rather than rigid dimensional templates."
            },
            {
              title: "Two-Way Creative Translation",
              text: "Creative direction translates attraction into narrative, while simultaneously using high-fashion narrative to reveal a model’s unstated appeal."
            },
            {
              title: "Ethical & Transparent Roster Rules",
              text: "Strictly 18+ adult representation with non-exclusive agreements, zero sign-up fees, and no commission deducted from model earnings."
            }
          ]}
        />
      </div>

      {/* Roster & Talent */}
      <div id="work" data-webild-section="GalleryCardHandGrid" data-webild-section-id="GalleryCardHandGrid-1" data-section="work" data-scene data-gallery>
        <GalleryCardHandGrid
          titleQuiet="Selected"
          title="Represented talent"
          items={[
            {
              title: "Anya",
              category: "Editorial / 178 cm",
              imageSrc: "https://img.b2bpic.net/free-photo/abstract-geometric-wavy-folds-background_1048-15952.jpg",
              imageAlt: "abstract geometric wavy folds background",
              href: "#contact-booking-card"
            },
            {
              title: "Bram",
              category: "Runway / 188 cm",
              imageSrc: "https://img.b2bpic.net/free-photo/senior-male-fashion-designer-trying-coat-his-customer-shop_23-2148180346.jpg",
              imageAlt: "Senior male fashion designer trying coat over his customer in the shop",
              href: "#contact-booking-card"
            },
            {
              title: "Celine",
              category: "Editorial / 175 cm",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-white-t-shirt-mockup_53876-102812.jpg",
              imageAlt: "Woman in a white t-shirt mockup",
              href: "#contact-booking-card"
            },
            {
              title: "Daan",
              category: "Runway / 185 cm",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-asian-woman-yellow-dress-posing-outdoors-city_23-2149086941.jpg",
              imageAlt: "Portrait of beautiful asian woman in yellow dress posing outdoors in the city",
              href: "#contact-booking-card"
            },
            {
              title: "Elena",
              category: "Editorial / 177 cm",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-ballerina-s-dress-light-soft-loft-with-daylight_633478-1282.jpg",
              imageAlt: "Woman in ballerina's dress in light soft loft with daylight",
              href: "#contact-booking-card"
            },
            {
              title: "Felix",
              category: "Runway / 186 cm",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-cool-man-with-sunglasses-outdoors_23-2149409739.jpg",
              imageAlt: "Medium shot cool man with sunglasses outdoors",
              href: "#contact-booking-card"
            }
          ]}
          viewAll={{
            text: "Request booking",
            href: "#contact-booking-card"
          }}
        />
      </div>

      {/* How We Work / Terms */}
      <div id="pricing" data-webild-section="PricingTiltedCard" data-webild-section-id="PricingTiltedCard-1" data-section="pricing">
        <PricingTiltedCard
          titleQuiet="Transparent terms."
          title="How we operate."
          noteLead="No hidden model fees."
          note="Direct client service agreements with clear terms and zero model commission."
          pitch={{
            badge: "Model Terms",
            quiet: "Zero fees for models,",
            text: "full creative independence.",
            status: "18+ adults only",
            title: "Model agreement",
            description: "Non-exclusive contracts with transparent conditions and zero sign-up fees or commission deductions."
          }}
          plan={{
            name: "Model representation",
            descriptionLead: "Ethical agency practice.",
            description: "Transparent agreements for fashion talent seeking non-exclusive editorial and runway representation.",
            price: "€0",
            period: "joining fee",
            features: [
              "Non-exclusive contracts",
              "Zero commission taken",
              "No joining or photo fees",
              "Adults 18+ representation",
              "Direct transparent terms"
            ],
            cta: {
              text: "Apply now",
              href: "#services"
            }
          }}
          altPlan={{
            name: "Client booking",
            descriptionLead: "Editorial and runway.",
            description: "Direct talent booking for editorial fashion campaigns, lookbooks, and runway shows.",
            features: [
              "Direct service agreements",
              "Editorial & runway talent",
              "Transparent day rates",
              "Clear usage rights"
            ],
            cta: {
              text: "Book talent",
              href: "#contact-booking-card"
            }
          }}
        />
      </div>

      {/* Apply / Submission Criteria */}
      <div id="services" data-webild-section="FeaturesToolStackList" data-webild-section-id="FeaturesToolStackList-1" data-section="services">
        <FeaturesToolStackList
          titleQuiet="Join our roster"
          title="Apply for representation."
          toolsLabel="Submission criteria"
          tools={[
            {
              name: "Daylight",
              icon: "Sun"
            },
            {
              name: "No makeup",
              icon: "Sparkles"
            },
            {
              name: "No filters",
              icon: "Eye"
            },
            {
              name: "Adults 18+",
              icon: "User"
            },
            {
              name: "Zero fees",
              icon: "CheckCircle"
            }
          ]}
          items={[
            {
              title: "Three daylight photos",
              description: "Submit three natural photos taken in daylight with no makeup, styling, or digital retouches.",
              icon: "Camera"
            },
            {
              title: "Short personal note",
              description: "Include your age, height, current city, and contact info so our bookers can respond.",
              icon: "FileText"
            },
            {
              title: "Zero application fees",
              description: "NANO never charges models to apply, test, or sign. Representation is always fee-free.",
              icon: "ShieldCheck"
            },
            {
              title: "Private applicant data",
              description: "Your contact details and submission photos remain strictly confidential with our team.",
              icon: "Lock"
            }
          ]}
        />
      </div>

      {/* Block: Contact Information */}
      <div id="contact-booking-card" data-webild-section="ContactBookingCard" data-webild-section-id="ContactBookingCard-1" data-section="contact-booking-card">
        <ContactBookingCard
          titleQuiet="Direct Studio Contact"
          title="Client & editorial booking"
          fields={{
            name: "Your name",
            email: "Email address",
            message: "Project or booking brief"
          }}
          submitText="Submit inquiry"
          successText="Thank you. We will respond promptly."
          sendingText="Sending..."
          errorText="Unable to send. Please retry."
          cardQuiet="Agency Founder"
          cardTitle="Raya Hassan — NANO"
          cardDescription="Keizersgracht 421, Amsterdam, Netherlands. Direct email: rayabusinessonly@gmail.com | Instagram: @nanomodelagency"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796736742898-5yt79tco.jpg?_wi=2"
          imageAlt="Raya Hassan - NANO Founder & Agency Director"
          cta={{
            text: "@nanomodelagency",
            href: "https://instagram.com/nanomodelagency"
          }}
        />
      </div>
    </>
  );
}
