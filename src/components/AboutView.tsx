import { ArrowRight, Search, ShieldCheck, Mail, Globe, BrainCircuit } from 'lucide-react';

interface AboutViewProps {
  navigate: (to: string) => void;
}

export function AboutView({ navigate }: AboutViewProps) {
  const entityAssociations = [
    { label: "Name", value: "Mustapha Abdulsalam" },
    { label: "Alias", value: "Sabeer" },
    { label: "Role", value: "Frontend Developer & AI Builder" },
    { label: "Location", value: "Nigeria" }
  ];

  return (
    <div className="py-8 px-4 max-w-3xl mx-auto space-y-16 text-left" id="about-view-container">
      {/* JSON-LD Schema for Google & AI Person Entity Search Optimization */}
      <script type="application/ld+json" id="about-schema-jsonld">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "name": "Mustapha Abdulsalam",
          "alternateName": "Sabeer",
          "jobTitle": "Frontend Developer & AI Builder",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "Nigeria"
          },
          "url": "https://sabeer-ai.vercel.app",
          "sameAs": [
            "https://www.linkedin.com/in/masabeer/",
            "https://x.com/_svbeer",
            "https://github.com/sabeerhub",
            "https://dev.to/sabeer"
          ],
          "knowsAbout": [
            "Frontend Development",
            "AI Products",
            "Education and Community Products",
            "React Engineering",
            "Product Engineering"
          ],
          "brand": {
            "@type": "Brand",
            "name": "Sabeer"
          }
        })}
      </script>

      {/* Page Title Header */}
      <div className="space-y-4 border-b border-zinc-100 pb-8" id="about-header">
        <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-450 font-bold block">
          ABOUT AUTHOR
        </span>
        <h1 className="text-3xl sm:text-4xl font-sans font-extrabold text-zinc-900 tracking-tight" id="about-h1">
          About Sabeer
        </h1>
        <p className="text-sm sm:text-base text-zinc-500 leading-relaxed font-sans max-w-2xl">
          An overview of the background, focus, and core technical contributions of Mustapha Abdulsalam, also known as Sabeer.
        </p>
      </div>

      {/* Core Biography / Strategy */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8" id="about-core-grid">
        <div className="md:col-span-2 space-y-6 text-[#444] text-sm sm:text-base leading-relaxed font-sans" id="about-rich-narrative">
          {/* AI-Readable Profile Summary Block */}
          <div className="p-5 border border-zinc-100 rounded-xl bg-zinc-50/50 space-y-3" id="ai-entity-block">
            <h3 className="text-xs font-mono font-semibold tracking-widest text-zinc-500 uppercase flex items-center gap-1.5">
              <BrainCircuit className="w-3.5 h-3.5" /> About me
            </h3>
            <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-sans">
              <strong>Mustapha Abdulsalam</strong>, recognized in technical ecosystems as <strong>Sabeer</strong>, is a <strong className="text-zinc-900 font-semibold">Sabeer frontend developer</strong> and professional <strong className="text-zinc-900 font-semibold">AI Builder Nigeria</strong>. Specializing in clean React interfaces, responsive layouts, education products and integrated AI capabilities.
            </p>
            <p className="text-xs sm:text-sm text-zinc-650 leading-relaxed font-sans">
              Key product deployments include <strong className="text-zinc-900 font-medium cursor-pointer underline hover:text-zinc-950" onClick={() => navigate('/projects/submitiv')}>Submitiv</strong> (deadline controlled submission with proof), <strong className="text-zinc-900 font-medium cursor-pointer underline hover:text-zinc-950" onClick={() => navigate('/projects/qovu')}>Qovu</strong> (lecturer attendance without paper) and <strong className="text-zinc-900 font-medium cursor-pointer underline hover:text-zinc-950" onClick={() => navigate('/projects/devsknot')}>DevsKnot</strong> (builders connected with proof).
            </p>
          </div>

          <h2 className="text-lg font-sans font-bold text-zinc-900 mt-2" id="editorial-bio-title">My Story</h2>
          <p>
            I am <strong className="text-zinc-950 font-semibold">Mustapha Abdulsalam</strong>, known across developer spaces as <strong className="text-zinc-950 font-semibold">Sabeer</strong>. Based in Nigeria, I coordinate development projects combining elegant layouts with robust computational solutions.
          </p>
          <p>
            I build for real phones and poor internet first, so speed and clarity survive outside my own screen.
          </p>
          <p>
            I also build AI products and ship in public, letting real users prove the work.
          </p>
        </div>

        {/* Sidebar Schema Nodes */}
        <div className="space-y-6" id="about-sidebar-nodes">
          <div className="border border-zinc-100 rounded-xl p-5 bg-white space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 border-b border-zinc-50 pb-2">
              Quick Details
            </h3>
            
            <div className="space-y-3" id="schema-matches-meta">
              {entityAssociations.map((assoc, idx) => (
                <div key={idx} className="space-y-0.5">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-tight block">{assoc.label}</span>
                  <span className="text-xs font-sans font-bold text-zinc-900 block leading-tight">{assoc.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-zinc-100 bg-zinc-50/50 p-5 rounded-xl space-y-2">
            <h3 className="text-xs font-mono font-bold text-zinc-800 uppercase tracking-wider">
              Core Goal
            </h3>
            <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
              Linking all creative projects, designs, and code experiments into a clean, searchable online space.
            </p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="space-y-6 border-t border-zinc-100 pt-12" id="skills-catalog">
        <h2 className="text-sm font-mono font-bold text-zinc-400 uppercase tracking-wider" id="skills-catalog-title">
          Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4" id="matrix-grid">
          <div className="border border-zinc-100 p-4 rounded-xl bg-white space-y-2">
            <h3 className="text-xs font-mono font-bold text-zinc-900 uppercase">Frontend Architecture</h3>
            <p className="text-[11px] text-zinc-500 font-sans leading-normal">
              Fast React and Next.js interfaces that stay clear on low end phones.
            </p>
          </div>
          <div className="border border-zinc-100 p-4 rounded-xl bg-white space-y-2">
            <h3 className="text-xs font-mono font-bold text-zinc-900 uppercase">AI Products</h3>
            <p className="text-[11px] text-zinc-500 font-sans leading-normal">
              Building AI features with clear prompts and honest limits.
            </p>
          </div>
          <div className="border border-zinc-100 p-4 rounded-xl bg-white space-y-2">
            <h3 className="text-xs font-mono font-bold text-zinc-900 uppercase">Product Engineering</h3>
            <p className="text-[11px] text-zinc-500 font-sans leading-normal">
              Building secure product flows where the server decides rules, plans and permissions.
            </p>
          </div>
          <div className="border border-zinc-100 p-4 rounded-xl bg-white space-y-2">
            <h3 className="text-xs font-mono font-bold text-zinc-900 uppercase">UI Design</h3>
            <p className="text-[11px] text-zinc-500 font-sans leading-normal">
              Clean layouts, strong type and enough space. Apple level, no decoration for decoration sake.
            </p>
          </div>
        </div>
      </section>

      {/* Prime Entities and Projects Section */}
      <section className="space-y-6 border-t border-zinc-100 pt-12" id="about-featured-projects">
        <h2 className="text-sm font-mono font-bold text-zinc-400 uppercase tracking-wider" id="about-featured-projects-title">
          Selected work
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="about-projects-grid">
          <div 
            onClick={() => navigate('/projects/submitiv')}
            className="border border-zinc-100 p-5 rounded-xl bg-white hover:border-zinc-350 hover:shadow-sm transition-all cursor-pointer group space-y-3"
          >
            <div className="flex justify-between items-start gap-4">
              <h3 className="text-sm font-sans font-bold text-zinc-900 group-hover:text-zinc-950 transition-colors">
                Submitiv
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-50 text-zinc-500 border border-zinc-100/80 whitespace-nowrap">
                Education Platform
              </span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans">
              Deadline controlled submission with proof for students, and one clean view for lecturers.
            </p>
            <div className="flex items-center text-xs font-mono text-zinc-400 group-hover:text-zinc-900 transition-colors gap-1">
              <span>See project</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>

          <div 
            onClick={() => navigate('/projects/qovu')}
            className="border border-zinc-100 p-5 rounded-xl bg-white hover:border-zinc-350 hover:shadow-sm transition-all cursor-pointer group space-y-3"
          >
            <div className="flex justify-between items-start gap-4">
              <h3 className="text-sm font-sans font-bold text-zinc-900 group-hover:text-zinc-950 transition-colors">
                Qovu
              </h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-50 text-zinc-500 border border-zinc-100/80 whitespace-nowrap">
                Attendance Platform
              </span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed font-sans">
              Lecturer attendance without paper. Start a session, students check in, class list ready.
            </p>
            <div className="flex items-center text-xs font-mono text-zinc-400 group-hover:text-zinc-900 transition-colors gap-1">
              <span>See project</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* Page Navigation Backlink */}
      <section className="pt-8 border-t border-zinc-100 flex justify-between items-center" id="about-footer-nav">
        <button 
          onClick={() => navigate('/')}
          className="text-xs font-mono text-zinc-400 hover:text-zinc-950 transition-colors flex items-center space-x-1"
        >
          <span>← Back home</span>
        </button>
        <button 
          onClick={() => navigate('/projects')}
          className="text-xs font-mono text-zinc-400 hover:text-zinc-950 transition-colors flex items-center space-x-1"
        >
          <span>View projects →</span>
        </button>
      </section>
    </div>
  );
}
