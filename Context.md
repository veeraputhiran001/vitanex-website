# PROJECT: VITANEX HEALTHCARE WEBSITE

## ROLE

Act as a Senior UI/UX Designer, Frontend Developer and Full-Stack Engineer.

Design and develop a complete, production-ready corporate website for VITANEX Healthcare, an India-based healthcare products distribution business.

The website must have a premium, modern healthcare identity, excellent responsiveness, clean architecture, strong performance and a functional product enquiry system.

Do not create just a static landing page. Build the complete website with reusable components, routing, product catalogue, backend integration and enquiry management.

---

# 1. BUSINESS INFORMATION

**Brand Name:** VITANEX Healthcare

**Tagline:** Delivering Care. Building on Trust.

**Business Model:** Healthcare Products Distribution

**Primary Product:** Cotton Roller Bandages

**Business Location:**
20 A/1, North Street,
Ayyanapuram, Chatrapatti Post - 626 102,
Rajapalayam, Tamil Nadu, India.

**Email:** vitanex@gmail.com

**Phone / WhatsApp:** +91 9876543210

**Market Coverage:** Pan India (planned / subject to service availability).

**Target Audience:**
- Surgical distributors
- Medical wholesalers
- Hospitals
- Private healthcare institutions
- Clinics and nursing homes
- Medical retailers
- Other healthcare procurement businesses

## Business positioning

VITANEX Healthcare is a healthcare product distribution company connecting selected manufacturers with healthcare buyers.

The business sources products from manufacturing partners, coordinates product specification checks, packing and dispatch, and develops long-term customer relationships.

Important:
- VITANEX is initially a distributor, not a manufacturer.
- Do not claim ownership of manufacturing facilities.
- Do not claim certifications or regulatory approvals without verification.
- Do not advertise sterile products unless appropriately authorised.
- Do not invent customer counts, production capacity, years of operation or delivery statistics.

---

# 2. TECHNOLOGY STACK

Use the following technologies:

| Layer | Technology |
|---|---|
| Frontend | React |
| Build tool | Vite |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Routing | React Router |
| Icons | Lucide React |
| Backend | Supabase |
| Database | PostgreSQL via Supabase |
| Form validation | React Hook Form + Zod |
| Notifications | Email integration through a secure backend |
| Deployment | Vercel / Netlify |

Use stable, mutually compatible package versions.

Do not introduce unnecessary libraries.

---

# 3. BRAND IDENTITY & DESIGN SYSTEM

## Brand personality

The website should communicate:

- Trust
- Healthcare professionalism
- Reliability
- Quality-focused sourcing
- Modern business operations
- Customer confidence

## Colour palette

Use these exact brand colours:

| Name | HEX | Usage |
|---|---|---|
| Navy Blue | #142B45 | Primary brand |
| Teal Green | #5B9B8C | CTA and highlights |
| Ice Blue | #EAF4F8 | Background |
| Sky Blue | #BFDEEB | Secondary accent |
| Cool Grey | #687985 | Muted text |
| White | #FFFFFF | Main background |

## Typography

Primary font: Inter

Alternative font: Manrope

Font weights:
- 400: Body
- 500: Supporting text
- 600: Buttons and subheadings
- 700: Main headings

## Logo usage

Use the supplied VITANEX geometric V logo as the brand reference.

The logo contains two flowing shapes:
- Deep navy upper stroke.
- Teal green lower stroke.

Keep the logo geometry consistent.

Prepare these logo variants:
1. Primary logo.
2. Horizontal logo.
3. Icon-only logo.
4. White logo for dark backgrounds.
5. Favicon.

Do not distort, stretch or independently redesign the supplied logo.

If the original high-resolution logo is unavailable, create a temporary replaceable asset and clearly identify it as a placeholder.

## UI styling

- Premium minimalist design.
- Light blue and white backgrounds.
- Navy headings.
- Teal CTA buttons.
- Soft card shadows.
- Rounded corners: 12–16px.
- Consistent 8px spacing system.
- Generous whitespace.
- Smooth but subtle transitions.
- Professional healthcare imagery.
- Avoid excessive gradients and animations.

The overall design should feel similar to a premium B2B healthcare distribution company, not a hospital website or an online pharmacy.

---

# 4. WEBSITE INFORMATION ARCHITECTURE

Create the following pages:

1. Home
2. About Us
3. Products
4. Product Details
5. Quality & Supply
6. Why VITANEX
7. Industries We Serve
8. Contact Us
9. Privacy Policy
10. Terms & Conditions
11. Thank You
12. 404 Not Found

## Main navigation

Home | About Us | Products | Quality & Supply | Why VITANEX | Contact Us

Header CTA: Request a Quote

Mobile navigation:
- Hamburger menu.
- Slide-in navigation drawer.
- Visible enquiry shortcut.
- Proper mobile spacing.

Implement a sticky header with a subtle background and shadow after scrolling.

---

# 5. HOMEPAGE DEVELOPMENT

Build the homepage using the following sections in the specified order.

## Section 1: Header

Left:
VITANEX Healthcare logo.

Center:
Main navigation.

Right:
Request a Quote button.

Requirements:
- Sticky header.
- Responsive desktop and mobile navigation.
- Active page indication.
- Accessible keyboard navigation.
- Smooth navigation.

## Section 2: Hero

Headline:

"Your Trusted Partner in Healthcare Distribution."

Supporting content:

"Connecting healthcare businesses with dependable medical supply solutions. We focus on quality-oriented sourcing, consistent product specifications and reliable order fulfilment."

Buttons:
- Explore Our Products
- Request a Quote

Design:
- Two-column layout on desktop.
- Text on the left.
- Medical product photography on the right.
- Soft Ice Blue background.
- Navy typography.
- Teal buttons.
- Mobile layout should stack naturally.

## Section 3: Value highlights

Display four highlights:

1. Manufacturing Network
   Sourcing relationships in Chatrapatti.

2. Quality-Focused Sourcing
   Agreed product specification checks.

3. Flexible Order Requirements
   Multiple sizes and product requirements.

4. Supply Coordination
   Packing and dispatch coordination.

Use Lucide icons.

Do not show invented numerical statistics.

## Section 4: About VITANEX

Heading:

"Connecting Manufacturing Expertise with Healthcare Needs."

Content:

"VITANEX Healthcare is a healthcare product distribution business built around dependable sourcing and customer-focused service.

With roots in the Chatrapatti manufacturing ecosystem, we work with selected manufacturing partners to serve the diverse supply requirements of healthcare businesses across India."

CTA: Discover Our Company.

Use professional industrial / textile manufacturing photography.

## Section 5: Product catalogue preview

Heading:

"Our Healthcare Products"

Description:

"Explore our range of healthcare essentials sourced to meet different product specifications and bulk supply requirements."

Initially display:

Cotton Roller Bandages

Available widths:
- 5 cm
- 7.5 cm
- 10 cm
- 15 cm

CTA: View Product Details.

Other product categories such as gauze swabs, gauze rolls, absorbent cotton and crepe bandages should be prepared as future catalogue capabilities but must not be shown as available products until confirmed.

## Section 6: Why Choose VITANEX?

Display six feature cards:

1. Reliable Sourcing
2. Product Understanding
3. Quality-Focused Checks
4. Flexible Requirements
5. Order Coordination
6. Customer Relationships

Use simple icons, short descriptions and consistent card layouts.

## Section 7: Supply Process

Heading:

"Our Supply Process"

Create a responsive process timeline:

1. Enquiry
2. Quotation
3. Product Sourcing
4. Quality Inspection
5. Packing
6. Dispatch

Desktop: Horizontal process.

Mobile: Vertical timeline.

## Section 8: Industries We Serve

Display four cards:

- Distributors & Wholesalers
- Hospitals
- Clinics & Nursing Homes
- Medical Retailers

Each card should have:
- Relevant image.
- Title.
- Short description.

## Section 9: CTA banner

Heading:

"Looking for a Reliable Healthcare Supply Partner?"

Description:

"Let's understand your requirements and work towards a dependable supply partnership."

CTA: Request a Quote.

Use navy background with teal accents.

## Section 10: Footer

Four columns:

1. Brand logo and company introduction.
2. Quick links.
3. Product categories.
4. Contact information.

Display:

VITANEX Healthcare

Delivering Care. Building on Trust.

Email: vitanex@gmail.com

Phone: +91 9876543210

Address:
20 A/1, North Street,
Ayyanapuram, Chatrapatti Post - 626 102,
Rajapalayam, Tamil Nadu, India.

Coverage:
Pan India (subject to service availability).

Footer links:
Privacy Policy | Terms & Conditions

Copyright:
© 2026 VITANEX Healthcare. All Rights Reserved.

---

# 6. ABOUT US PAGE

Page heading:

"About VITANEX Healthcare"

Hero subtitle:

"Building Trust Through Reliable Healthcare Supply."

Content:

"VITANEX Healthcare was established with a clear objective: to simplify healthcare product sourcing through reliable manufacturing relationships, consistent product specifications and customer-focused distribution.

With roots in Chatrapatti's bandage manufacturing ecosystem, we understand the importance of product quality, manufacturing consistency and timely supply.

Our distribution-focused business model connects selected manufacturers with healthcare buyers, helping customers source products through a single business partner."

Vision:

"To become a trusted healthcare distribution partner across India by building strong supply relationships and delivering dependable healthcare essentials."

Mission:
- Source quality healthcare products from reliable manufacturing partners.
- Maintain consistent product specifications.
- Simplify procurement for distributors and institutions.
- Build long-term relationships through transparency and service.
- Expand our healthcare product portfolio responsibly.

Values:

Trust | Quality | Reliability | Transparency | Partnership

Design this page with:
- Company introduction.
- Vision and mission.
- Core values.
- Manufacturing ecosystem imagery.
- CTA to explore products.

---

# 7. PRODUCTS PAGE

Page title:

"Healthcare Products"

Subtitle:

"Explore our healthcare supply portfolio and find products matching your business requirements."

Features:
- Product category filters.
- Search.
- Product cards.
- Product images.
- Product specifications preview.
- View Details button.
- Request a Quote button.

Initial category:
Cotton Roller Bandages.

Build the catalogue dynamically from the Supabase products table.

Do not hardcode product cards throughout the application.

Product data must be managed through a central data source.

## Product detail page

Product name:
Cotton Roller Bandage.

Description:

"Cotton roller bandages sourced for healthcare distribution and institutional supply requirements. Available in multiple widths, with specifications and packaging based on customer requirements."

Specifications:

| Attribute | Value |
|---|---|
| Product | Cotton Roller Bandage |
| Width | 5, 7.5, 10, 15 cm |
| Length | Requirement-based |
| Grade | Economy / Standard / Specification-based |
| Sterility | Non-sterile, subject to product verification |
| Packaging | Based on agreed requirements |
| Supply | Bulk / Wholesale |

Allow users to:
- Select width.
- Enter required length.
- Select grade.
- Enter quantity.
- Request quotation.

When a user selects Request a Quote, prefill the selected product and specifications in the enquiry form.

Do not display product prices initially.

---

# 8. QUALITY & SUPPLY PAGE

Page title:

"Our Commitment to Product Consistency"

Description:

"Quality is an important part of our sourcing and distribution process. We focus on checking agreed product specifications before dispatch."

Inspection parameters:
- Width.
- Stretched length.
- Roll weight.
- Thread count.
- Appearance and whiteness.
- Loose threads and edges.
- Absorbency, where specified.
- Batch identification.

Supply flow:

Manufacturer → Sourcing → Inspection → Packing → Dispatch → Customer.

Important:
Present these as our intended or actual operating checks only after verifying the business process. Do not claim third-party laboratory testing or certifications without evidence.

---

# 9. WHY VITANEX PAGE

Page heading:

"More Than a Supplier. A Reliable Business Partner."

Develop individual sections for:

1. Manufacturing Network.
2. Product Understanding.
3. Multiple Product Requirements.
4. Quality-Focused Sourcing.
5. Order Coordination.
6. Customer Support.

Use a combination of icons, photographs and editorial layouts.

---

# 10. INDUSTRIES WE SERVE PAGE

Develop dedicated sections for:

## Distributors & Wholesalers

"Wholesale supply coordination for distributors looking for dependable product sourcing."

## Hospitals

"Product supply support based on institutional requirements and applicable specifications."

## Clinics & Nursing Homes

"Healthcare essentials for regular procurement requirements."

## Medical Retailers

"Product sourcing and bulk order coordination."

CTA:
Discuss Your Requirements.

---

# 11. CONTACT US PAGE

Page heading:

"Let's Build a Reliable Supply Partnership."

Description:

"Looking for cotton roller bandages or exploring a new healthcare supply partnership? Our team would be happy to understand your requirements."

Display contact cards:

Email:
vitanex@gmail.com

Phone:
+91 9876543210

WhatsApp:
+91 9876543210

Address:
20 A/1, North Street,
Ayyanapuram, Chatrapatti Post - 626 102,
Rajapalayam, Tamil Nadu, India.

Coverage:
Pan India (subject to service availability).

Implement:
- Click-to-call.
- Click-to-email.
- WhatsApp deep link.
- Map / directions link using the business address.

---

# 12. PRODUCT ENQUIRY SYSTEM

This is the most important functional feature.

Create a reusable enquiry form accessible from:
- Header CTA.
- Homepage CTA.
- Product listing cards.
- Product details.
- Contact page.

## Enquiry form fields

| Field | Input | Required |
|---|---|---|
| Full Name | Text | Yes |
| Company Name | Text | Yes |
| Buyer Category | Select | Yes |
| Phone Number | Phone | Yes |
| Email | Email | No |
| City | Text | Yes |
| State | Select | Yes |
| Product | Select | Yes |
| Width | Multi-select | Yes |
| Grade | Select | Yes |
| Length | Text | No |
| Monthly Quantity | Number | Yes |
| Packaging Preference | Select | No |
| Additional Information | Textarea | No |

Buyer category options:
- Distributor
- Wholesaler
- Hospital
- Clinic / Nursing Home
- Medical Retailer
- Other

Grade options:
- Economy
- Standard
- Specification-based

Width options:
- 5 cm
- 7.5 cm
- 10 cm
- 15 cm

Validation:
- Required field validation.
- Valid Indian mobile number.
- Valid email when provided.
- Positive monthly quantity.
- Clear inline validation messages.
- Prevent duplicate submissions while a request is processing.

## Submission success

Display:

"Thank you for contacting VITANEX Healthcare. Your enquiry has been received. Our team will review your requirements and get in touch with you."

Redirect to the Thank You page or display a success state.

## Submission failure

Display a friendly error message and allow the user to retry without losing entered data.

## WhatsApp integration

Create a floating WhatsApp button.

Use:

https://wa.me/919876543210

The enquiry form should optionally provide a WhatsApp follow-up action with a prefilled summary of the user's selected requirements.

Do not automatically send customer data to WhatsApp without the user's action.

---

# 13. SUPABASE BACKEND

Create a Supabase project and configure environment variables.

Environment variables:

VITE_SUPABASE_URL
VITE_SUPABASE_ANON_KEY

Never expose the service-role key in frontend code.

## Database: products

Columns:
- id: UUID, primary key.
- name: Text.
- slug: Text, unique.
- description: Text.
- category: Text.
- image_url: Text.
- specifications: JSONB.
- is_active: Boolean.
- created_at: Timestamp.

## Database: enquiries

Columns:
- id: UUID, primary key.
- customer_name: Text.
- company_name: Text.
- buyer_category: Text.
- phone: Text.
- email: Text, nullable.
- city: Text.
- state: Text.
- product_id: UUID, nullable.
- product_name: Text.
- width: JSONB.
- grade: Text.
- length: Text.
- monthly_quantity: Integer.
- packaging_preference: Text.
- message: Text.
- status: Text, default 'new'.
- created_at: Timestamp.

Status options:
- new
- contacted
- quotation_sent
- converted
- closed

## Database: business_settings

Columns:
- id: UUID.
- company_name: Text.
- email: Text.
- phone: Text.
- whatsapp_number: Text.
- address: Text.
- coverage: Text.
- logo_url: Text.

## Security

Configure Row Level Security.

Products:
- Public users can read active products only.
- Public users cannot create, update or delete products.

Enquiries:
- Public users can submit enquiries through a controlled, validated mechanism.
- Public users cannot read existing enquiries.
- Public users cannot update or delete enquiries.
- Only authorised administrators can access enquiry records.

Business settings:
- Public read access only for non-sensitive public business details.
- Restrict modifications to authorised administrators.

Add appropriate database indexes.

Use server-side validation and rate limiting for public enquiry submissions. Prefer a Supabase Edge Function for controlled submissions and email notifications.

Do not store sensitive customer data in browser local storage.

---

# 14. EMAIL NOTIFICATIONS

When a new enquiry is submitted:

Send a business notification to:

vitanex@gmail.com

Suggested subject:

New Product Enquiry – VITANEX Healthcare

Email body:

New enquiry received from the VITANEX Healthcare website.

Customer Name:
Company Name:
Buyer Category:
Phone:
Email:
City:
State:
Product:
Width:
Grade:
Monthly Quantity:
Additional Information:

Please follow up with the customer.

Also display a successful submission confirmation to the customer.

Use a secure email provider through a backend function. Never expose email API credentials in frontend code.

---

# 15. SEO REQUIREMENTS

Homepage SEO title:

VITANEX Healthcare | Cotton Roller Bandage & Medical Supplies Distribution

Meta description:

VITANEX Healthcare supplies cotton roller bandages and healthcare essentials through manufacturing partnerships in Chatrapatti, Tamil Nadu. Contact us for bulk supply enquiries.

Suggested keywords:
- Cotton roller bandage supplier in India.
- Cotton bandage wholesale supplier.
- Roller bandage supplier Chatrapatti.
- Medical bandage distributor Tamil Nadu.
- Bulk medical bandage supplier.

Implement:
- Unique page titles.
- Unique meta descriptions.
- Canonical URLs.
- Open Graph metadata.
- Sitemap.xml.
- Robots.txt.
- Descriptive image alt text.
- Clean URL slugs.
- Structured data only for verified business information.

Do not use manufacturer claims to describe VITANEX.

---

# 16. RESPONSIVE DESIGN

The website must be fully responsive.

Desktop:
1440px and above.

Laptop:
1024px–1439px.

Tablet:
768px–1023px.

Mobile:
320px–767px.

Requirements:
- Mobile-first implementation.
- No horizontal overflow.
- Readable typography.
- Responsive images.
- Mobile-friendly navigation.
- Proper touch target sizes.
- Stacked forms on mobile.
- Responsive product cards.
- Optimised mobile CTA placement.

Test on Chrome, Safari and mobile browsers.

---

# 17. ACCESSIBILITY AND PERFORMANCE

Accessibility:
- Semantic HTML.
- Keyboard navigation.
- Visible focus indicators.
- Proper form labels.
- Accessible error messages.
- Appropriate colour contrast.
- Meaningful alt text.
- ARIA only where needed.

Performance:
- Lazy-load below-the-fold images.
- Use WebP / AVIF images where possible.
- Optimise image dimensions.
- Avoid unnecessary JavaScript.
- Use route-level code splitting.
- Avoid layout shifts.
- Optimise font loading.

Target good Core Web Vitals and Lighthouse performance scores.

---

# 18. PROJECT STRUCTURE

Use the following suggested architecture:

vitanex-healthcare/
│
├── public/
│   ├── logo/
│   ├── images/
│   └── products/
│
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── QuoteForm.tsx
│   │   ├── WhatsAppButton.tsx
│   │   ├── CTASection.tsx
│   │   └── SEO.tsx
│   │
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── About.tsx
│   │   ├── Products.tsx
│   │   ├── ProductDetails.tsx
│   │   ├── Quality.tsx
│   │   ├── WhyVitanex.tsx
│   │   ├── Industries.tsx
│   │   ├── Contact.tsx
│   │   ├── PrivacyPolicy.tsx
│   │   ├── Terms.tsx
│   │   ├── ThankYou.tsx
│   │   └── NotFound.tsx
│   │
│   ├── layouts/
│   │   └── MainLayout.tsx
│   │
│   ├── services/
│   │   └── enquiryService.ts
│   │
│   ├── hooks/
│   ├── lib/
│   │   └── supabase.ts
│   │
│   ├── types/
│   ├── utils/
│   ├── styles/
│   │   └── globals.css
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── supabase/
│   ├── migrations/
│   └── functions/
│       └── submit-enquiry/
│
├── .env.example
├── package.json
├── tsconfig.json
└── README.md

You may refine the structure as the project grows, but maintain separation between UI, business logic, backend services and types.

---

# 19. DEVELOPMENT EXECUTION PLAN

Do not attempt to generate the entire application in one uncontrolled operation.

Develop in the following phases.

## Phase 1 — Foundation and Design System

- Initialise React + Vite + TypeScript.
- Install Tailwind CSS.
- Configure React Router.
- Install Lucide React.
- Configure global brand colours.
- Configure typography.
- Build reusable button, card and container components.
- Implement header and footer.

Deliverable: Working project foundation.

## Phase 2 — Frontend Pages

Develop:
- Homepage.
- About Us.
- Products.
- Product Details.
- Quality & Supply.
- Why VITANEX.
- Industries We Serve.
- Contact Us.

Use realistic product photography and consistent layouts.

Deliverable: Fully navigable responsive website using temporary product data.

## Phase 3 — Supabase Integration

- Configure Supabase.
- Create database migrations.
- Create products table.
- Create enquiries table.
- Configure RLS.
- Connect product catalogue.
- Implement enquiry submission.
- Add server-side validation.

Deliverable: Functional backend integration.

## Phase 4 — Notifications and Integrations

- Email notifications.
- WhatsApp integration.
- Contact links.
- Form success and error states.

Deliverable: Working enquiry management workflow.

## Phase 5 — Testing and Deployment

- Desktop testing.
- Mobile testing.
- Form validation.
- Database security review.
- SEO checks.
- Performance optimisation.
- Production build.
- Deployment configuration.

Deliverable: Production-ready website.

---

# 20. ACCEPTANCE CRITERIA

The project is considered complete only when:

1. All main pages are implemented.
2. Navigation works correctly.
3. Website follows the VITANEX design system.
4. Logo is consistent across the website.
5. Product catalogue works using backend data.
6. Product details render correctly.
7. Quote enquiry form is fully functional.
8. Enquiries are saved securely in Supabase.
9. Email notifications work.
10. WhatsApp link works.
11. Business contact information is correct.
12. Website is responsive on mobile, tablet and desktop.
13. SEO metadata is implemented.
14. No exposed backend secrets.
15. No broken links or console errors.
16. Production build succeeds.

---

# 21. IMPORTANT DEVELOPMENT INSTRUCTIONS

- First inspect the existing repository before changing files.
- Preserve existing working functionality.
- Do not unnecessarily rewrite existing configurations.
- Build reusable React components.
- Use TypeScript types rather than `any`.
- Avoid duplicated code.
- Use a central configuration for business details.
- Use a central brand token configuration.
- Keep all product content data-driven.
- Do not use placeholder Lorem Ipsum.
- Do not invent business statistics or certifications.
- Use replaceable, appropriately licensed product images.
- Keep the code clean and maintainable.
- Add useful loading, empty, error and success states.
- Ensure all buttons perform their advertised actions.
- Do not leave non-functional UI controls.
- Document setup and deployment instructions in README.md.

At the end of each development phase:
1. Explain what was implemented.
2. List modified and created files.
3. Report any configuration still required.
4. Run available tests and build checks.
5. Identify any remaining issues.
6. Wait for approval before proceeding to the next phase.

# FINAL OBJECTIVE

Deliver a premium, modern, trustworthy and fully functional corporate website for VITANEX Healthcare.

The website must establish brand credibility, communicate the healthcare distribution business model, showcase products and generate genuine business enquiries.

The overall experience must communicate one clear message:

"VITANEX Healthcare — Delivering Care. Building on Trust."


I am going to develop this website using **Google Antigravity**.

When I have free time, I want to explore and make use of the utilities and resources listed below. If any of them are useful for our project, guide me on how to use and integrate them effectively.

### Design Expectations

Our website should look **elegant, professional, modern, visually appealing, and premium**, with a well-curated colour palette.

I am not insisting that we use every tool or resource listed below. 

- If an existing utility fits our requirements, use it.
- If it needs some customization, adapt it to our use case.
- If something better can be created from scratch, take inspiration from the best available resources and build our own solution.
- Don't force a particular tool, library, or design system just because it is listed here.

### Design Inspiration

Use the following websites as references for the level of quality, creativity, and user experience I expect:

1. https://antigravity.google/
2. https://spacexsi.com/

I want our website to achieve a similar standard of design quality.

**Most importantly, the website should feel alive, not static or lifeless.**

I expect:
- Smooth and meaningful animations.
- Engaging transitions and micro-interactions.
- Interactive elements that respond naturally to user actions.
- Beautiful visual effects without compromising performance.
- A strong visual hierarchy and consistent spacing.
- Modern typography and carefully selected colours.
- A polished, premium user experience across desktop and mobile.

### Available Design Resources & Utilities

#### 1. Taste – Improve AI Design Quality

**Purpose:** Helps AI coding assistants create visually appealing, distinctive frontend designs instead of generic AI-generated layouts.

GitHub: https://github.com/Leonxlnx/taste-skill

Installation:
```bash
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```

#### 2. Emil Kowalski's Design Skills – Animations & Interactions

**Purpose:** Improve animations, transitions, micro-interactions, and overall user experience.

GitHub: https://github.com/emilkowalski/skills

Installation:
```bash
npx skills@latest add emilkowalski/skills
```

#### 3. Impeccable – Professional UI Design

**Purpose:** Improve typography, spacing, colour selection, visual hierarchy, and overall interface quality.

GitHub: https://github.com/pbakaus/impeccable

Installation:
```bash
npx impeccable install
```

After installation, initialize it inside the project:
```bash
/impeccable init
```

#### 4. Website Templates & Design Sections

**170+ Website Templates:**
https://supply.madebyoversight.com/templates

**70+ Interactive Website Sections:**
https://supply.madebyoversight.com/sections

Explore these resources whenever we need design inspiration or reusable UI components.

#### 5. Fontshare – Free Commercial-Grade Fonts

Website: https://fontshare.com/

Use this resource to explore modern, high-quality fonts that complement our website's visual identity.

### How I Expect You to Work

1. First, understand our project's requirements, existing architecture, and current UI implementation.
2. Evaluate the available tools and resources based on our actual requirements.
3. Recommend which utilities are worth using and explain why.
4. Avoid unnecessary dependencies, redundant libraries, and over-engineering.
5. Maintain consistent design quality across all pages and components.
6. Prioritize performance, responsiveness, accessibility, and maintainability alongside visual quality.
7. Don't blindly follow templates. Use them as inspiration and create a cohesive design that feels unique to our product.

**Final Goal:** Build a website that looks and feels like a professionally designed, premium product — with modern aesthetics, beautiful colours, fluid animations, meaningful interactions, and an engaging user experience. Avoid generic AI-generated UI patterns.