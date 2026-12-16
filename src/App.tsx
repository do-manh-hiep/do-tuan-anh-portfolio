import { useEffect } from 'react';
import { SEO_CONFIG } from './data';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndServicesSection } from './components/AboutAndServicesSection';
import { ExperienceAndNumbersSection } from './components/ExperienceAndNumbersSection';
import { MyWorkSection } from './components/MyWorkSection';
import { ProcessFaqSection } from './components/ProcessFaqSection';
import { FooterContactSection } from './components/FooterContactSection';

declare global {
  interface Window {
    Webflow?: {
      destroy?: () => void;
      ready?: () => void;
      require?: (module: string) => {
        init?: () => void;
      };
    };
  }
}

function upsertMetaTag(attrName: 'name' | 'property', attrValue: string, content: string) {
  if (!content) return;
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertLinkTag(rel: string, href: string) {
  if (!href) return;
  let link = document.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function App() {
  useEffect(() => {
    document.documentElement.lang = SEO_CONFIG.lang;
    document.title = SEO_CONFIG.title;
    upsertMetaTag('name', 'description', SEO_CONFIG.description);
    upsertMetaTag('name', 'keywords', SEO_CONFIG.keywords);
    upsertMetaTag('name', 'author', SEO_CONFIG.author);
    upsertMetaTag('property', 'og:title', SEO_CONFIG.ogTitle);
    upsertMetaTag('property', 'og:description', SEO_CONFIG.ogDescription);
    upsertMetaTag('property', 'og:image', SEO_CONFIG.ogImage);
    upsertLinkTag('icon', SEO_CONFIG.faviconUrl);
    upsertLinkTag('apple-touch-icon', SEO_CONFIG.appleTouchIconUrl);
  }, []);

  useEffect(() => {
    const initWebflow = () => {
      const wf = window.Webflow;
      if (wf) {
        wf.destroy?.();
        wf.ready?.();
        wf.require?.('ix2')?.init?.();
      }
    };

    const playAllVideos = () => {
      const videos = document.querySelectorAll<HTMLVideoElement>('video');
      videos.forEach((video) => {
        video.defaultMuted = true;
        video.muted = true;
        video.setAttribute('muted', '');
        video.setAttribute('playsinline', '');
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Bỏ qua nếu trình duyệt chặn autoplay trước khi tương tác
          });
        }
      });
    };

    initWebflow();
    playAllVideos();

    const handleLoad = () => {
      initWebflow();
      playAllVideos();
    };

    window.addEventListener('load', handleLoad);
    return () => window.removeEventListener('load', handleLoad);
  }, []);

  return (
    <div id="top" className="body-wrapper">
      <div className="bg-art" aria-hidden="true" />
      <Navbar />
      <HeroSection />
      <AboutAndServicesSection />
      <ExperienceAndNumbersSection />
      <MyWorkSection />
      <ProcessFaqSection />
      <FooterContactSection />
    </div>
  );
}

export default App;
