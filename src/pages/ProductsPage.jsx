import { Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import FadeIn from "../animations/FadeIn";
import { navLinks } from "../components/Navbar";

export default function ProductsPage() {
  useEffect(() => {
    document.title = "Products | Kloud AI";
  }, []);

  return (
    <div className="font-body bg-white text-brand-text">
      <Navbar />

      {/* ── Page Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pt-20 pb-16 px-12 lg:px-6 text-center">
        <div className="pointer-events-none absolute top-[-120px] right-[-100px] w-[600px] h-[600px] rounded-full bg-brand-purple-bg opacity-70 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-60px] left-[-80px] w-[400px] h-[400px] rounded-full opacity-20 blur-3xl" style={{ background: "#6DCBFF" }} />
        <div className="relative max-w-3xl mx-auto">
          <FadeIn duration={0.7}>
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-brand-purple-bg border border-brand-purple/20">
              <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
              <span className="font-body text-sm font-semibold text-brand-purple tracking-wide">
                Our Products
              </span>
            </div>
            <h1 className="font-heading text-[48px] lg:text-[38px] md:text-[30px] sm:text-[26px] font-bold leading-[1.15] text-brand-text mb-5">
              The Complete{" "}
              <span className="text-brand-purple">Kloud AI Suite</span>
            </h1>
            <p className="font-body text-lg text-brand-text-mid leading-relaxed max-w-2xl mx-auto">
              Everything your team needs — from AI-powered documents and meetings to digital business cards and custom AI bots.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Core Product Suite ───────────────────────────────── */}
      <section className="py-20 px-12 lg:px-6" style={{ background: "linear-gradient(135deg, #F3F1FF 0%, #EBF9FF 100%)" }}>
        <FadeIn duration={0.8}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="font-heading text-4xl md:text-3xl font-bold text-brand-text mb-4">
                Core Product Suite
              </h2>
            </div>

            <div className="grid grid-cols-4 lg:grid-cols-2 md:grid-cols-1 gap-6">
              {productSuite.map((product, i) => (
                <div
                  key={i}
                  className="group relative rounded-3xl bg-white border border-zinc-100 p-7 flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: product.gradient }} />
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 text-xl flex-shrink-0" style={{ background: product.iconBg }}>
                    <i className={`bi ${product.icon}`} style={{ color: product.iconColor }} />
                  </div>
                  <h3 className="font-heading text-base font-bold text-brand-text mb-3 leading-snug">{product.header}</h3>
                  <p className="font-body text-sm text-brand-text-mid leading-relaxed flex-1">{product.body}</p>
                  <div className="mt-6">
                    <Link
                      to={product.href}
                      className="inline-flex items-center gap-1.5 font-body text-sm font-semibold transition-colors duration-200"
                      style={{ color: product.iconColor }}
                    >
                      Learn More <i className="bi bi-arrow-right text-xs" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ── Strategic Integration Pathways ───────────────────── */}
      <section className="py-20 px-12 lg:px-6 bg-white">
        <FadeIn duration={0.8}>
          <div className="max-w-6xl mx-auto">
            {/* Header row */}
            <div className="flex items-end justify-between gap-6 md:flex-col md:items-start mb-12">
              <div>
                <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-brand-purple-bg text-brand-purple text-sm font-semibold font-body tracking-wide">
                  Get Started
                </span>
                <h2 className="font-heading text-4xl md:text-3xl font-bold text-brand-text leading-snug max-w-xl">
                  Integrating Kloud AI functionality with your current systems
                </h2>
              </div>
              <div className="flex-shrink-0">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 font-body font-semibold text-base text-white bg-brand-purple hover:bg-brand-purple-dark transition-all duration-300 rounded-full px-8 py-3.5 shadow-lg shadow-brand-purple/25"
                >
                  <i className="bi bi-stars" /> Start with AI
                </Link>
              </div>
            </div>

            {/* Asymmetrical grid */}
            <div className="grid grid-cols-[1fr_1fr] md:grid-cols-1 gap-6">
              {/* Path 1 — large vertical left card */}
              <div className="relative rounded-3xl border border-zinc-100 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 flex flex-col">
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: "linear-gradient(90deg, #7562E0, #8976FD)" }} />
                <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 rounded-full bg-brand-purple-bg w-fit">
                  <span className="font-body text-xs font-semibold text-brand-purple">Option 1</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-text mb-6 leading-snug">
                  Create a Kloud Account for out of the box AI features
                </h3>
                <div className="space-y-5 flex-1">
                  {pathOneItems.map((item, i) => (
                    <div key={i} className="rounded-2xl border border-zinc-100 bg-zinc-50 p-5">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: item.iconBg }}>
                          <i className={`bi ${item.icon} text-sm`} style={{ color: item.iconColor }} />
                        </div>
                        <span className="font-heading text-sm font-bold text-brand-text">{item.title}</span>
                      </div>
                      <p className="font-body text-sm text-brand-text-mid leading-relaxed">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right column: Path 2 + Path 3 stacked */}
              <div className="flex flex-col gap-6">
                {/* Path 2 */}
                <div className="relative rounded-3xl border border-zinc-100 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 flex-1">
                  <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: "linear-gradient(90deg, #FDBA09, #FCD34D)" }} />
                  <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full w-fit" style={{ background: "#FFF6DC" }}>
                    <span className="font-body text-xs font-semibold" style={{ color: "#D99800" }}>Option 2</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-text mb-4 leading-snug">
                    Deploy one of Kloud's pre-built AI Solution models
                  </h3>
                  <p className="font-body text-sm text-brand-text-mid leading-relaxed">
                    Kloud has developed sophisticated models for Software Development, Sales, and Customer Support. Simply create an account, customize the features, and integrate with existing systems.
                  </p>
                  <div className="mt-5 flex gap-2 flex-wrap">
                    {["Software Dev", "Sales", "Customer Support"].map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full text-xs font-semibold font-body" style={{ background: "#FFF6DC", color: "#D99800" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Path 3 */}
                <div className="relative rounded-3xl border border-zinc-100 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 flex-1">
                  <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: "linear-gradient(90deg, #6DEDC3, #34D399)" }} />
                  <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 rounded-full w-fit" style={{ background: "#DFFAF3" }}>
                    <span className="font-body text-xs font-semibold" style={{ color: "#1AA97C" }}>Option 3</span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-text mb-4 leading-snug">
                    Develop your own Kloud AI sub system
                  </h3>
                  <p className="font-body text-sm text-brand-text-mid leading-relaxed">
                    Build a unique system on top of the Kloud LiveDoc and Meeting architecture using existing models as a guide. Accelerated development using the provided LiveDoc and AI collaboration framework.
                  </p>
                  <div className="mt-5 flex gap-2 flex-wrap">
                    {["Custom Architecture", "LiveDoc API", "AI Framework"].map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full text-xs font-semibold font-body" style={{ background: "#DFFAF3", color: "#1AA97C" }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ── Footer ────────────────────────────────────────────── */}
      <footer className="bg-brand-text py-12 px-12 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between md:flex-col md:gap-6 md:text-center mb-8 pb-8 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-purple flex items-center justify-center">
                <i className="bi bi-cloud-fill text-white text-lg" />
              </div>
              <span className="font-heading font-bold text-xl text-white tracking-tight">
                Kloud<span className="text-brand-purple-light"> AI</span>
              </span>
            </div>
            <div className="flex items-center gap-8 md:flex-wrap md:justify-center">
              {navLinks.map((link) => (
                <Link key={link.label} to={link.to} className="font-body text-sm text-white/60 hover:text-white transition-colors duration-200">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between md:flex-col md:gap-3 md:text-center">
            <p className="font-body text-sm text-white/40">
              &copy; {new Date().getFullYear()} Kloud AI — All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="font-body text-sm text-white/40 hover:text-white/70 transition-colors duration-200">Privacy</a>
              <a href="#" className="font-body text-sm text-white/40 hover:text-white/70 transition-colors duration-200">Terms</a>
              <a href="#" className="font-body text-sm text-white/40 hover:text-white/70 transition-colors duration-200">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ── Data ──────────────────────────────────────────────────────────────────────

const productSuite = [
  {
    icon: "bi-robot",
    header: "Develop custom AI applications for your business processes",
    body: "Pre-built AI Expert Bots for Software Development, Sales, and Customer Support.",
    href: "/products/kloud-ai",
    iconBg: "#EDE9FF", iconColor: "#7562E0",
    gradient: "linear-gradient(90deg, #7562E0, #8976FD)",
  },
  {
    icon: "bi-file-earmark-richtext-fill",
    header: "Interactive document collaboration with built-in Kloud AI",
    body: "Documents become \"self-presenting\" with AI-driven summarization, interactive Q&A, and auto-generated presentations.",
    href: "/products/livedocs",
    iconBg: "#FFF6DC", iconColor: "#D99800",
    gradient: "linear-gradient(90deg, #FDBA09, #FCD34D)",
  },
  {
    icon: "bi-camera-video-fill",
    header: "LiveDoc powered, high-performance online meetings",
    body: "Replaces screen sharing with interactive document delivery. Features voice-recognized summaries, real-time captions, and intelligent translations.",
    href: "/products/meetings",
    iconBg: "#DFFAF3", iconColor: "#1AA97C",
    gradient: "linear-gradient(90deg, #6DEDC3, #34D399)",
  },
  {
    icon: "bi-person-vcard-fill",
    header: "AI-Powered Digital Business Cards",
    body: "Streamline lead generation, sales communication, and customer support. Enables asynchronous solution recordings and instant meeting requests.",
    href: "/products/livesync",
    iconBg: "#E0F2FF", iconColor: "#0284C7",
    gradient: "linear-gradient(90deg, #38BDF8, #0284C7)",
  },
];

const pathOneItems = [
  {
    icon: "bi-file-earmark-richtext-fill",
    title: "Kloud LiveDocs",
    description: "Any document becomes self-presenting; the AI Bot answers virtually any question related to document and teamwork content.",
    iconBg: "#FFF6DC", iconColor: "#D99800",
  },
  {
    icon: "bi-camera-video-fill",
    title: "Kloud Meetings",
    description: "Attendees interactively discuss work items; AI summarizes conversations, notes, and outlines agreed-upon action items.",
    iconBg: "#DFFAF3", iconColor: "#1AA97C",
  },
];
