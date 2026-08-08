import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  isRouteErrorResponse,
} from "react-router";
import React, { useState } from "react";

import type { Route } from "./+types/root";
import stylesheet from "./app.css?url";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { ConsultationModal } from "./components/lawyer/ConsultationModal";
import { SavedLawyersProvider } from "./context/SavedLawyersContext";

export const links: Route.LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap",
  },
];

export const meta: Route.MetaFunction = () => [
  { title: "Counsel | Premier Verified Legal Discovery & Consultation Platform" },
  {
    name: "description",
    content: "Discover verified attorneys, corporate law specialists, and private legal counsel across the United States, United Kingdom, and Western Europe.",
  },
  { name: "viewport", content: "width=device-width, initial-scale=1" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const [globalConsultationModalOpen, setGlobalConsultationModalOpen] = useState(false);

  return (
    <html lang="en" className="h-full scroll-smooth">
      <head>
        <meta charSet="utf-8" />
        <Meta />
        <Links />
      </head>
      <body className="flex flex-col min-h-full bg-slate-50 text-slate-900 selection:bg-blue-100 selection:text-blue-900">
        <SavedLawyersProvider>
          <Navbar onRequestConsultation={() => setGlobalConsultationModalOpen(true)} />
          <main className="flex-1">{children}</main>
          <Footer />
          <ConsultationModal
            isOpen={globalConsultationModalOpen}
            onClose={() => setGlobalConsultationModalOpen(false)}
          />
        </SavedLawyersProvider>
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404 - Page Not Found" : "Error";
    details =
      error.status === 404
        ? "The requested attorney profile or practice area listing could not be located."
        : error.statusText || details;
  }

  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-2xl mb-4 border border-blue-100 shadow-xs">
        !
      </div>
      <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{message}</h1>
      <p className="text-slate-500 text-sm max-w-md mt-2 leading-relaxed">{details}</p>
      <a
        href="/"
        className="mt-6 px-6 py-3 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-md"
      >
        Return to Counsel Homepage
      </a>
    </main>
  );
}
