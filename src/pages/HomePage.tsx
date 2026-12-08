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
          logoSrc="https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796740461033-z10gncyd.png"
          availability="Amsterdam • Runway & Editorial"
          titleQuiet="We notice the"
          title="details."
          descriptionLead="Editorial & runway agency based in Amsterdam."
          description="Magnifying the subtle features that make each talent distinctive."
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
              src: "https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796740461033-z10gncyd.png",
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
          signatureSrc="https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796740461033-z10gncyd.png"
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
              text: "Amsterdam",
              href: "#contact-booking-card"
            }
          ]}
          paragraphs={[
            {
              lead: "Microscopic detail.",
              text: "NANO focuses on the subtle features that make a person distinctive — magnifying details beyond what the naked eye first sees."
            },
            {
              lead: "Casting by presence.",
              text: "We cast for runway and editorial photography, exploring the productive tension between conventional elegance and elusive, otherworldly character."
            }
          ]}
        />
      </div>

      {/* Block: Signature Method Detail Study */}
      <div id="signature-method" data-webild-section="SignatureMethodDetailStudy" data-webild-section-id="SignatureMethodDetailStudy-1" data-section="signature-method">
        <SignatureMethodDetailStudy
          titleQuiet="Signature Method"
          title="The Detail Study"
          subtitleLead="Magnifying nuance."
          subtitle="Casting at the intersection of conventional elegance and subtle deviation."
          steps={[
            {
              step: "01",
              title: "Detail Micro-Study",
              lead: "Microscopic observation.",
              description: "Isolating unrepeatable facial structure, subtle expressions, and presence.",
              icon: "Search",
              tag: "Discovery"
            },
            {
              step: "02",
              title: "Casting Tension",
              lead: "Elegance & deviation.",
              description: "Balancing immediate recognisability with elusive, otherworldly traits.",
              icon: "Sliders",
              tag: "Equilibrium"
            },
            {
              step: "03",
              title: "Narrative Translation",
              lead: "Visual storytelling.",
              description: "Translating visceral attraction into high-fashion editorial imagery.",
              icon: "Sparkles",
              tag: "Creative"
            },
            {
              step: "04",
              title: "Runway & Editorial",
              lead: "Global placement.",
              description: "Positioning talent with international fashion houses and runway shows.",
              icon: "Layers",
              tag: "Placement"
            }
          ]}
          rulesTitle="Casting Principles"
          rules={[
            {
              title: "Conventionality & Deviation",
              text: "NANO values both immediate conventional elegance and elusive, otherworldly traits."
            },
            {
              title: "Character & Presence",
              text: "Models are chosen for emotional presence and individual character rather than rigid templates."
            },
            {
              title: "Bi-Directional Direction",
              text: "Translating attraction into narrative, while using editorial concept to reveal a model's intrinsic appeal."
            },
            {
              title: "Ethical Representation",
              text: "Strictly 18+ adults only, non-exclusive agreements, zero sign-up fees, and no commission taken from models."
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
            },
            {
              title: "Kane",
              category: "Runway / 189 cm",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NBch7RtNjYOTgmO5ZFkE8Iy88B/uploaded-1796747724312-jqzd55wf.jpg",
              imageAlt: "Kane - NANO Model (189 cm)",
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
          noteLead="Ethical representation."
          note="Zero model fees, zero commission, non-exclusive contracts."
          pitch={{
            badge: "Model Terms",
            quiet: "Zero fees for models,",
            text: "18+ adults only.",
            status: "18+ adults only",
            title: "Model agreement",
            description: "Non-exclusive contracts with zero sign-up fees or commission deductions."
          }}
          plan={{
            name: "Model representation",
            descriptionLead: "Fee-free roster.",
            description: "Non-exclusive contracts for fashion talent seeking editorial and runway representation.",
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
            descriptionLead: "Runway & campaigns.",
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
              description: "Submit three natural daylight photos. No makeup, styling, or retouches.",
              icon: "Camera"
            },
            {
              title: "Short personal note",
              description: "Include your age, height, current city, and contact info.",
              icon: "FileText"
            },
            {
              title: "Zero application fees",
              description: "NANO never charges models to apply, test, or sign.",
              icon: "ShieldCheck"
            },
            {
              title: "Private applicant data",
              description: "Your details remain strictly confidential with our team.",
              icon: "Lock"
            }
          ]}
        />
      </div>

      {/* Block: Contact Information */}
      <div id="contact-booking-card" data-webild-section="ContactBookingCard" data-webild-section-id="ContactBookingCard-1" data-section="contact-booking-card">
        <ContactBookingCard
          titleQuiet="Studio Contact"
          title="Client & model inquiries"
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
          cardDescription="Amsterdam. Email: rayabusinessonly@gmail.com | Instagram: @nanomodelagency"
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
