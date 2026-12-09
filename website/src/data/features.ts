export interface GalleryFeature {
  id: 'spaces' | 'shields' | 'navigation';
  tabLabel: string;
  indexLabel: string;
  title: string;
  copy: string;
  imageBase: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export const GALLERY_FEATURES: GalleryFeature[] = [
  {
    id: 'spaces',
    tabLabel: 'Spaces',
    indexLabel: '01',
    title: 'A little space for everything.',
    copy: 'Keep personal browsing, work and focus sessions in their own Spaces. Bring important tabs closer with pinned shortcuts.',
    imageBase: 'noble-spaces',
    width: 540,
    height: 1224,
    alt: 'Noble Browser Spaces drawer showing Personal Space, pinned tabs and open tab cards.',
    caption: 'Personal Space · Tabs and pinned shortcuts.',
  },
  {
    id: 'shields',
    tabLabel: 'Shields',
    indexLabel: '02',
    title: 'More control, within reach.',
    copy: 'Noble puts its Shields controls close to the page, so you can see and adjust supported protections as you browse.',
    imageBase: 'noble-shields',
    width: 540,
    height: 1224,
    alt: 'Noble Browser Shields sheet displaying per-site tracker, HTTPS upgrade, fingerprinting and script toggles.',
    caption: 'Shields · Per-page controls (sample display values).',
  },
  {
    id: 'navigation',
    tabLabel: 'Navigation',
    indexLabel: '03',
    title: 'Built for your thumb.',
    copy: 'Navigate with a bottom command dock and discover gestures in Settings. Switch Spaces and tabs without losing sight of what brought you to the web.',
    imageBase: 'noble-navigation',
    width: 540,
    height: 1166,
    alt: 'Noble Browser active webpage view with the floating bottom command dock.',
    caption: 'Command dock · Bottom navigation and quick gestures.',
  },
];
