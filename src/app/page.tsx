export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-2 w-2 rounded-full bg-[#00FFD1]" />
            <span className="text-sm font-semibold tracking-wide">JB</span>
          </div>

          <nav className="hidden gap-8 text-sm text-white/70 md:flex">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#projects" className="hover:text-white">Projects</a>
            <a href="#skills" className="hover:text-white">Skills</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00FFD1]/30 bg-[#00FFD1]/10 px-3 py-1 text-xs text-[#00FFD1]">
            Available for Opportunities
          </div>

          <h1 className="mt-6 text-4xl font-semibold leading-tight md:text-6xl">
            Building Intelligent <br /> Systems. Engineering the <br /> Future.
          </h1>

          <p className="mt-5 text-base text-white/70">
            AI/ML Engineer | Backend Developer | Startup Builder
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="border border-[#00FFD1] bg-[#00FFD1] px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
            >
              View Projects →
            </a>
            <a
              href="#contact"
              className="border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Contact
            </a>
          </div>

          <div className="mt-6 flex gap-3 text-sm text-white/60">
            <span className="rounded border border-white/10 bg-white/5 px-3 py-2">
              LLM + RAG Systems
            </span>
            <span className="rounded border border-white/10 bg-white/5 px-3 py-2">
              AI Product Building
            </span>
            <span className="rounded border border-white/10 bg-white/5 px-3 py-2">
              Scalable Backends
            </span>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative">
          <div className="absolute -inset-6 rounded-3xl bg-[#00FFD1]/10 blur-2xl" />
          <div className="relative flex h-80 items-center justify-center rounded-2xl border border-[#00FFD1]/30 bg-gradient-to-b from-white/5 to-black">
            <div className="text-center">
              <div className="mx-auto mb-3 h-12 w-12 rounded border border-[#00FFD1]/30 bg-[#00FFD1]/10" />
              <p className="text-sm text-white/60">Minimal AI Visual</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold">About</h2>
        <p className="mt-4 max-w-3xl text-white/70">
          I’m Jeevetesh Bhanot — focused on building AI-driven systems that feel
          practical, fast, and reliable. I enjoy working on LLM/RAG workflows,
          intelligent product features, and backend systems that scale cleanly.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            { k: "Focus", v: "AI Systems + Products" },
            { k: "Stack", v: "Next.js • Python • APIs" },
            { k: "Goal", v: "Ship real, useful things" },
          ].map((x) => (
            <div
              key={x.k}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <p className="text-sm text-white/60">{x.k}</p>
              <p className="mt-2 text-lg font-semibold">{x.v}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold">Featured Projects</h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Margveda",
              badge: "Coming Soon",
              desc: "AI-powered career copilot for students that turns goals into structured learning paths.",
              tags: ["Python", "RAG", "OpenAI API", "React"],
            },
            {
              title: "Intelligent Codebase Context CLI",
              desc: "Cursor-style assistant that retrieves only task-relevant codebase context to improve answers.",
              tags: ["Node.js", "LLMs", "CLI", "LangChain"],
            },
            {
              title: "SignBridge",
              desc: "Real-time sign language translation using computer vision and deep learning.",
              tags: ["Python", "OpenCV", "CNN", "TensorFlow"],
            },
            {
              title: "Voice-Based Email System (Blind)",
              desc: "Accessibility-first email client with voice commands and text-to-speech.",
              tags: ["Python", "Speech", "SMTP", "Django"],
            },
            {
              title: "Face Mask Detection (CNN)",
              desc: "Real-time mask detection system using convolutional neural networks.",
              tags: ["Keras", "TensorFlow", "OpenCV", "CNN"],
            },
            {
              title: "AI-Powered Learning Assistant",
              desc: "Personalized learning recommendations + progress tracking concept.",
              tags: ["Django", "PostgreSQL", "AWS", "React"],
            },
          ].map((p) => (
            <div
              key={p.title}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-[#00FFD1]/40"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                {p.badge ? (
                  <span className="rounded-full border border-[#00FFD1]/30 bg-[#00FFD1]/10 px-3 py-1 text-xs text-[#00FFD1]">
                    {p.badge}
                  </span>
                ) : null}
              </div>
              <p className="mt-3 text-sm text-white/70">{p.desc}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded border border-white/10 bg-black/30 px-2 py-1 text-xs text-white/70"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-5 text-sm text-[#00FFD1] opacity-80 group-hover:opacity-100">
                Code →
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold">Technical Skills</h2>

        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {[
            { title: "Languages", items: ["Python", "C++", "JavaScript", "SQL"] },
            { title: "AI/ML", items: ["Transformers", "NLP", "CNN", "RAG"] },
            { title: "Backend", items: ["Django", "FastAPI", "REST APIs", "Node.js"] },
            { title: "Cloud & Tools", items: ["AWS", "Docker", "Git", "Linux"] },
          ].map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-sm font-semibold text-white/80">{s.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <span
                    key={it}
                    className="rounded border border-[#00FFD1]/20 bg-[#00FFD1]/5 px-3 py-1 text-xs text-[#00FFD1]"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-semibold">Get in touch</h2>
        <p className="mt-3 text-white/70">
          Want to collaborate or discuss opportunities? Reach out.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className="border border-[#00FFD1] bg-[#00FFD1] px-5 py-3 text-sm font-semibold text-black transition hover:opacity-90"
            href="mailto:jeeveteshbhanot163@gmail.com"
          >
            Email Me →
          </a>
          <a
            className="border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            href="https://www.linkedin.com/in/jeevetesh-bhanot/"
          >
            LinkedIn
          </a>
          <a
            className="border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            href="https://github.com/"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Jeevetesh Bhanot</p>
          <p className="text-white/40">Built with Next.js + Tailwind</p>
        </div>
      </footer>
    </main>
  );
}
