import "./globals.css";

export const metadata = {
  title: "Muhammad Shahroz — Full-Stack Engineer",
  description:
    "Freelance full-stack engineer specialising in MERN, Laravel, and AI integrations. Available for projects worldwide.",
  keywords: ["Laravel", "React", "Next.js", "MERN", "freelance", "full-stack"],
  openGraph: {
    title: "Muhammad Shahroz — Full-Stack Engineer",
    description: "Building fast, scalable web apps for clients worldwide.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
