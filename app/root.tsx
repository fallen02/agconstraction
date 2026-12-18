import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";
import MagicCursor from "../components/magicCursor";
import ReactLenis from "lenis/react";
// import { MagicCursor, MagicCursorProvider } from "react-magic-cursor";
// 
import '@fontsource-variable/manrope';
import '@fontsource-variable/dm-sans';

export const links: Route.LinksFunction = () => [
  { rel: "icon", href: "/favicon.ico", sizes: "any" },
  { rel: "icon", type: "image/png", href: "/favicon.png", sizes: "192x192" },
  { rel: "apple-touch-icon", href: "/favicon.png" },
];

export function Layout({ children }: { children: React.ReactNode }) {

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const lenisOptions = {
      lerp: 0.1,             // Linear interpolation value (lower = smoother/floatier, default ~0.1)
      duration: 1.2,         // Scroll animation duration in seconds
      smoothWheel: true,     // Enable smooth scrolling for mouse wheel
      wheelMultiplier: 1,    // Scroll speed multiplier
      touchMultiplier: 2,    // Touch scroll speed multiplier
      infinite: false,       // Loop scroll
    }
  return (
    <ReactLenis root options={lenisOptions}>
      <Outlet />
    </ReactLenis>
  )

  // <MagicCursorProvider thickness={1}>
  // <MagicCursor />
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
