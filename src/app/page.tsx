"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';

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

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "animated-grid",
      }}
      title="ELEVATE YOUR MOTION."
      description="Discover cutting-edge athletic wear and premium streetwear designed for peak performance and style. Experience the fusion of comfort and innovation."
      buttons={[
        {
          text: "Shop Now",
          href: "/shop",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/people-playing-basketball_23-2149231778.jpg"
      imageAlt="Dynamic athletic model in ZK Sports and Fashion apparel"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/warming-up-beach_23-2148023812.jpg",
          alt: "Warming up at the beach",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-stretching-night-city_23-2149285662.jpg",
          alt: "Woman stretching at night in the city",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-man-athletic-wear-posing-stairs-outdoors_23-2148773869.jpg",
          alt: "Front view of man in athletic wear posing on stairs outdoors",
        },
        {
          src: "http://img.b2bpic.net/free-photo/adult-training-body-building_23-2149661001.jpg",
          alt: "Adult training for body building",
        },
        {
          src: "http://img.b2bpic.net/free-photo/full-view-male-man-street-look-camera_197531-33432.jpg",
          alt: "Full view of male man on the street look at camera",
        },
      ]}
      avatarText="Join 10K+ Style Innovators"
      marqueeItems={[
        {
          type: "text",
          text: "Performance",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/young-handsome-african-american-man-posing-outdoors-paris-happy-smile-fashion-style_1321-3388.jpg",
          alt: "Young handsome african american man posing outdoors in Paris. happy smile, fashion style.",
        },
        {
          type: "text",
          text: "Streetwear",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/stylish-urban-style-african-american-man-pink-hoodie-posed-afro-rapper-guy_627829-1470.jpg",
          alt: "Stylish urban style african american man in pink hoodie posed Afro rapper guy",
        },
        {
          type: "text",
          text: "Innovation",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/handsome-man-looking-camera_197531-33408.jpg",
          alt: "Handsome man looking at camera",
        },
      ]}
      marqueeSpeed={35}
      showMarqueeCard={true}
    />
  </div>

  <div id="trending-products" data-section="trending-products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      carouselMode="auto"
      products={[
        {
          id: "product-1",
          brand: "ZK Sports",
          name: "Velocity Hoodie",
          price: "$89.99",
          rating: 5,
          reviewCount: "245",
          imageSrc: "http://img.b2bpic.net/free-photo/brutal-young-man-sunglasses-hat-island-travel_1321-3839.jpg",
          imageAlt: "Black Velocity Hoodie",
        },
        {
          id: "product-2",
          brand: "ZK Fashion",
          name: "Oversized Graphic Tee",
          price: "$49.99",
          rating: 4,
          reviewCount: "180",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-young-woman-sportwear_23-2148435303.jpg",
          imageAlt: "Grey Oversized Graphic Tee",
        },
        {
          id: "product-3",
          brand: "ZK Sports",
          name: "Fusion Joggers",
          price: "$74.99",
          rating: 5,
          reviewCount: "310",
          imageSrc: "http://img.b2bpic.net/free-photo/female-tourist-with-camera_23-2147981936.jpg",
          imageAlt: "Black Fusion Joggers",
        },
        {
          id: "product-4",
          brand: "ZK Fashion",
          name: "Urban Tech Jacket",
          price: "$129.99",
          rating: 4,
          reviewCount: "95",
          imageSrc: "http://img.b2bpic.net/free-photo/blonde-woman-yellow-bomber-jacket-black-pants-holding-hands-waist-puffing-cheeks-looking-pretty_176474-57430.jpg",
          imageAlt: "Dark Grey Urban Tech Jacket",
        },
        {
          id: "product-5",
          brand: "ZK Sports",
          name: "Performance Shorts",
          price: "$59.99",
          rating: 5,
          reviewCount: "130",
          imageSrc: "http://img.b2bpic.net/free-photo/serious-afro-american-sports-man-standing-with-arms-his-hips_171337-8269.jpg",
          imageAlt: "Black Performance Shorts",
        },
        {
          id: "product-6",
          brand: "ZK Fashion",
          name: "Minimalist Hoodie",
          price: "$79.99",
          rating: 4,
          reviewCount: "160",
          imageSrc: "http://img.b2bpic.net/free-photo/view-young-man-smiling-camera_197531-33438.jpg",
          imageAlt: "White Minimalist Hoodie",
        },
      ]}
      title="Trending Products"
      description="Explore what's hot and in demand. Elevate your wardrobe with our latest and most popular items."
    />
  </div>

  <div id="featured-categories" data-section="featured-categories">
      <FeatureCardTwentyNine
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      features={[
        {
          title: "Graphic Tees",
          description: "Bold designs, ultimate comfort. Make a statement.",
          imageSrc: "http://img.b2bpic.net/free-photo/urban-portrait-young-man-with-orange-hair_23-2149122927.jpg",
          imageAlt: "Collection of graphic streetwear t-shirts",
          titleImageSrc: "http://img.b2bpic.net/free-photo/medium-shot-friends-posing-together_23-2149542341.jpg",
          buttonText: "Shop Tees",
          buttonHref: "/shop",
        },
        {
          title: "Athleisure Sets",
          description: "Seamless style from the gym to the street. Coordinated comfort.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-casual-suit-using-wireless-headphones-outdoor_624325-3643.jpg",
          imageAlt: "Woman in an athleisure matching set",
          titleImageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-thoughtful-fitness-model-dressed-tracksuit-holds-mobile-phone-going-have-pilates-exercising-outdoors-poses-with-rolled-mat-against-modern-city-building-focused-seriously_273609-57714.jpg",
          buttonText: "Shop Sets",
          buttonHref: "/shop",
        },
        {
          title: "Performance Gear",
          description: "Engineered for excellence. Maximize your potential.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-fit-man-beach-listening-music_273609-15935.jpg",
          imageAlt: "Athlete wearing performance gear",
          titleImageSrc: "http://img.b2bpic.net/free-photo/close-up-young-beautiful-woman-jogging_329181-16737.jpg",
          buttonText: "Shop Gear",
          buttonHref: "/shop",
        },
        {
          title: "Footwear",
          description: "Step up your game. Innovative designs for every stride.",
          imageSrc: "http://img.b2bpic.net/free-photo/white-simple-knitted-high-top-slip-sneakers_53876-96610.jpg",
          imageAlt: "Modern sports shoes",
          titleImageSrc: "http://img.b2bpic.net/free-photo/crop-legs-exercising-sidewalk_23-2147755471.jpg",
          buttonText: "Shop Footwear",
          buttonHref: "/shop",
        },
      ]}
      title="Featured Categories"
      description="Discover our curated collections, blending high-performance athleticism with modern streetwear aesthetics."
    />
  </div>

  <div id="lifestyle-lookbook" data-section="lifestyle-lookbook">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "lookbook-1",
          brand: "ZK Fashion",
          name: "Street Joggers",
          price: "$79.00",
          rating: 5,
          reviewCount: "190",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-hipster-arab-man-guy-posed-outdoor-street-style-rap-singer_627829-2776.jpg",
          imageAlt: "Model in ZK Sports and Fashion streetwear in an urban setting",
        },
        {
          id: "lookbook-2",
          brand: "ZK Sports",
          name: "Tech Hoodie",
          price: "$95.00",
          rating: 4,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-young-man-red-jacket-waves-goodbye-portrait-from-back-white-wall_346278-957.jpg",
          imageAlt: "Model wearing a blue tech hoodie",
        },
        {
          id: "lookbook-3",
          brand: "ZK Sports",
          name: "Performance Tee",
          price: "$45.00",
          rating: 5,
          reviewCount: "250",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-muscular-young-man-posing_158595-3040.jpg",
          imageAlt: "Model wearing a black performance tee",
        },
        {
          id: "lookbook-4",
          brand: "ZK Fashion",
          name: "Urban Cargo Pants",
          price: "$85.00",
          rating: 4,
          reviewCount: "170",
          imageSrc: "http://img.b2bpic.net/free-photo/expressive-man-posing-outdoor_344912-3102.jpg",
          imageAlt: "Model wearing urban cargo pants",
        },
        {
          id: "lookbook-5",
          brand: "ZK Sports",
          name: "Athletic Joggers",
          price: "$70.00",
          rating: 5,
          reviewCount: "300",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-adult-male-training-outdoors_23-2148531080.jpg",
          imageAlt: "Model wearing grey athletic joggers",
        },
        {
          id: "lookbook-6",
          brand: "ZK Fashion",
          name: "Lightweight Jacket",
          price: "$110.00",
          rating: 4,
          reviewCount: "80",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-attractive-male-model-color-flash-light_158595-5114.jpg",
          imageAlt: "Model wearing a dark green lightweight jacket",
        },
      ]}
      title="The ZK Lifestyle"
      description="A curated lookbook blending urban style with athletic function. Get inspired by our latest collections in action."
    />
  </div>

  <div id="newsletter-signup" data-section="newsletter-signup">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "animated-grid",
      }}
      tag="Stay Connected"
      title="Join the ZK Community"
      description="Be the first to know about new arrivals, exclusive drops, and special offers. Sign up for our newsletter."
      imageSrc="http://img.b2bpic.net/free-photo/abstract-luxury-blur-dark-grey-black-gradient-used-as-background-studio-wall-display-your-products_1258-68043.jpg"
      imageAlt="Abstract geometric pattern background"
      mediaAnimation="opacity"
      mediaPosition="right"
      inputPlaceholder="Enter your email address"
      buttonText="Subscribe"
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
