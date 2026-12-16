import { useEffect } from 'react';
import { SEO } from './data';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Work } from './components/Work';
import { About, Contact, Experience, Faq, Hooks, Marquee, Process } from './components/Sections';
import { useReveal } from './utils/useReveal';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function App() {
  useEffect(() => {
    document.documentElement.lang = SEO.lang;
    document.title = SEO.title;
    setMeta('name', 'description', SEO.description);
    setMeta('property', 'og:title', SEO.title);
    setMeta('property', 'og:description', SEO.description);
    setMeta('property', 'og:image', new URL(SEO.ogImage, window.location.href).href);
  }, []);

  useReveal();

  return (
    <div id="top" className="page">
      <div className="bg-art" aria-hidden="true" />
      <a className="skip" href="#work">
        Skip to work
      </a>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Process />
        <Hooks />
        <About />
        <Experience />
        <Faq />
      </main>
      <Contact />
    </div>
  );
}
