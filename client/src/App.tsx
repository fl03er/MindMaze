                                      import { useEffect, useState, type ReactNode } from "react";

                                      /* ---------- DATA ---------- */
                                      type News = { title: string; date: string };
                                      type Pub = { title: string; venue: string; authors: string; tags: string[]; link: string };
                                      type Team = { role: string; nameKr: string; nameEn: string; title: string; photo: string };

                                      const NEWS: News[] = [
                                        {
                                          title:
                                            "우리 랩의 Goat 문시아 학생의 2025년 제 12회 산업안전보건 논문경진대회 산업안전보건연구원 우수상 수상",
                                          date: "July.2025",
                                        },
                                      ];

                                      const PUBS_2025: Pub[] = [
                                        {
                                          title:
                                            "Effects of different sorting table heights on low back and shoulders biomechanical loads during dungeness crab sorting",
                                          venue: "Applied Ergonomics",
                                          authors:
                                            "Mina Salehi, Seobin Choi, Kiana Kia, Allen Chan, Laurel Kincl, Jeong Ho Kim",
                                          tags: ["WorkplaceErgonomics", "LowerBackHealth", "ShoulderStrain"],
                                          link: "#",
                                        },
                                        {
                                          title:
                                            "Neck Muscular Load When Using a Smartphone While Sitting, Standing, and Walking",
                                          venue: "Human Factors",
                                          authors: "Woojin Yoon, Seobin Choi, Hyeseon Han, Gwanseob Shin",
                                          tags: ["neck muscular"],
                                          link: "#",
                                        },
                                      ];

                                      const TEAM: Team[] = [
                                        {
                                          role: "PI / Principal Investigator",
                                          nameKr: "최서빈",
                                          nameEn: "Seobin Choi",
                                          title: "Assistant Professor, Industrial Management",
                                          photo: "/prof.jpeg",
                                        },
                                      ];

                                      /* ---------- UI UTILS ---------- */
                                      const Container = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
                                        <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
                                      );

                                      const SectionTitle = ({ children, id }: { children: ReactNode; id: string }) => (
                                        <Container>
                                          <h2 id={id} className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-800 dark:text-slate-100">
                                            {children}
                                          </h2>
                                        </Container>
                                      );

                                      /* ---------- APP ---------- */
                                      export default function App() {
                                        const [open, setOpen] = useState(false);
                                        const [scrolled, setScrolled] = useState(false);

                                        useEffect(() => {
                                          const onScroll = () => setScrolled(window.scrollY > 8);
                                          window.addEventListener("scroll", onScroll);
                                          return () => window.removeEventListener("scroll", onScroll);
                                        }, []);

                                        return (
                                          <div className="min-h-screen bg-white text-slate-800 dark:bg-slate-950 dark:text-slate-100">
                                            {/* HEADER */}
                                            <header
                                              className={`sticky top-0 z-50 transition-all ${
                                                scrolled ? "bg-[#111737]/90 backdrop-blur supports-[backdrop-filter]:bg-[#111737]/70" : "bg-transparent"
                                              }`}
                                            >
                                              <Container className="flex h-16 items-center justify-between">
                                                <a href="#home" className="flex items-center gap-3">
                                                  <img src="/inulogo.png" alt="OEB LAB" className="h-10 w-10 rounded-md object-contain" />
                                                  <div className="font-semibold tracking-wide">OEB LAB</div>
                                                </a>

                                                <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                                                  <a href="#research" className="hover:opacity-80">RESEARCH</a>
                                                  <a href="#publications" className="hover:opacity-80">PUBLICATIONS</a>
                                                  <a href="#team" className="hover:opacity-80">TEAM</a>
                                                  <a href="#contact" className="hover:opacity-80">CONTACT</a>
                                                </nav>

                                                <button onClick={() => setOpen(!open)} className="md:hidden inline-flex items-center justify-center rounded-md p-2 ring-1 ring-slate-300">
                                                  <span className="sr-only">Open menu</span>
                                                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                    <line x1="3" y1="12" x2="21" y2="12" />
                                                    <line x1="3" y1="6" x2="21" y2="6" />
                                                    <line x1="3" y1="18" x2="21" y2="18" />
                                                  </svg>
                                                </button>
                                              </Container>

                                              {open && (
                                                <div className="md:hidden border-t border-slate-200 dark:border-slate-800">
                                                  <Container className="py-2 flex flex-col gap-2">
                                                    {[
                                                      { href: "#research", label: "RESEARCH" },
                                                      { href: "#publications", label: "PUBLICATIONS" },
                                                      { href: "#team", label: "TEAM" },
                                                      { href: "#contact", label: "CONTACT" },
                                                    ].map((i) => (
                                                      <a key={i.href} href={i.href} onClick={() => setOpen(false)} className="py-2">
                                                        {i.label}
                                                      </a>
                                                    ))}
                                                  </Container>
                                                </div>
                                              )}
                                            </header>

                                            {/* HOME */}
                                            <section id="home" className="relative overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-[#111737]">
                                              <div className="absolute inset-0 -z-10 bg-[radial-gradient(80rem_80rem_at_center,rgba(255,255,255,0.12),transparent_70%),radial-gradient(50rem_50rem_at_30%_40%,rgba(99,102,241,0.15),transparent_60%),radial-gradient(50rem_50rem_at_70%_60%,rgba(56,189,248,0.15),transparent_60%)]" />
                                              <Container className="py-20 md:py-28">
                                                <div className="max-w-3xl">
                                                  <h1 className="text-4xl/tight sm:text-5xl/tight font-extrabold tracking-tight text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.4)]">
                                                    Occupational Ergonomics and Biomechanics Laboratory.
                                                  </h1>
                                                  <p className="mt-4 text-slate-200/90 text-lg">
                                                    Industrial Management Engineering <br />
                                                    Incheon National University
                                                  </p>
                                                </div>
                                              </Container>
                                            </section>

                                            {/* NEWS */}
                                            <section className="py-16" aria-labelledby="news">
                                              <SectionTitle id="news">News</SectionTitle>
                                              <Container className="mt-8">
                                                <div className="divide-y divide-slate-200 dark:divide-slate-800 rounded-2xl overflow-hidden ring-1 ring-slate-200 dark:ring-slate-800">
                                                  {NEWS.map((n, i) => (
                                                    <div key={i} className="grid grid-cols-1 sm:grid-cols-[1fr_auto] items-center gap-4 px-5 sm:px-8 py-5 bg-white/70 dark:bg-slate-900/40">
                                                      <div className="text-slate-800 dark:text-slate-100">{n.title}</div>
                                                      <div className="text-slate-500 text-sm">{n.date}</div>
                                                    </div>
                                                  ))}
                                                </div>
                                              </Container>
                                            </section>

                                            {/* PUBLICATIONS */}
                                            <section id="publications" className="py-16 border-t border-slate-200 dark:border-slate-800" aria-labelledby="pubs">
                                              <SectionTitle id="pubs">Publications</SectionTitle>
                                              <Container className="mt-8">
                                                <h3 className="text-xl font-semibold">2025</h3>
                                                <div className="mt-4 space-y-6">
                                                  {PUBS_2025.map((p, i) => (
                                                    <article key={i} className="rounded-xl ring-1 ring-slate-200 dark:ring-slate-800 p-5 bg-white/70 dark:bg-slate-900/40">
                                                      <a href={p.link} className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                                                        {p.title}
                                                      </a>
                                                      <div className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                                        [{p.venue}] {p.authors}
                                                      </div>
                                                      <div className="mt-3 flex flex-wrap gap-2">
                                                        {p.tags.map((t) => (
                                                          <span key={t} className="text-xs rounded-full px-2 py-1 ring-1 ring-slate-200 dark:ring-slate-700">
                                                            {t}
                                                          </span>
                                                        ))}
                                                      </div>
                                                    </article>
                                                  ))}
                                                </div>
                                              </Container>
                                            </section>

                                            {/* TEAM */}
                                            <section id="team" className="py-16" aria-labelledby="tea
