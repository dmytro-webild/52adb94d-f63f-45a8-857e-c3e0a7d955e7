"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';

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

  <div id="get-in-touch" data-section="get-in-touch">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "animated-grid",
      }}
      tag="Contact Us"
      title="We're Here to Help"
      description="Have a question, feedback, or need assistance? Reach out to our dedicated support team. We're always happy to assist you."
      imageSrc="http://img.b2bpic.net/free-photo/liquid-marbling-paint-texture-background-fluid-painting-abstract-texture-intensive-color-mix-wallpaper_1258-93043.jpg"
      imageAlt="Abstract geometric pattern background"
      mediaAnimation="opacity"
      mediaPosition="left"
      inputPlaceholder="Your email"
      buttonText="Send Message"
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq-1",
          title: "What is ZK Sports & Fashion?",
          content: "ZK Sports & Fashion is a premium e-commerce brand specializing in high-performance athletic wear and cutting-edge streetwear. We combine innovative design with quality materials to offer superior comfort and style.",
        },
        {
          id: "faq-2",
          title: "How do I choose the right size?",
          content: "We provide a comprehensive size guide on each product page to help you find your perfect fit. We recommend checking your measurements against our chart for the best results.",
        },
        {
          id: "faq-3",
          title: "What are your shipping options?",
          content: "We offer various shipping options, including standard and expedited delivery, both domestically and internationally. Shipping costs and estimated delivery times are calculated at checkout.",
        },
        {
          id: "faq-4",
          title: "Can I return or exchange an item?",
          content: "Yes, we accept returns and exchanges within 30 days of purchase, provided the items are unworn, unwashed, and have all original tags attached. Please refer to our Returns Policy for full details.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/customer-support-workers-doing-upselling-recommending-products_482257-126163.jpg"
      imageAlt="Abstract image representing customer support and FAQs"
      mediaAnimation="slide-up"
      mediaPosition="right"
      title="Frequently Asked Questions"
      description="Find answers to common questions about our products, orders, and services."
      faqsAnimation="blur-reveal"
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
