# Counsel Legal Services Application — Architecture & Technical Documentation

## Overview
Counsel is a modern, portfolio-quality legal services web application built with **React Router v7 (Framework Mode)**, **TypeScript**, **Tailwind CSS v4**, and **Lucide Icons**. It connects clients in the US, UK, and Europe with verified legal professionals across 10 core practice areas.

---

## Visual & Design Architecture

### 1. High-Contrast Professional Legal Palette & Typography
- **Palette**: Deep Ink Obsidian (`#080c14`), High-Contrast Imperial Crimson (`#9f1239` / `#e11d48`), Crisp Slate Ink Text (`#0f172a`), Clean White Surfaces (`#ffffff`), Warm Architectural Borders (`#e2e8f0`), and Emerald Bar Badges (`#047857`).
- **Typography**: Clean, highly legible sans-serif for numbers/data (`Plus Jakarta Sans`), paired with authoritative editorial serif headings (`Newsreader`).

---

## Technical Stack & Architecture

- **Framework**: React Router v7 (Framework mode with SSR support enabled in `react-router.config.ts`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) with custom design tokens in `app/app.css`
- **Icons**: `lucide-react`
- **Animations**: `framer-motion`
- **State Persistence**: LocalStorage-backed `SavedLawyersContext` for bookmarking attorneys
- **Custom Popover UI**: `CustomSelect` component for accessible dropdown selections

---

## Application Structure & Routes

- `/` - **Homepage**: Search Hero (Lawyers & Law Firms search), Top Law Firms Showcase (`FirmCard`), Practice Area Grid, Featured Verified Attorneys, "How Counsel Works" workflow, Enterprise Legal Services section, Client Testimonials.
- `/firms` - **Law Firms Directory**: Search and filter institutional practices by headquarters/office and core specializations.
- `/firms/:id` - **Law Firm Profile Page**: Firm overview, global office locations, specialties, website link, and list of affiliated attorneys.
- `/lawyers` - **Lawyer Discovery Directory**: Live filtering (practice area, location, experience, language, verified status), sorting, grid/list view toggle.
- `/lawyers/:id` - **Attorney Profile Page**: Credentials banner, biography, specializations, representative deal matters, bar admissions, client reviews, sidebar booking widget.
- `/practice-areas` - **Practice Area Catalog**: 10 categorized legal fields with attorney metrics.
- `/practice-areas/:id` - **Practice Area Detail View**: Common legal issues solved, core services breakdown, recommended attorneys, FAQ accordions.
- `/saved` - **Bookmarked Shortlist**: LocalStorage-persisted saved attorneys list.
- **Consultation Modal**: Interactive 4-step consultation booking request wizard (Format ➔ Date/Time ➔ Contact & Legal Brief ➔ Confirmation Summary).

---

## Data Models (`app/types/lawyer.ts`)

- `Lawyer`: Attorney credentials, bar admissions, practice areas, experience, language, rating, and representative cases.
- `PracticeArea`: Title, slug, overview, common issues, services, lawyer count.
- `LawFirm`: Law firm affiliation & specialties.
- `ConsultationRequest`: Client consultation booking request payload.
