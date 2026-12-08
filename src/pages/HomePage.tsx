import HeroCardHand from "@/components/sections/hero/HeroCardHand";
import AboutPortraitHistory from "@/components/sections/about/AboutPortraitHistory";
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

      <div id="home" data-webild-section="HeroCardHand" data-webild-section-id="HeroCardHand-1" data-section="home" data-scene>
        <HeroCardHand
          introDelay={0.25}
          availability="Amsterdam Model Agency"
          titleQuiet="We notice"
          title="the details."
          descriptionLead="Editorial fashion agency in Amsterdam."
          description="Focusing on distinctive talent and transparent representation for runway and editorial clients worldwide."
          primaryButton={{
            text: "Apply to agency",
            href: "#services",
            avatarSrc: "https://img.b2bpic.net/free-photo/beauty-young-woman-wears-white-shirt-portrait_633478-1300.jpg"
          }}
          images={[
            {
              src: "https://img.b2bpic.net/free-photo/natural-abstract-shadows_23-2149054742.jpg",
              alt: "minimalist abstract architectural line background"
            },
            {
              src: "https://img.b2bpic.net/free-photo/white-abstract-architectural-detail-against-blue-sky_23-2148139871.jpg",
              alt: "white architectural arches against blue sky"
            },
            {
              src: "https://img.b2bpic.net/free-photo/side-view-male-performer-suit-sneakers-posing-while-holding-blazer-open_23-2148418018.jpg",
              alt: "Side view of male performer in suit and sneakers posing while holding blazer open"
            },
            {
              src: "https://img.b2bpic.net/free-photo/high-fashion-look-glamor-closeup-portrait-beautiful-sexy-stylish-brunette-caucasian-young-woman-model-with-bright-makeup_158538-2907.jpg",
              alt: "High fashion look.glamor closeup portrait of beautiful sexy stylish brunette Caucasian young woman model with bright makeup"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="AboutPortraitHistory" data-webild-section-id="AboutPortraitHistory-1" data-section="about">
        <AboutPortraitHistory
          titleQuiet="Focused on"
          title="unspoken details."
          imageSrc="https://img.b2bpic.net/free-photo/portrait-beautiful-woman-posing-with-blue-jacket_23-2149020769.jpg"
          imageAlt="Portrait of beautiful woman posing with a blue jacket"
          name="Leah Okafor"
          role="Founder & Director"
          socials={[
            {
              text: "Instagram",
              href: "https://instagram.com/nanomodelagency"
            },
            {
              text: "Email",
              href: "mailto:rayabusinessonly@gmail.com"
            }
          ]}
          paragraphs={[
            {
              lead: "We notice the subtle traits.",
              text: "NANO brings focus to individual traits that make a model memorable on runway and editorial layouts."
            },
            {
              lead: "Raw, quiet confidence over hype.",
              text: "We avoid empty promises and focus on transparent communication and long-term relationships with clients."
            },
            {
              lead: "Based in Amsterdam.",
              text: "Operating from Keizersgracht, we connect distinctive editorial talent with global fashion houses."
            }
          ]}
        />
      </div>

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

      <div id="contact-booking-card" data-webild-section="ContactBookingCard" data-webild-section-id="ContactBookingCard-1" data-section="contact-booking-card">
        <ContactBookingCard
          title="Client and editorial booking"
          fields={{
            name: "Your name",
            email: "Email address",
            message: "Inquiry details"
          }}
          submitText="Submit inquiry"
          successText="Thank you. We will respond promptly."
          sendingText="Sending..."
          errorText="Unable to send. Please retry."
          cardTitle="Direct agency contacts"
          cta={{
            text: "Follow @nanomodelagency",
            href: "#"
          }}
        />
      </div>
    </>
  );
}
