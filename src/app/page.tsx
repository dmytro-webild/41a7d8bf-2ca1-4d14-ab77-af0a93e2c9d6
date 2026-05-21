"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Award, Gauge, Timer, Wind, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="none"
        cardStyle="glass-depth"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Models",
          id: "products",
        },
        {
          name: "Technology",
          id: "features",
        },
        {
          name: "Experience",
          id: "about",
        },
        {
          name: "Stats",
          id: "metrics",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="BMW"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="The Ultimate Driving Machine"
      description="Experience pure precision, exhilarating performance, and unparalleled luxury. Define your journey with BMW."
      testimonials={[
        {
          name: "Alex R.",
          handle: "@alex_r",
          testimonial: "The engineering perfection in every turn is unmatched. Truly the ultimate experience.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-sexy-handsome-fashion-male-model-man-dressed-elegant-suit-black-studio-lights-background_158538-9659.jpg",
        },
        {
          name: "Sarah M.",
          handle: "@sarah_m",
          testimonial: "Sophisticated, fast, and reliable. My favorite brand to drive.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-businesswoman-making-phone-call_23-2147989699.jpg",
        },
        {
          name: "David K.",
          handle: "@david_k",
          testimonial: "Driving isn't just a commute anymore; it's a statement.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/pensive-businessman-with-tattoo-his-arm-sunglasses-dressed-formal-suit-sitting-front-seats-luxury-car_613910-4812.jpg",
        },
        {
          name: "Elena P.",
          handle: "@elena_p",
          testimonial: "Innovative technology meets raw power. Absolute perfection.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-device-table_23-2150994346.jpg",
        },
        {
          name: "Marcus W.",
          handle: "@marcus_w",
          testimonial: "Best handling and comfort I've ever experienced in a premium sedan.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-man-black-suit_23-2148401442.jpg",
        },
      ]}
      tag="BMW Excellence"
      buttons={[
        {
          text: "Explore Models",
          href: "#products",
        },
        {
          text: "Book Test Drive",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/closeup-shot-exterior-details-modern-grey-car_181624-25312.jpg?_wi=1"
      imageAlt="BMW luxury automotive performance vehicle"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/reflection-sky_181624-9195.jpg",
          alt: "Reflection of the sky",
        },
        {
          src: "http://img.b2bpic.net/free-photo/vertical-picture-part-grey-car_181624-33069.jpg",
          alt: "Vertical picture of part of a grey car",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-beautiful-woman-choosing-car-car-showroom_1303-22808.jpg",
          alt: "Young beautiful woman choosing car in a car showroom",
        },
        {
          src: "http://img.b2bpic.net/free-photo/exterior-modern-white-luxury-car_181624-23559.jpg",
          alt: "Exterior of a modern white luxury car",
        },
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-man-gas-station_23-2150697533.jpg",
          alt: "Medium shot man at gas station",
        },
      ]}
      avatarText="Join 50,000+ satisfied BMW drivers worldwide"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureBento
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "iDrive Experience",
          description: "Seamlessly connected, intuitive control centers built for the modern driver.",
          bentoComponent: "media-stack",
          items: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/control-table-spacecraft-from-inside_23-2151828183.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/add-details-car-body-robotic-equipment-makes-assembly-car-modern-car-assembly-factory_645730-656.jpg",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/fast-train_1417-1823.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-shot-exterior-details-modern-grey-car_181624-25312.jpg?_wi=2",
          imageAlt: "bmw idrive cockpit digital display",
        },
        {
          title: "Future Mobility",
          description: "Pushing the boundaries of electric performance with the BMW i Series.",
          bentoComponent: "reveal-icon",
          icon: Zap,
          imageSrc: "http://img.b2bpic.net/free-photo/effect-city-lights-night-from-car_23-2149338536.jpg?_wi=1",
          imageAlt: "bmw idrive cockpit digital display",
        },
        {
          title: "Performance Specs",
          description: "Decades of automotive mastery optimized for the roads of tomorrow.",
          bentoComponent: "3d-task-list",
          items: [
            {
              icon: Gauge,
              label: "Horsepower",
              time: "625hp",
            },
            {
              icon: Timer,
              label: "0-100km/h",
              time: "3.3s",
            },
            {
              icon: Wind,
              label: "Aerodynamics",
              time: "0.23 Cd",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/black-sedan-wet-highway-rain-rainy-drive_169016-69903.jpg?_wi=1",
          imageAlt: "bmw idrive cockpit digital display",
        },
      ]}
      title="Technological Innovation"
      description="Redefining the driving experience through advanced digital integration and sustainable engineering."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "3 Series",
          price: "From $44,500",
          imageSrc: "http://img.b2bpic.net/free-photo/effect-city-lights-night-from-car_23-2149338536.jpg?_wi=2",
        },
        {
          id: "2",
          name: "5 Series",
          price: "From $58,900",
          imageSrc: "http://img.b2bpic.net/free-photo/black-sedan-wet-highway-rain-rainy-drive_169016-69903.jpg?_wi=2",
        },
        {
          id: "3",
          name: "7 Series",
          price: "From $96,400",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-using-digital-tablet-phone_107420-64868.jpg",
        },
        {
          id: "4",
          name: "X5 SUV",
          price: "From $65,200",
          imageSrc: "http://img.b2bpic.net/free-photo/black-suv-autumn-road-car-with-headlights_169016-70231.jpg",
        },
        {
          id: "5",
          name: "M Series",
          price: "From $78,000",
          imageSrc: "http://img.b2bpic.net/free-photo/headlight-lamp-vintage-classic-car_74190-1870.jpg",
        },
        {
          id: "6",
          name: "M8 Coupe",
          price: "From $138,000",
          imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-smiling-hipster-black-man-retro-vintage-style-suit-dancing-hip-hop-disco-night-club-having-fun_285396-10241.jpg",
        },
      ]}
      title="Iconic Models"
      description="Discover the range that sets the benchmark for automotive excellence."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100+",
          title: "Years of Innovation",
          description: "Driving progress since 1916.",
          imageSrc: "http://img.b2bpic.net/free-photo/vintage-bordeaux-sedan-car-driving-road-side-view_114579-5037.jpg",
        },
        {
          id: "m2",
          value: "40+",
          title: "Models Available",
          description: "Tailored to your lifestyle.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-sales-person-car-showroom-by-car_1303-17411.jpg",
        },
        {
          id: "m3",
          value: "150",
          title: "Global Markets",
          description: "Serving drivers worldwide.",
          imageSrc: "http://img.b2bpic.net/free-photo/photo-infiniti-g37-coupe-outdoors_158538-24741.jpg",
        },
      ]}
      title="Performance Excellence"
      description="A legacy built on precision, performance, and worldwide acclaim."
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Heritage"
      title="Feel the Drive"
      description="BMW is more than a car manufacturer; it is a promise of driving pleasure. We bridge the gap between driver and machine, ensuring every journey is an emotional event."
      subdescription="Our legacy continues as we lead the charge into sustainable, electric, and autonomous driving."
      icon={Award}
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-man-doing-pilates_23-2150678566.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "James L.",
          role: "Collector",
          company: "BMW Enthusiasts",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-handsome-smiling-stylish-businessman-dark-background_613910-15034.jpg",
        },
        {
          id: "t2",
          name: "Sophia B.",
          role: "Tech Lead",
          company: "Innovate",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-corporate-woman-suit-standing-street-with-documents-work-laptop-coffee-waiting-nea_1258-119499.jpg",
        },
        {
          id: "t3",
          name: "Arthur P.",
          role: "Manager",
          company: "Growth Partners",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-man-car-dealership_23-2148332984.jpg",
        },
        {
          id: "t4",
          name: "Maria C.",
          role: "Creative",
          company: "Vision Lab",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-unknown-man-posing-studio_23-2149417579.jpg",
        },
        {
          id: "t5",
          name: "Robert S.",
          role: "CEO",
          company: "Velocity",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-having-mobile-talk-while-waiting-electric-car-charge-station-eco-cars_1157-50634.jpg",
        },
        {
          id: "t6",
          name: "Julia D.",
          role: "Designer",
          company: "Pure Studio",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-confident-man_176474-85918.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "99%",
          label: "Customer Satisfaction",
        },
        {
          value: "4.9/5",
          label: "Average Rating",
        },
        {
          value: "50k+",
          label: "Annual Deliveries",
        },
      ]}
      title="Global Acclaim"
      description="Hear from drivers who have experienced the difference firsthand."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How do I book a test drive?",
          content: "Visit your local BMW dealership or use our website to schedule a session with any model.",
        },
        {
          id: "2",
          title: "What are the benefits of electric models?",
          content: "Zero emissions, instant torque, and reduced maintenance costs.",
        },
        {
          id: "3",
          title: "Do you offer financing?",
          content: "Yes, we provide flexible financing options through BMW Financial Services.",
        },
      ]}
      title="Common Questions"
      description="Information you need to start your journey with us."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      tag="Contact Us"
      title="Start Your Journey"
      description="Join the BMW newsletter to receive the latest model updates, news, and exclusive event invitations."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Models",
          items: [
            {
              label: "3 Series",
              href: "#products",
            },
            {
              label: "5 Series",
              href: "#products",
            },
            {
              label: "7 Series",
              href: "#products",
            },
            {
              label: "X5",
              href: "#products",
            },
          ],
        },
        {
          title: "Innovation",
          items: [
            {
              label: "iDrive",
              href: "#features",
            },
            {
              label: "i Series",
              href: "#features",
            },
            {
              label: "Engineering",
              href: "#features",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 BMW Group. All rights reserved."
      bottomRightText="Privacy | Terms | Sitemap"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
