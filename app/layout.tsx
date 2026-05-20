import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Changelog Release Automator – Generate Changelogs from Commits & PRs",
  description: "Automatically generate formatted changelogs from git commits, pull requests, and issue labels. Save hours on every release."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="46d8e96e-900f-4ca9-9ede-2dba5801907f"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
