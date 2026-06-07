"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FooterSimple from '@/components/sections/footer/FooterSimple';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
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

  <div id="shop-all-products" data-section="shop-all-products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "shop-product-1",
          brand: "ZK Sports",
          name: "Velocity Hoodie",
          price: "$89.99",
          rating: 5,
          reviewCount: "245",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-wearing-hoodie_23-2149359805.jpg",
          imageAlt: "Black Velocity Hoodie",
        },
        {
          id: "shop-product-2",
          brand: "ZK Fashion",
          name: "Oversized Graphic Tee",
          price: "$49.99",
          rating: 4,
          reviewCount: "180",
          imageSrc: "http://img.b2bpic.net/free-photo/microperforated-sheet-background-still-life_23-2150260341.jpg",
          imageAlt: "Grey Oversized Graphic Tee",
        },
        {
          id: "shop-product-3",
          brand: "ZK Sports",
          name: "Fusion Joggers",
          price: "$74.99",
          rating: 5,
          reviewCount: "310",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-female-friends-doing-crunches-by-lake_23-2148730656.jpg",
          imageAlt: "Black Fusion Joggers",
        },
        {
          id: "shop-product-4",
          brand: "ZK Fashion",
          name: "Urban Tech Jacket",
          price: "$129.99",
          rating: 4,
          reviewCount: "95",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-visible-abs-doing-fitness_23-2150165203.jpg",
          imageAlt: "Dark Grey Urban Tech Jacket",
        },
        {
          id: "shop-product-5",
          brand: "ZK Sports",
          name: "Performance Shorts",
          price: "$59.99",
          rating: 5,
          reviewCount: "130",
          imageSrc: "http://img.b2bpic.net/free-photo/fitness-woman-earphones-stretching_171337-13403.jpg",
          imageAlt: "Black Performance Shorts",
        },
        {
          id: "shop-product-6",
          brand: "ZK Fashion",
          name: "Minimalist Hoodie",
          price: "$79.99",
          rating: 4,
          reviewCount: "160",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-eating-sushi-park-picnic-nature_169016-22801.jpg",
          imageAlt: "White Minimalist Hoodie",
        },
        {
          id: "shop-product-7",
          brand: "ZK Sports",
          name: "Essentials Tee",
          price: "$39.99",
          rating: 5,
          reviewCount: "210",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-wearing-hoodie-having-her-eyes-closed_23-2148322452.jpg",
          imageAlt: "White Essentials Tee",
        },
        {
          id: "shop-product-8",
          brand: "ZK Fashion",
          name: "Urban Cargo Pants",
          price: "$85.00",
          rating: 4,
          reviewCount: "170",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-standing-front-building-holding-takeaway-coffee-cup-looking-shoulder_23-2148148218.jpg",
          imageAlt: "Model wearing urban cargo pants",
        },
      ]}
      title="Shop All Products"
      description="Browse our complete collection of athletic wear and premium streetwear. Find your next favorite piece."
    />
  </div>

  <div id="about-zk-sports" data-section="about-zk-sports">
      <TextSplitAbout
      useInvertedBackground={false}
      title="About ZK Sports & Fashion"
      description={[
        "ZK Sports & Fashion is where innovation meets style. We design and craft high-performance athletic wear and cutting-edge streetwear for those who demand excellence.",
        "Our collections empower you to move with confidence, whether you're breaking limits in the gym or making a statement on the streets. Discover the ZK difference.",
      ]}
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
