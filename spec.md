


Here is the fully updated Technical Specification Document, incorporating the real salon details, specific links, operational hours, and the strategy for the text-based logo and placeholder imagery. 

This document now acts as a complete blueprint for the developer to build the pitch-ready prototype without needing any further information.

***

# Technical Specification: "Love Hannah" Landing Page Prototype

## 1. Project Overview
*   **Project Name:** Love Hannah - Digital Prototype
*   **Business Type:** Full-Service Aesthetics Salon (Permanent Makeup, Lash Extensions, Brows, Laser Removal, and Tanning).
*   **Location:** 29 High Street, Uttoxeter, United Kingdom, ST14 7HN.
*   **Objective:** Create a high-converting, single-page landing page to pitch the salon owner (Hannah). The page must cleanly separate the distinct services offered by the two technicians (Hannah and Libby), organize a large menu of services, and streamline the booking process.
*   **Target Audience:** Local clientele in and around Uttoxeter looking for premium aesthetic enhancements, from natural brow tidies to advanced permanent makeup and lash extensions.

## 2. Design & UI/UX System
As the original logo file is lower quality, the prototype will utilize a **CSS-styled, text-based logo** combining elegant fonts to maintain a premium look. High-end stock imagery will serve as structural placeholders to demonstrate layout, to be later swapped with the salon's actual portfolio/testimonials.

*   **Color Palette:**
    *   **Backgrounds:** Soft Off-White/Cream (`#FCFAF9`).
    *   **Primary Accent:** Warm Blush/Taupe (`#D0B8A8`) to complement the brand's original color scheme.
    *   **Text:** Soft Black/Dark Charcoal (`#1A1A1A`) and Muted Grey (`#4A4A4A`).
*   **Typography:**
    *   **Brand Headings / Logo:** Elegant Serif (e.g., *Playfair Display* for "LOVE HANNAH", tracking spaced out).
    *   **Brand Accent / Logo Script:** Delicate handwritten font (e.g., *Alex Brush* or *Pinyon Script* for "Permanent Makeup").
    *   **Body Copy & UI:** Clean Sans-Serif (e.g., *Montserrat* or *Inter*).
*   **Visual Assets (Placeholder Strategy):** Premium, high-resolution stock photography sourced from platforms like Unsplash/Pexels. Images will specifically target the services offered (e.g., close-ups of microbladed brows, volume lashes, clean aesthetic clinic rooms). *Note for Pitch: Explain to the client that these are placement modules designed to hold their real work/client testimonials upon project sign-off.*

## 3. Architecture & User Flow (Single-Page Layout)

**Navigation Bar (Sticky):** Home | About | Services & Pricing | The Team | **[Book Now]**

**Section 1: Hero (The Hook)**
*   **Visual:** High-end stock background image of a natural makeup aesthetic or clean clinic room.
*   **Headline:** "Enhance Your Natural Beauty."
*   **Sub-headline:** "Bespoke Permanent Makeup, Premium Lashes & Aesthetics in the heart of Uttoxeter."
*   **Primary CTA:** "Book Your Appointment" (Links directly to: `https://that-time.co.uk/lovehannah`).

**Section 2: About Us (The Brand)**
*   *Drafted Copy:* "Welcome to Love Hannah, where artistry meets precision. We are dedicated to providing premium aesthetic treatments in a relaxing, safe, and welcoming environment. Whether you are looking for flawless permanent makeup, bespoke lash extensions, or advanced laser treatments, our specialists are here to bring your vision to life and enhance your everyday confidence."

**Section 3: Meet the Specialists**
*UI Approach: Side-by-side profile cards featuring realistic stock headshots (acting as placeholders).*
*   **Hannah (Owner & Master Technician)**
    *   *Bio:* "As the founder of Love Hannah, Hannah specializes in transformative permanent makeup, advanced laser removal, and flawless brow styling. With an eye for detail and a passion for natural enhancements, she ensures every client leaves feeling their absolute best."
    *   *Focus:* Permanent Makeup (Microblading, Lip Blush), Laser Tattoo Removal, Cryopen.
*   **Libby (Lash & Aesthetic Technician)**
    *   *Bio:* "Libby is our resident lash and aesthetics expert. From natural Korean lash lifts to dramatic Mega Volume extensions, she tailors every set to your unique eye shape. She also provides expert waxing and bespoke spray tanning services."
    *   *Focus:* Lash Extensions, Lash Lifts, Body Waxing, Spray Tans.

**Section 4: Services & Pricing Menu (Crucial UI Component)**
*Interactive Tabbed Interface or Accordion structured by category to prevent user fatigue.*

*   **Tab 1: Brows & Natural Lashes (Both Technicians)**
    *   Waxing, Tinting, Lamination (£12 - £38)
    *   Lash Lifts & Tints (£15 - £45)
*   **Tab 2: Permanent Makeup (Hannah)**
    *   Brows (Microblading, Combo, Top-ups: £50 - £300)
    *   Lips (Velvet, Ombré: £50 - £320)
    *   Eyes (Lash Liner, Freckles: £70 - £250)
*   **Tab 3: Lash Extensions & Infills (Libby)**
    *   Full Sets (Classic, Angel, Hybrid, Russian, Mega, Foxy: £45 - £60)
    *   Infills & Removals (2-3 weeks: £15 - £45)
*   **Tab 4: Laser Removal & Skin (Hannah)**
    *   Tattoo Removal & PMU Removal (£60 - £120+)
    *   Cryopen Skin Tag Removal (From £35)
*   **Tab 5: Body & Tanning (Libby)**
    *   Waxing (£12 - £30)
    *   Spray Tans (Individual & Groups: £30 - £180). *UI Note: CTA must say "DM @Lbeautiesx to Book".*

**Section 5: Booking & Contact**
*   **Primary Booking Integration:** Standard bookings route to `https://that-time.co.uk/lovehannah`
*   **Secondary Booking:** Spray Tans & Libby's exclusive treatments instruct users to DM **@Lbeautiesx** on Instagram.
*   **Location:** Love Hannah, 29 High Street, Uttoxeter, United Kingdom, ST14 7HN (Include embedded Google Map).
*   **Contact Info:** 
    *   Phone: 07807 936140
    *   Socials: Facebook Messenger or Instagram Direct Message.
*   **Opening Hours:**
    *   Monday - Friday: 9:00 am – 5:00 pm
    *   Saturday - Sunday: Closed
*   **Social Links:** 
    *   Facebook: `https://www.facebook.com/LoveHannnah`
    *   Instagram: `https://www.instagram.com/lovehannah.ox/`

**Section 6: Footer**
*   Text-based CSS logo.
*   Copyright info, simplified navigation, phone number, and social icons.

## 4. Technical Stack
*   **Markup/Structure:** HTML5.
*   **Styling:** Tailwind CSS (via CDN for rapid prototyping).
*   **Typography:** Google Fonts (`Playfair Display`, `Alex Brush`, `Montserrat`).
*   **Interactivity:** Vanilla JavaScript (for mobile menu toggle, tabbed pricing menu, and smooth scroll).
*   **Deployment:** Vercel (for a live, fast staging link).

## 5. Functional Requirements
*   **Mobile-First Responsive Design:** Essential, as beauty clients predominantly book via phones (especially originating from Instagram/Facebook).
*   **Tabbed Pricing Logic:** HTML/JS must handle the large pricing list smoothly without requiring page reloads.
*   **Google Maps Embed:** An iframe embed centered on "29 High Street, Uttoxeter, ST14 7HN".

## 6. Pitch Strategy & Handoff Plan
1.  **The "Visuals" Angle:** When presenting the prototype, explain that the high-quality stock images are structural placeholders. Pitch the vision: *"Imagine your actual client before-and-afters sitting in these exact spots. It will instantly build trust with site visitors."*
2.  **The "UX/UI" Angle:** Emphasize how the **Tabbed Pricing UI** cleans up their cluttered service list and how the specific separation of Hannah and Libby’s profiles/bookings reduces client confusion.
3.  **The "Conversion" Angle:** Highlight that all calls-to-action (CTAs) push users directly into their existing `That Time` booking portal or prompt them to message via Instagram, streamlining their current sales funnel.