export interface ApkConfig {
  fileName: string;
  fileId: string;
  sizeBytes: number;
  sizeLabel: string;
  minAndroid: string;
  lastModified: string;
  downloadUrl: string;
  driveFolderUrl: string;
}

export interface ScreenshotItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  theme: 'light' | 'dark';
  alt: string;
}

export const LINKS = {
  githubRepo: 'https://github.com/Tarunbuilds0151/GlassVault',
  githubProfile: 'https://github.com/Tarunbuilds0151',
  driveFolder:
    'https://drive.google.com/drive/folders/1RIlkFXeaIb44F_KwDgOjlUsPefJl9ghj',
} as const;

export const APK_CONFIG: ApkConfig = {
  fileName: 'glassvault.apk',
  fileId: '1ZwLuH4zqYTXnYpGdvy0by60DcxTxn-AA',
  sizeBytes: 27450201,
  sizeLabel: '26.2 MB',
  minAndroid: 'Android 5.0+',
  lastModified: 'Dec 27, 2026',
  downloadUrl:
    'https://drive.usercontent.google.com/download?id=1ZwLuH4zqYTXnYpGdvy0by60DcxTxn-AA&export=download&confirm=t',
  driveFolderUrl: LINKS.driveFolder,
};

export const SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'home-light',
    src: '/screenshots/home-light.jpg',
    title: 'Home — Grey Glass',
    caption: 'Frosted pearl-grey canvas with stacked folder glass and floating dock.',
    theme: 'light',
    alt: 'GlassVault home screen in Grey Light Liquid Glass theme showing Available Space bar, stacked Downloads, Documents, Pictures, and Videos folders, and floating dock',
  },
  {
    id: 'home-dark',
    src: '/screenshots/home-dark.jpg',
    title: 'Home — Monochromatic',
    caption: 'OLED pitch black with crisp hairline specular borders and calm contrast.',
    theme: 'dark',
    alt: 'GlassVault home screen in Monochromatic Dark theme on pitch black with translucent folder cards and floating Liquid Glass dock',
  },
  {
    id: 'storage-bin',
    src: '/screenshots/storage-bin-dark.jpg',
    title: '3D Glass Storage Bin',
    caption: 'Fluid water layers across categories with one-tap Cache cleaning and Ring Chart toggle.',
    theme: 'dark',
    alt: 'GlassVault Storage screen showing the 3D Glass Storage Bin filled to 67 percent with Photos, Videos, Documents, Audio, and Cache layers plus Clear Cache button',
  },
  {
    id: 'all-files',
    src: '/screenshots/all-files-dark.jpg',
    title: 'All Files & Sort',
    caption: 'Breadcrumb navigation, instant filter bar, and Name, Date, or Size sorting.',
    theme: 'dark',
    alt: 'GlassVault All Files screen showing Internal storage folders, filter input, sort pills for Name, Date, and Size, and view switcher',
  },
  {
    id: 'search',
    src: '/screenshots/search-dark.jpg',
    title: 'Live Search',
    caption: 'Find documents, media, and folders instantly as you type.',
    theme: 'dark',
    alt: 'GlassVault live search screen filtering local files with instant results, file type badges, sizes, and modified dates',
  },
  {
    id: 'settings',
    src: '/screenshots/settings-dark.jpg',
    title: 'Appearance & Blur',
    caption: 'Switch Grey, Mono, or System theme, accent colors, 6 built-in fonts, and RenderEffect blur.',
    theme: 'dark',
    alt: 'GlassVault Settings screen showing Grey, Mono, and System theme selector, With Colors and Without Colors toggle, App Font picker, and Enhanced Glass Blur switch',
  },
];
