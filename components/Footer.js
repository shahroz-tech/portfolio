const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/shahroz-tech",
    hoverClass: "hover:text-white",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-shahroz-shahzad-595882295/",
    hoverClass: "hover:text-[#0A66C2]",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/03495898836",
    hoverClass: "hover:text-[#25D366]",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/mirza.shahroz.351",
    hoverClass: "hover:text-[#1877F2]",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/shahrozshahzad123",
    hoverClass: "hover:text-[#E4405F]",
  },
];

const quickLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

function SocialIcon({ label }) {
  const common = "w-5 h-5";

  if (label === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
        <path d="M12 .5A12 12 0 0 0 8.2 23.9c.6.1.8-.2.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.2 1.9 1.2 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6A4.6 4.6 0 0 1 5.6 8c-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17 4.6 18 4.9 18 4.9c.6 1.6.2 2.8.1 3.1a4.6 4.6 0 0 1 1.2 3.2c0 4.6-2.8 5.6-5.5 5.9.4.3.8 1 .8 2.1v3.1c0 .4.2.7.8.6A12 12 0 0 0 12 .5Z" />
      </svg>
    );
  }

  if (label === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
        <path d="M6.9 8.4A2.2 2.2 0 1 0 6.9 4a2.2 2.2 0 0 0 0 4.4ZM5 20h3.7V9.8H5V20Zm5.8 0h3.7v-5.2c0-1.4.3-2.8 2-2.8s1.7 1.6 1.7 2.9V20H22v-5.8c0-2.9-.6-5.1-4-5.1-1.6 0-2.7.9-3.1 1.8h-.1V9.8h-3.7V20Z" />
      </svg>
    );
  }

  if (label === "WhatsApp") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
        <path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.9L2.5 21.5l4.5-1.2A9.8 9.8 0 1 0 12 2.2Zm0 17.8c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-2.6.7.7-2.5-.2-.3A8 8 0 1 1 12 20Zm4.4-5.9c-.2-.1-1.3-.7-1.5-.7s-.3-.1-.5.1l-.7.8c-.1.1-.2.2-.4.1a6.5 6.5 0 0 1-1.9-1.2c-.8-.7-1.3-1.5-1.5-1.8-.1-.2 0-.3.1-.4l.3-.4.2-.3c.1-.1.1-.2 0-.4l-.7-1.6c-.1-.2-.3-.2-.4-.2h-.3c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3a8.8 8.8 0 0 0 3.4 3.1c1.6.7 1.6.5 1.9.5.3 0 1.3-.5 1.5-1 .2-.5.2-.9.1-1-.1-.1-.2-.1-.5-.2Z" />
      </svg>
    );
  }

  if (label === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
        <path d="M13.5 21v-7h2.4l.4-2.7h-2.8V9.6c0-.8.2-1.3 1.4-1.3h1.5V5.8A19.5 19.5 0 0 0 14.2 5c-2.4 0-4 1.4-4 4.1v2.2H7.8V14h2.4v7h3.3Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={common} aria-hidden="true">
      <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm8.3 1.9a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 1.9a3.1 3.1 0 1 1 0 6.2 3.1 3.1 0 0 1 0-6.2Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/5 px-4 py-8 sm:px-6 sm:py-10">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-xl sm:rounded-2xl border border-white/10 bg-gradient-to-br from-dark-2 to-dark p-5 sm:p-6 md:p-8">
          <div className="grid gap-8 sm:gap-10 md:grid-cols-3">
            <div>
              <p className="text-white text-base sm:text-lg font-medium mb-2">
                shahroz<span className="text-purple-400">.dev</span>
              </p>
              <p className="text-white/45 text-sm leading-relaxed max-w-md">
                Full-stack engineer building high-performance SaaS, AI integrations,
                and scalable web apps for startups and clients worldwide.
              </p>
            </div>

            <div>
              <p className="text-white/80 text-sm font-medium mb-3">Quick links</p>
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {quickLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-xs sm:text-sm px-3 py-1.5 rounded-full border border-white/10 text-white/60 hover:text-white hover:border-purple-500/40 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <a
                href="/sharhoz_software_engineer.pdf"
                download
                className="group inline-flex items-center gap-2 mt-4 text-xs sm:text-sm px-4 py-2 rounded-lg border border-teal-400/40 text-teal-300 hover:bg-teal-400/10 hover:text-teal-200 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
              >
                Download CV
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-y-0.5">
                  ↓
                </span>
              </a>
            </div>

            <div>
              <p className="text-white/80 text-sm font-medium mb-3">Contact details</p>
              <div className="space-y-2 text-sm">
                <a
                  href="mailto:shahroztech@gmail.com"
                  className="block text-white/70 hover:text-white transition-colors break-all"
                >
                  Email: shahrozshahzad17@gmail.com
                </a>
                <a
                  href="tel:+923001234567"
                  className="block text-white/70 hover:text-white transition-colors"
                >
                  Phone: +92 349 5898836
                </a>
              </div>
              <div className="flex flex-wrap gap-2.5 sm:gap-3 mt-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    title={link.label}
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-purple-500/30 text-purple-300 hover:bg-purple-500/10 ${link.hoverClass} transition-colors inline-flex items-center justify-center`}
                  >
                    <SocialIcon label={link.label} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-white/10 flex flex-col md:flex-row items-center md:items-start justify-between gap-2 md:gap-3 text-center md:text-left">
            <p className="text-white/30 text-[11px] sm:text-xs">
              Built with Next.js, Tailwind CSS, and Framer Motion.
            </p>
            <p className="text-white/30 text-[11px] sm:text-xs">
              &copy; {new Date().getFullYear()} Muhammad Shahroz. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
