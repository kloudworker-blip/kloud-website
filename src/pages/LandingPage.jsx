import { Link } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "../components/Navbar";
import FadeIn from "../animations/FadeIn";
import { navLinks } from "../components/Navbar";

export default function LandingPage() {
  useEffect(() => {
    document.title = "Kloud AI | The AI Expert Bot Platform for your Business Processes";
  }, []);

  return (
    <div className="font-body bg-white text-brand-text">
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pt-20 pb-10 px-12 lg:px-6">
        {/* Background blobs */}
        <div className="pointer-events-none absolute top-[-120px] right-[-100px] w-[600px] h-[600px] rounded-full bg-brand-purple-bg opacity-70 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-60px] left-[-80px] w-[400px] h-[400px] rounded-full opacity-20 blur-3xl" style={{ background: "#6DCBFF" }} />
        <div className="pointer-events-none absolute top-[40%] right-[20%] w-[200px] h-[200px] rounded-full opacity-10 blur-2xl" style={{ background: "#FDBA09" }} />

        <div className="relative max-w-6xl mx-auto flex items-center gap-16 md:flex-col md:gap-10">
          {/* Left: copy */}
          <FadeIn duration={0.7}>
            <div className="flex-1 max-w-[580px]">
              <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-brand-purple-bg border border-brand-purple/20">
                <span className="w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
                <span className="font-body text-sm font-semibold text-brand-purple tracking-wide">
                  AI Expert Bot Platform
                </span>
              </div>
              <h1 className="font-heading text-[52px] lg:text-[40px] md:text-[34px] sm:text-[28px] font-bold leading-[1.15] text-brand-text mb-5">
                The AI Expert Bot Platform{" "}
                <span className="text-brand-purple">for your Business Processes</span>
              </h1>
              <p className="font-body text-lg md:text-base text-brand-text-mid leading-relaxed mb-9 max-w-[500px]">
                Develop, Configure, and Adapt advanced AI Expert Bots to work
                with your teams — intelligently, seamlessly, at scale.
              </p>
              <div className="flex items-center gap-4 sm:flex-col sm:items-stretch">
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center gap-2 font-body font-semibold text-base text-white bg-brand-purple hover:bg-brand-purple-dark transition-all duration-300 rounded-full px-8 py-3.5 shadow-lg shadow-brand-purple/25"
                >
                  <i className="bi bi-stars" />
                  Start with AI
                </Link>
                <Link
                  to="/trial"
                  className="inline-flex items-center justify-center gap-2 font-body font-semibold text-base text-brand-purple bg-brand-purple-bg hover:bg-brand-purple/10 border border-brand-purple/25 transition-all duration-300 rounded-full px-8 py-3.5"
                >
                  Start Your Free Trial
                  <i className="bi bi-arrow-right" />
                </Link>
              </div>

              {/* Social proof strip */}
              <div className="mt-10 flex items-center gap-6 sm:flex-wrap">
                {socialProof.map((s, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: s.bg }}>
                      <i className={`bi ${s.icon} text-sm`} style={{ color: s.color }} />
                    </div>
                    <span className="font-body text-sm text-brand-text-mid">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Right: bot chat mockup */}
          <FadeIn duration={0.9}>
            <div className="flex-1 md:w-full relative">
              <div className="relative bg-white rounded-3xl border border-zinc-100 shadow-2xl shadow-brand-purple/10 p-6 max-w-[420px] md:max-w-full">
                {/* Bot header */}
                <div className="flex items-center gap-3 mb-5 pb-4 border-b border-zinc-100">
                  <div className="w-10 h-10 rounded-xl bg-brand-purple flex items-center justify-center flex-shrink-0">
                    <i className="bi bi-robot text-white text-lg" />
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-sm text-brand-text">Kloud Expert Bot</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      <span className="font-body text-xs text-brand-text-light">Active · Analyzing requirements</span>
                    </div>
                  </div>
                  <div className="ml-auto px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-purple-bg text-brand-purple">
                    Live
                  </div>
                </div>

                {/* Chat messages */}
                <div className="space-y-3 mb-5">
                  <div className="flex gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="bi bi-person text-brand-text-mid text-xs" />
                    </div>
                    <div className="bg-zinc-50 rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-[240px]">
                      <p className="font-body text-sm text-brand-text">Can you summarize the Q3 requirements doc?</p>
                    </div>
                  </div>
                  <div className="flex gap-2.5 justify-end">
                    <div className="bg-brand-purple rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[260px]">
                      <p className="font-body text-sm text-white">I've analyzed 47 pages. Here are the 5 key themes and 12 actionable stories ready for your sprint board.</p>
                    </div>
                    <div className="w-7 h-7 rounded-full bg-brand-purple flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="bi bi-robot text-white text-xs" />
                    </div>
                  </div>
                  <div className="flex gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-zinc-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="bi bi-person text-brand-text-mid text-xs" />
                    </div>
                    <div className="bg-zinc-50 rounded-2xl rounded-tl-sm px-4 py-2.5">
                      <p className="font-body text-sm text-brand-text">Generate test cases for the login feature.</p>
                    </div>
                  </div>
                </div>

                {/* Typing indicator */}
                <div className="flex items-center gap-2 px-2">
                  <div className="w-7 h-7 rounded-full bg-brand-purple flex items-center justify-center flex-shrink-0">
                    <i className="bi bi-robot text-white text-xs" />
                  </div>
                  <div className="bg-zinc-50 rounded-full px-4 py-2 flex items-center gap-1">
                    {[0, 150, 300].map((delay) => (
                      <span key={delay} className="w-1.5 h-1.5 bg-brand-text-light rounded-full animate-bounce" style={{ animationDelay: `${delay}ms` }} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating stat badges */}
              <div className="absolute -top-5 -right-5 md:hidden bg-white rounded-2xl border border-zinc-100 shadow-lg px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#FFF6DC" }}>
                  <i className="bi bi-lightning-fill text-sm" style={{ color: "#FDBA09" }} />
                </div>
                <div>
                  <div className="font-heading font-bold text-base text-brand-text">10×</div>
                  <div className="font-body text-xs text-brand-text-light">Faster delivery</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-6 md:hidden bg-white rounded-2xl border border-zinc-100 shadow-lg px-4 py-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "#DFFAF3" }}>
                  <i className="bi bi-check2-all text-sm" style={{ color: "#6DEDC3" }} />
                </div>
                <div>
                  <div className="font-heading font-bold text-base text-brand-text">99%</div>
                  <div className="font-body text-xs text-brand-text-light">Accuracy rate</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Trusted by strip ──────────────────────────────────── */}
      <div className="py-8 px-12 lg:px-6 border-y border-zinc-100">
        <p className="font-body text-xs font-semibold text-brand-text-light uppercase tracking-widest text-center mb-6">
          Trusted by teams at
        </p>
        <div className="flex items-center justify-center gap-12 md:gap-6 flex-wrap opacity-40">
          {["bi-building", "bi-cpu", "bi-graph-up", "bi-globe", "bi-briefcase"].map((icon, i) => (
            <div key={i} className="flex items-center gap-2">
              <i className={`bi ${icon} text-2xl text-brand-text`} />
              <span className="font-heading font-bold text-base text-brand-text">Company {i + 1}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Core Capabilities ─────────────────────────────────── */}
      <section className="py-20 px-12 lg:px-6 bg-white">
        <FadeIn duration={0.8}>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <span className="inline-block mb-4 px-4 py-1.5 rounded-full bg-brand-purple-bg text-brand-purple text-sm font-semibold font-body tracking-wide">
                What does Kloud AI do?
              </span>
              <h2 className="font-heading text-4xl md:text-3xl font-bold text-brand-text mb-4">
                Three Pillars of Intelligence
              </h2>
              <p className="font-body text-lg text-brand-text-mid max-w-2xl mx-auto leading-relaxed">
                Kloud AI Expert Bots bring deep contextual intelligence to every
                layer of your business workflow.
              </p>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-1 gap-8">
              {capabilities.map((cap, i) => (
                <div
                  key={i}
                  className="group relative rounded-3xl border border-zinc-100 bg-white p-8 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl" style={{ background: cap.gradient }} />
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-2xl" style={{ background: cap.iconBg }}>
                    <i className={`bi ${cap.icon}`} style={{ color: cap.iconColor }} />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-brand-text mb-3">{cap.title}</h3>
                  <p className="font-body text-brand-text-mid leading-relaxed text-sm">{cap.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {cap.tags.map((tag, j) => (
                      <span key={j} className="px-3 py-1 rounded-full text-xs font-semibold font-body" style={{ background: cap.tagBg, color: cap.iconColor }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ── Featured Solution ─────────────────────────────────── */}
      <section className="py-20 px-12 lg:px-6" style={{ background: "linear-gradient(135deg, #F3F1FF 0%, #EBF9FF 100%)" }}>
        <FadeIn duration={0.8}>
          <div className="max-w-6xl mx-auto">
            <div className="rounded-3xl bg-white border border-zinc-100 shadow-xl shadow-brand-purple/8 overflow-hidden">
              <div className="flex md:flex-col">
                {/* Left: content */}
                <div className="flex-1 p-12 md:p-8">
                  <div className="inline-flex items-center gap-2 mb-5 px-3.5 py-1.5 rounded-full bg-brand-purple-bg border border-brand-purple/20">
                    <i className="bi bi-code-slash text-brand-purple text-sm" />
                    <span className="font-body text-sm font-semibold text-brand-purple">Featured Solution</span>
                  </div>
                  <h2 className="font-heading text-3xl md:text-2xl font-bold text-brand-text mb-4 leading-snug">
                    Kloud AI for{" "}
                    <span className="text-brand-purple">Software Development</span>
                  </h2>
                  <p className="font-body text-brand-text-mid leading-relaxed mb-8">
                    Supercharge your development workflow. Kloud AI transforms
                    raw requirements into structured, actionable work — instantly.
                  </p>

                  <ul className="space-y-4 mb-10">
                    {devFeatures.map((f, i) => (
                      <li key={i} className="flex items-start gap-3.5">
                        <div className="w-6 h-6 rounded-full bg-brand-purple-bg flex items-center justify-center flex-shrink-0 mt-0.5">
                          <i className="bi bi-check2 text-brand-purple text-sm font-bold" />
                        </div>
                        <span className="font-body text-sm text-brand-text leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-4 sm:flex-col sm:items-stretch">
                    <Link
                      to="/solutions/software-development"
                      className="inline-flex items-center justify-center gap-2 font-body font-semibold text-base text-white bg-brand-purple hover:bg-brand-purple-dark transition-all duration-300 rounded-full px-8 py-3.5 shadow-md shadow-brand-purple/25"
                    >
                      Get Started <i className="bi bi-arrow-right" />
                    </Link>
                    <Link
                      to="/solutions/software-development/learn"
                      className="inline-flex items-center justify-center gap-2 font-body font-semibold text-base text-brand-purple hover:bg-brand-purple-bg transition-all duration-300 rounded-full px-8 py-3.5"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>

                {/* Right: purple output panel */}
                <div className="w-[400px] md:w-full bg-gradient-to-br from-brand-purple to-brand-purple-dark p-8 flex flex-col justify-between md:min-h-[280px]">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                      <i className="bi bi-robot text-white text-lg" />
                    </div>
                    <div>
                      <div className="font-heading font-semibold text-sm text-white">Dev Expert Bot</div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-300" />
                        <span className="font-body text-xs text-white/70">Ready</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {devOutputItems.map((item, i) => (
                      <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center gap-3 border border-white/10">
                        <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                          <i className={`bi ${item.icon} text-white text-sm`} />
                        </div>
                        <div>
                          <div className="font-heading text-xs font-semibold text-white">{item.title}</div>
                          <div className="font-body text-xs text-white/60 mt-0.5">{item.sub}</div>
                        </div>
                        <div className="ml-auto px-2 py-0.5 rounded-full text-xs font-semibold bg-white/20 text-white">
                          {item.badge}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* ── Bottom CTA ────────────────────────────────────────── */}
      <section className="py-20 px-12 lg:px-6 bg-white">
        <FadeIn duration={0.8}>
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full bg-brand-purple-bg border border-brand-purple/20">
              <i className="bi bi-rocket-takeoff text-brand-purple text-sm" />
              <span className="font-body text-sm font-semibold text-brand-purple">Get started today</span>
            </div>
            <h2 className="font-heading text-4xl md:text-3xl font-bold text-brand-text mb-5 leading-snug">
              Ready to deploy your{" "}
              <span className="text-brand-purple">AI Expert Bot</span>?
            </h2>
            <p className="font-body text-lg text-brand-text-mid mb-10 leading-relaxed">
              Join teams already using Kloud AI to accelerate delivery, reduce
              manual work, and unlock deeper insights from their documents and
              processes.
            </p>
            <div className="flex justify-center gap-4 sm:flex-col sm:items-stretch">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center gap-2 font-body font-semibold text-base text-white bg-brand-purple hover:bg-brand-purple-dark transition-all duration-300 rounded-full px-10 py-4 shadow-lg shadow-brand-purple/25"
              >
                <i className="bi bi-stars" /> Start with AI
              </Link>
              <Link
                to="/trial"
                className="inline-flex items-center justify-center gap-2 font-body font-semibold text-base text-brand-purple bg-brand-purple-bg hover:bg-brand-purple/10 border border-brand-purple/25 transition-all duration-300 rounded-full px-10 py-4"
              >
                Start Your Free Trial
              </Link>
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

const socialProof = [
  { icon: "bi-shield-check", bg: "#EDE9FF", color: "#7562E0", label: "SOC 2 Compliant" },
  { icon: "bi-lightning-fill", bg: "#FFF6DC", color: "#FDBA09", label: "No setup required" },
  { icon: "bi-people-fill", bg: "#DFFAF3", color: "#6DEDC3", label: "Team-ready" },
];

const capabilities = [
  {
    icon: "bi-file-earmark-text-fill",
    title: "Document Intelligence",
    description: "The Kloud AI Expert Bot can understand, summarize, and present documents, requirements, and project tasks — extracting the insights your team needs, instantly.",
    tags: ["Summarize", "Extract", "Present"],
    iconBg: "#EDE9FF", iconColor: "#7562E0", tagBg: "#EDE9FF",
    gradient: "linear-gradient(90deg, #7562E0, #8976FD)",
  },
  {
    icon: "bi-people-fill",
    title: "Team Integration",
    description: "The Kloud AI Expert Bot can attend team meetings, read documents, understand teamwork tasks and requirements — staying in sync with your entire team in real time.",
    tags: ["Meetings", "Tasks", "Sync"],
    iconBg: "#FFF6DC", iconColor: "#D99800", tagBg: "#FFF6DC",
    gradient: "linear-gradient(90deg, #FDBA09, #FCD34D)",
  },
  {
    icon: "bi-database-fill",
    title: "Knowledge Base",
    description: "The Kloud AI Expert Bot can answer detailed questions about your products, documents, and requirements — acting as an always-on expert across your entire knowledge base.",
    tags: ["Q&A", "Products", "Requirements"],
    iconBg: "#DFFAF3", iconColor: "#1AA97C", tagBg: "#DFFAF3",
    gradient: "linear-gradient(90deg, #6DEDC3, #34D399)",
  },
];

const devFeatures = [
  "Create development stories and tasks from requirements",
  "Create comprehensive test cases from requirements",
  "Create a complete Product Feature Map from requirements",
  "Answer detailed questions about any requirement or feature",
];

const devOutputItems = [
  { icon: "bi-kanban-fill",    title: "12 User Stories", sub: "Generated from PRD v2.3",  badge: "New"  },
  { icon: "bi-list-check",     title: "34 Test Cases",   sub: "Login + Auth flows",        badge: "Done" },
  { icon: "bi-diagram-3-fill", title: "Feature Map",     sub: "Complete product overview", badge: "Live" },
];
