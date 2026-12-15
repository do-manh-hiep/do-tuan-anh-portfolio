import { useEffect } from 'react';
import './styles/filmstrip.css';
import { Navbar } from './components/Navbar';
import { HeroFilmstripSection } from './components/HeroFilmstripSection';
import { AboutAndServicesSection } from './components/AboutAndServicesSection';
import { MyWorkSection } from './components/MyWorkSection';
import { ProcessReviewsFaqSection } from './components/ProcessReviewsFaqSection';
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

export function App() {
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
      <Navbar />
      <HeroFilmstripSection />
      <AboutAndServicesSection />
      <MyWorkSection />
      <ProcessReviewsFaqSection />
      <FooterContactSection />
    </div>
  );
}

export default App;