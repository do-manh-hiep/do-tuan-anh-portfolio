import video2 from '../assets/2.mp4';
import videoSnaptik from '../assets/snaptik.vn_7717632272425585951.mp4';
import videoHi from '../assets/vid2=hi.mp4';
import vid_portfolio1 from '../assets/vid-portfolio1.mp4';

export interface WorkVideoProject {
  id: string;
  number: string;
  title: string;
  category: string;
  posterUrl?: string;
  mp4Url: string;
  webmUrl?: string;
  youtubeEmbedUrl?: string;
}

export const WORK_UI_LABELS = {
  watchButtonLabel: '▶ Watch Video',
  closeButtonLabel: 'Close ✕',
};

export const MY_WORK_PROJECTS: WorkVideoProject[] = [
  {
    id: 'project-01',
    number: '[01]',
    title: 'Comment-Reply UGC Story Ad',
    category: 'UGC & Hook Testing',
    mp4Url: video2,
  },
  {
    id: 'project-02',
    number: '[02]',
    title: 'Yoga Leggings Fit & Offer Creative',
    category: 'Meta Ads • Activewear',
    mp4Url: videoSnaptik,
  },
  {
    id: 'project-03',
    number: '[03]',
    title: 'Seamless Scrunch Shorts Demo',
    category: 'AI Creative Production',
    mp4Url: videoHi,
  },
  {
    id: 'project-04',
    number: '[04]',
    title: 'Activewear Stretch & Fabric Showcase',
    category: 'E-commerce Video Ad',
    mp4Url: vid_portfolio1,
  },
];
