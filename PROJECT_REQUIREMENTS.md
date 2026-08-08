# Legal Services Platform — Project Requirements

## Purpose

Build a polished, portfolio-quality **legal services web application** aimed primarily at freelance clients in the **US, UK and Europe**.

This is the second project in a portfolio of commercial-looking applications. The purpose is to demonstrate that the development team can build a professional legal-services platform with structured information, lawyer discovery, consultation workflows and client-facing interactions.

This is a **frontend showcase application**.

Do NOT build a backend, database, authentication system, real payment processing, real legal case management, or real document-processing infrastructure.

Use realistic mock/static data throughout the application.

The frontend should nevertheless be structured like a real product so that it could be extended into a production system if a client later requests the backend and additional functionality.

---

## Important relationship with the Haven project

This project is being developed in the **same workspace and Antigravity thread as the Haven real-estate application**.

You may reuse technically useful patterns, utilities, dependencies, accessibility approaches and proven component implementation patterns from Haven where appropriate.

However, **do not visually clone Haven**.

The two applications must have clearly different:

* Brand identity
* Typography treatment
* Colour palette
* Layout composition
* Card styling
* Navigation styling
* Hero treatment
* Section patterns
* Imagery
* Overall visual personality

A developer should be able to place screenshots of Haven and this legal platform side-by-side and immediately recognize them as two different products.

Reuse code where it genuinely improves development quality; do not duplicate code unnecessarily or force shared abstractions where they make the implementation more complicated.

---

# Product Concept

Create a modern legal-services platform called **Counsel**.

Counsel helps individuals and businesses discover appropriate legal professionals, understand legal services, and request consultations.

The product should feel like a genuine modern legal technology platform rather than a traditional law-firm brochure website.

Users should be able to:

* Explore legal practice areas
* Search for lawyers
* Browse lawyer profiles
* Filter lawyers by practice area and location
* View lawyer experience and expertise
* Request a consultation
* Explore legal services
* Submit a legal enquiry
* View consultation/request status visually

All functionality is frontend-only using mock data.

---

# Target Market

Primary markets:

* United States
* United Kingdom
* Europe

Use Western names, organisations, addresses and phone-number formats.

Do NOT use Indian names, addresses, ₹ pricing, Indian phone numbers or India-specific legal terminology.

Use appropriate legal terminology for the selected market.

Avoid making claims about actual legal services, legal outcomes or real law firms.

All lawyers, firms, reviews and cases must be fictional.

---

# Visual Direction

The visual identity should be **completely different from Haven**.

Do NOT use the same:

* Serif/sans typography pairing
* Warm luxury real-estate palette
* Large property photography
* Real-estate editorial aesthetic
* Property-card visual language

Instead, create a visual identity that feels:

* Professional
* Intelligent
* Trustworthy
* Modern
* Precise
* Calm
* Premium
* Technology-oriented

Think **modern legal technology company**, not an old-fashioned law firm.

Avoid:

* Excessive gold
* Traditional courthouse imagery
* Gavel clichés
* Columns
* Generic law-firm stock photography
* Overly corporate blue gradients
* Excessive glassmorphism
* Generic SaaS dashboard templates

The design should feel credible enough for a serious legal-tech startup.

Use strong typography, clear information hierarchy, restrained colour, subtle borders, confident spacing and purposeful interactions.

---

# Brand

Name:

**Counsel**

Possible tagline:

**"The right legal expertise, when it matters."**

Create a simple modern wordmark.

The logo should feel like a technology-enabled professional service rather than a traditional law firm.

---

# Application Structure

Create the following routes/pages:

## 1. Homepage `/`

The homepage should immediately communicate that Counsel is a legal-services discovery and consultation platform.

Include:

* Navigation
* Counsel branding
* Practice area navigation
* Lawyer search
* Location
* Practice area
* Search CTA
* Featured legal professionals
* Popular practice areas
* How Counsel works
* Trust / verification section
* Business/legal services section
* Testimonials
* Strong consultation CTA
* Footer

The hero should focus on **finding the right legal expertise**, not generic corporate messaging.

---

## 2. Lawyer Search `/lawyers`

Create a realistic lawyer discovery experience.

Include:

* Search input
* Location
* Practice area
* Lawyer type
* Years of experience
* Language
* Availability
* Sorting
* Result count
* Lawyer cards
* Filter controls
* Clear filters
* Save/favourite interaction

Lawyer cards should include:

* Professional portrait
* Name
* Job title
* Firm
* Primary practice areas
* Location
* Years of experience
* Languages
* Short introduction
* Verification indicator
* Consultation CTA
* Save button

Filtering should work against the mock dataset.

---

## 3. Lawyer Profile `/lawyers/[id]`

Create a highly polished professional profile page.

Include:

* Lawyer portrait
* Name
* Title
* Firm
* Verification status
* Location
* Years of experience
* Practice areas
* Professional biography
* Areas of expertise
* Education
* Professional memberships
* Languages
* Selected experience
* Reviews/testimonials
* Availability
* Consultation CTA
* Enquiry CTA
* Similar lawyers

The lawyer profile should be one of the strongest screens in the application.

---

## 4. Practice Areas `/practice-areas`

Create a structured overview of legal practice areas.

Example categories:

* Corporate & Commercial
* Employment
* Family Law
* Immigration
* Real Estate
* Intellectual Property
* Litigation
* Tax
* Estate Planning
* Technology & Data Privacy

Each practice area should have:

* Description
* Common legal matters
* Example services
* Relevant lawyers
* CTA to find a lawyer

---

## 5. Practice Area Detail `/practice-areas/[id]`

Create a detailed practice-area experience.

Include:

* Practice area overview
* Common legal issues
* Services
* Typical consultation topics
* Relevant lawyers
* FAQ section
* Consultation CTA

Use realistic content but make clear that this is fictional portfolio content.

Do not provide actual legal advice.

---

## 6. Consultation Flow

Create a polished frontend consultation/enquiry flow.

The user should be able to:

* Select a lawyer
* Select consultation type
* Choose preferred date
* Choose preferred time
* Enter contact details
* Describe their enquiry
* Review their request
* Submit

After submission, show a convincing success/confirmation state.

No real booking or communication should occur.

---

## 7. Saved Lawyers `/saved`

Create a frontend-only saved lawyer experience.

Users should be able to save lawyers from:

* Lawyer search
* Lawyer profile

Persist saved state using `localStorage`.

Include:

* Saved lawyer cards
* Remove action
* Empty state
* Find lawyers CTA

No authentication is required.

---

# Mock Data

Create realistic mock data for approximately:

* 20–25 lawyers
* 10 practice areas
* 8–12 fictional law firms
* Several testimonials/reviews

Lawyer records should include fields such as:

* id
* name
* title
* firm
* location
* country
* practiceAreas
* yearsExperience
* languages
* education
* memberships
* biography
* expertise
* portrait
* availability
* verified
* rating
* reviewCount

Use realistic fictional names and professional information.

Do not use:

* John Doe
* Jane Doe
* Lorem ipsum
* Lawyer 1
* Firm 1
* obviously fake placeholder text

---

# Key Interactions

Implement useful frontend interactions:

* Lawyer search
* Filtering
* Sorting
* Practice-area filtering
* Save/favourite lawyers
* Lawyer profile navigation
* Consultation flow
* Form validation
* Modal/drawer interactions
* Mobile navigation
* FAQ interactions
* Sensible hover/focus states
* Loading/empty states where useful

Everything should work without a backend.

---

# Responsive Design

The application must work exceptionally well on:

* Desktop
* Laptop
* Tablet
* Mobile

Create intentional responsive layouts rather than simply shrinking desktop components.

Pay particular attention to:

* Lawyer search
* Filters
* Lawyer cards
* Lawyer profile
* Consultation flow
* Navigation
* Practice-area pages
* Forms

The mobile experience should feel like a genuine product.

---

# Technical Requirements

Use:

* React
* React Router v7 (Framework Mode)
* TypeScript
* Tailwind CSS
* Server-side rendering (SSR) where it provides value, particularly for public-facing pages and lawyer/practice-area content
* Component-based architecture

Use established, well-maintained libraries where they provide clear value.

Libraries may be used for:

* Icons
* Forms and validation
* Date handling
* Animations
* UI interactions
* Utility functions

Prefer lightweight dependencies and do not add libraries without a clear purpose.

Keep the code reasonably clean and componentized.

Do not over-engineer the application.

Reuse proven technical patterns from Haven where appropriate, but do not force visual or architectural abstractions that are specific to real estate.

---

# Reusable Components

Create reusable components for things such as:

* Navbar
* Footer
* SearchBar
* FilterPanel
* LawyerCard
* LawyerGrid
* PracticeAreaCard
* FirmCard
* RatingDisplay
* VerificationBadge
* ConsultationModal/Flow
* Button
* Modal
* Form controls
* FAQ
* EmptyState

Keep business/data logic reasonably separated from presentational components where practical.

Avoid unnecessary abstraction.

---

# Important Scope Constraints

Do NOT build:

* Backend
* Database
* Authentication
* User registration
* Real payments
* Real consultation booking infrastructure
* Real lawyer verification
* Real legal case management
* Real document management
* Email/SMS integration
* Real legal advice system
* AI legal assistant

Represent these workflows convincingly on the frontend where useful, using mock data and simulated success states.

---

# Portfolio Quality Requirement

This should NOT look like a tutorial project or a generic law-firm template.

It should look like a real commercial legal technology product that demonstrates:

* Strong UX
* Complex search/filter experiences
* Professional profile pages
* Structured information architecture
* Form/workflow design
* Responsive frontend development
* Reusable component architecture

The final result should make a potential freelance client think:

**"This team can build a serious professional-services platform."**

Prioritize perceived quality and functional interactions over adding unnecessary features.

Before finishing, review the entire application visually and fix:

* Generic-looking sections
* Weak hierarchy
* Excessive whitespace where it hurts usability
* Poor typography
* Inconsistent spacing
* Repetitive layouts
* Placeholder-looking content
* Broken interactions
* Weak mobile layouts
* Visual inconsistencies

Do not make the application visually similar to Haven merely because both projects are in the same workspace.

---

# Implementation Approach

Follow the existing project workflow and documentation rules already established in the workspace.

Reuse technically useful patterns from Haven where appropriate.

Start by establishing the new project's structure, design direction, types and mock data, then implement the reusable components, pages and interactions.

Work autonomously through the defined development phases without waiting for approval between phases.

Before finishing, run the application, verify the major routes and interactions, and fix obvious issues.
