"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterSimple from '@/components/sections/footer/FooterSimple';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import TeamCardFive from '@/components/sections/team/TeamCardFive';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSmall"
        background="grid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Home",
          id: "/",
        },
        {
          name: "Shop",
          id: "/shop",
        },
        {
          name: "About",
          id: "/about",
        },
        {
          name: "Contact",
          id: "/contact",
        },
      ]}
      brandName="ZK Sports & Fashion"
      button={{
        text: "Cart",
      }}
      animateOnLoad={true}
    />
  </div>

  <div id="about-us" data-section="about-us">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Our Story: The Journey of ZK"
      description={[
        "Founded on the principle that performance and style should never be compromised, ZK Sports & Fashion began with a vision to revolutionize the activewear and streetwear landscape. We noticed a gap in the market for garments that truly excel in both functionality and aesthetics.",
        "From humble beginnings, our brand has grown by relentlessly pursuing innovative fabrics, ergonomic designs, and a fashion-forward approach. Every stitch, every cut, and every detail is a testament to our commitment to quality and our dedication to our community. Join us as we continue to push the boundaries of modern fashion and athletic wear.",
      ]}
    />
  </div>

  <div id="our-vision" data-section="our-vision">
      <MetricCardTwo
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "metric-1",
          value: "10K+",
          description: "Satisfied Customers Worldwide",
        },
        {
          id: "metric-2",
          value: "99%",
          description: "Premium Quality Materials",
        },
        {
          id: "metric-3",
          value: "20+",
          description: "Exclusive Collections Released",
        },
      ]}
      title="Our Vision & Impact"
      description="Driven by innovation, sustainability, and community. We're shaping the future of fashion."
    />
  </div>

  <div id="our-team" data-section="our-team">
      <TeamCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      team={[
        {
          id: "member-1",
          name: "Zackary King",
          role: "Founder & CEO",
          imageSrc: "http://img.b2bpic.net/free-photo/excited-brunette-curly-darkskinned-woman-white-jacket-pants-smiles-widely-leans-desk-charming-lady-holds-phone-poses-fashion-designer-office_197531-27851.jpg",
          imageAlt: "Portrait of Zackary King, Founder and CEO",
        },
        {
          id: "member-2",
          name: "Kiera Stone",
          role: "Head of Design",
          imageSrc: "http://img.b2bpic.net/free-photo/two-female-designers-work_1301-1768.jpg",
          imageAlt: "Portrait of Kiera Stone, Head of Design",
        },
        {
          id: "member-3",
          name: "Liam Hayes",
          role: "Product Lead",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-mechanic-workshop_329181-11863.jpg",
          imageAlt: "Portrait of Liam Hayes, Product Lead",
        },
      ]}
      title="Meet the Minds Behind ZK"
      description="Our passionate team is dedicated to bringing you the best in sports and fashion. Driven by creativity and a love for innovation."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "All Products",
              href: "/shop",
            },
            {
              label: "Athletic Wear",
              href: "/shop#athletic",
            },
            {
              label: "Streetwear",
              href: "/shop#streetwear",
            },
            {
              label: "New Arrivals",
              href: "/shop#new-arrivals",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "/about",
            },
            {
              label: "Our Vision",
              href: "/about#vision",
            },
            {
              label: "Contact Us",
              href: "/contact",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQ",
              href: "/contact#faq",
            },
            {
              label: "Shipping & Returns",
              href: "#",
            },
            {
              label: "Size Guide",
              href: "#",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 ZK Sports & Fashion. All rights reserved."
      bottomRightText="Built with passion."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
