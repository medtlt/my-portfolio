import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import ProjectGallery from './ProjectGallery';

export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('FR');
  useEffect(() => {
    document.documentElement.lang = language.toLowerCase();
  }, [language]);

  const texts = {
    FR: {
      nav: { projects: 'Projets', about: 'À Propos', contact: 'Contact' },
      hero: {
        title: 'Mohamed Tlati',
        subtitle: 'Design graphique · Production audiovisuelle · Motion design',
        cta: 'Voir Projets'
      },
      about: {
        title: 'À Propos',
        role: 'Stagiaire en Production Audiovisuelle',
        company: 'GenZ Creative Agency · 2025-2026',
        description: 'Licence en Publicité Graphique — ISAM Mahdia. Spécialisé en montage vidéo, motion design, design graphique et UI/UX.',
        tools: 'Outils & Compétences'
      },
      projects: {
        title: 'Portfolio'
      },
      contact: {
        title: 'Discutons',
        subtitle: 'Créons quelque chose d\'extraordinaire',
        email: 'medtlt29@gmail.com'
      }
    },
    EN: {
      nav: { projects: 'Projects', about: 'About', contact: 'Contact' },
      hero: {
        title: 'Mohamed Tlati',
        subtitle: 'Graphic Design · Audiovisual Production · Motion Design',
        cta: 'View Projects'
      },
      about: {
        title: 'About',
        role: 'Audiovisual Production Intern',
        company: 'GenZ Creative Agency · 2025-2026',
        description: 'Licence in Graphic Advertising — ISAM Mahdia. Specialized in video editing, motion design, graphic design, and UI/UX.',
        tools: 'Tools & Skills'
      },
      projects: {
        title: 'Portfolio'
      },
      contact: {
        title: 'Get in Touch',
        subtitle: 'Let\'s create something amazing',
        email: 'medtlt29@gmail.com'
      }
    }
  };

  const t = texts[language];

  const tools = [
    { name: 'Premiere Pro', hours: 180, color: '#9D1A38' },
    { name: 'Photoshop', hours: 127, color: '#001E36' },
    { name: 'Figma', hours: 90, color: '#F24E1E' },
    { name: 'Illustrator', hours: 16, color: '#FF9500' },
    { name: 'After Effects', hours: 5, color: '#9999FF' },
    { name: 'AI Tools', hours: 15, color: '#00D4FF' }
  ];

  const maxHours = Math.max(...tools.map(t => t.hours));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-slate-900/30 z-50 border-b border-slate-700/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#home" className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              MT.
            </a>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex gap-8 items-center">
              <a href="#projects" className="hover:text-cyan-400 transition-colors font-medium text-sm">
                {t.nav.projects}
              </a>
              <a href="#about" className="hover:text-cyan-400 transition-colors font-medium text-sm">
                {t.nav.about}
              </a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors font-medium text-sm">
                {t.nav.contact}
              </a>
              <button
                onClick={() => setLanguage(language === 'FR' ? 'EN' : 'FR')}
                className="px-3 py-1 rounded-full border border-cyan-400/50 hover:border-cyan-400 text-xs font-semibold transition-colors"
              >
                {language}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-4">
              <button onClick={() => setLanguage(language === 'FR' ? 'EN' : 'FR')} className="text-sm font-semibold">
                {language}
              </button>
              <button aria-label={language === 'FR' ? 'Menu de navigation' : 'Navigation menu'} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-3 border-t border-slate-700/30 pt-4">
              <a href="#projects" className="block hover:text-cyan-400 transition-colors">
                {t.nav.projects}
              </a>
              <a href="#about" className="block hover:text-cyan-400 transition-colors">
                {t.nav.about}
              </a>
              <a href="#contact" className="block hover:text-cyan-400 transition-colors">
                {t.nav.contact}
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              {t.hero.title}
            </span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-300 mb-12 max-w-2xl mx-auto font-light">
            {t.hero.subtitle}
          </p>

          <a
            href="#projects"
            className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all transform hover:scale-105"
          >
            {t.hero.cta}
          </a>

          <div className="mt-20 flex justify-center">
            <div className="animate-bounce">
              <ChevronDown size={32} className="text-cyan-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="scroll-mt-20 px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-16">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {t.projects.title}
            </span>
          </h2>

          <ProjectGallery language={language} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-20 px-4 py-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-16">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {t.about.title}
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 mb-20">
            <div>
              <p className="text-cyan-400 text-sm font-bold uppercase tracking-wider mb-2">Expérience</p>
              <h3 className="text-3xl font-black mb-4">{t.about.role}</h3>
              <p className="text-slate-300 mb-6">{t.about.company}</p>
              <p className="text-slate-400 leading-relaxed">{t.about.description}</p>
            </div>

            <div>
              <p className="text-cyan-400 text-sm font-bold uppercase tracking-wider mb-8">{t.about.tools}</p>
              <div className="space-y-6">
                {tools.map((tool) => (
                  <div key={tool.name}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">{tool.name}</span>
                      <span className="text-slate-400 text-sm">{tool.hours}h</span>
                    </div>
                    <div className="w-full bg-slate-700 rounded-full h-3 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${(tool.hours / maxHours) * 100}%`,
                          backgroundColor: tool.color
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-20 px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-3xl blur-2xl"></div>
            
            <div className="relative bg-slate-900/50 backdrop-blur border border-cyan-400/20 rounded-3xl p-12 md:p-16">
              <h2 className="text-5xl md:text-6xl font-black mb-4">
                <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  {t.contact.title}
                </span>
              </h2>
              <p className="text-xl text-slate-300 mb-12">{t.contact.subtitle}</p>

              <div className="space-y-6">
                <div>
                  <p className="text-slate-400 text-sm uppercase tracking-wider mb-2">Email</p>
                  <a href={`mailto:${t.contact.email}`} className="break-all text-lg font-bold hover:text-cyan-400 sm:text-2xl">
                    {t.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mt-12">
                <a href="https://behance.net/Mohamedtlati" target="_blank" rel="noopener noreferrer"
                  className="px-6 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400 rounded-lg transition-all font-semibold">
                  Behance
                </a>
                <a href="https://www.instagram.com/medtlt29" target="_blank" rel="noopener noreferrer"
                  className="px-6 py-3 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-400 rounded-lg transition-all font-semibold">
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/30 py-8 px-4 mt-20">
        <div className="max-w-7xl mx-auto text-center text-slate-400 text-sm">
          <p>© 2026 Mohamed Tlati. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
