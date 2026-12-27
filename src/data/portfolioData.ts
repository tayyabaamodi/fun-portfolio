/**
 * Automatically bundles any personal photos placed in `src/assets/photos/`.
 * Supported extensions: .jpg, .jpeg, .png, .webp, .avif, .gif
 */
const BUNDLED_LOCAL_PHOTOS = import.meta.glob(
  '../assets/photos/*.{png,jpg,jpeg,webp,avif,gif,PNG,JPG,JPEG,WEBP,AVIF,GIF}',
  { eager: true, import: 'default' },
) as Record<string, string>;

function resolveLocalPhoto(
  preferredName: string,
  fallbackUrl: string,
): string {
  const target = preferredName.toLowerCase();
  for (const [filePath, resolvedUrl] of Object.entries(BUNDLED_LOCAL_PHOTOS)) {
    const fileName = filePath.split('/').pop() ?? '';
    const stem = fileName.replace(/\.[^.]+$/, '').toLowerCase();
    if (fileName.toLowerCase() === target || stem === target) {
      return resolvedUrl;
    }
  }
  return fallbackUrl;
}

/**
 * Update these names if you drop custom-named photos into `src/assets/photos/`
 * (you can use either a base name like 'hero-doll' or include extension 'hero-doll.jpg').
 */
export const LOCAL_PHOTO_FILENAMES = {
  heroDoll: 'hero-doll',
  aboutPolaroid: 'about-polaroid',
  aboutPortrait: 'about-portrait',
  laptopWallpaper: 'laptop-wallpaper',
  scrapbookMoment1: 'moment-1',
  scrapbookMoment2: 'moment-2',
  scrapbookMoment3: 'moment-3',
  scrapbookPortrait: 'scrapbook-portrait',
  bunnyPixel: 'Bunny pixel art',
  pastelBlossom: '1123085225878552405',
} as const;

export const FALLBACK_IMAGES = {
  heroDoll:
    'https://lh3.googleusercontent.com/aida/ALJJyrBZE3t0JVSN04CHXW4w3mHJldooLj3jxPXrj55lnwMh3CH4BOfZlIb87_JzUoI8ExfzZNlVjpH8BxMlnbMTw0EJF5WxKkiPxmAXE0nOVhd3Ff2x4qT1jMcdkTuqZGEmv866uSmuIuz_Q-6UpZAnfgHbDJ2KkbTFo_Bg0jCjO_CR_qifuZIS17HHcc0P3z2EPHjceTT-kknbUIQuRGpzWrEfVjA-jYqlYZaRa7cDPL4CtRlZPQ',
  aboutPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJMttPG_s95CAcrF4A4p5LPY-FhtCQF2BKa9v_veFtl_Ftr2cUQ9cTYNOrK1s9LAmTydLtvt6sjplYuqAY5-DMKdhl8MFsrm62pnOwa8KpMlgeqH31DvH7FyoinaohFvcDGGPBxx1ibGmYsRo2Dl1CE2MefYLSHpJh2aQchzA_0hpsv3yDibME7T3GT6AV4NMN41Z7QZ4O52aL26ktI9AasgXH8gYam6mC08SktlR1P-qGyGDIV2Z8Xw',
  laptopWallpaper:
    'https://lh3.googleusercontent.com/aida/ALJJyrCLJjdTVn1y6XcbN5JW9D_aG3dFYSaB2tt7tIdVTex0x8Zy9zsxCENmk1R0NuhP02D1sb-VzP8VCVFZ_t4FurRnq9DNHC7xOGVhay0oZNp1Cn640rTeaaktsswACMeLQTuBqHlEDdPayFDeWpAXo5-_CdOKXurA07qBvJQcATMdY04kaGlrRQNOqCeNkfSFDIqNrpVjzOTV-x3UNIE-DW5l46AT8MFD1Dwe27VwVwqwHgrQGSZhs4-wuR4',
  scrapbookMoment1:
    'https://lh3.googleusercontent.com/aida/ALJJyrDTGe_7DjdpgLOV9hvG_BcZMddUOg0ok8VvzQH-ArwgEn1GAV5i4Tkc-R61uYPfRgKSYzZbp1Nogbdy3j50mJGWK6ouWQ_S4iOHjHOoPCMMcS_2ZFuvwCp0nSC72NQI5W2gHT9Ny39dfR94gqKPFfx-9Y0D_TBfrXzk0J8awaqV9kR7-qanI3j7whVdA4i-nzw6kQ67FxPzKIhPa8826HpPFuHwJ88VCkdG2UXo9ZWzvyH9J6aYtUBSlmxrug8',
  scrapbookMoment2:
    'https://lh3.googleusercontent.com/aida/ALJJyrCABofCEelKBOSLJPzbOWO7m7we3d8iVrAaMtqRUfBgzg1zeVNEkQ9QaLs55xhhZYz3xcxddZ59MhWIQLamv-Qcs-EpxjswG46qAZ-cDixxS3U0EFRpQN9fDToCib7qoZCXfoxtVTSc5LM12Z0ujcrrxOtOcfl1ACB0M3hHopLSMXDfbMBdhwanK8qdJOpM4dMygLhJRUZy6XflvYUVeodFV6mmHR4M2Wn1aQkFU50cqHqChc9IvZij_w-1bg',
  scrapbookMoment3:
    'https://lh3.googleusercontent.com/aida/ALJJyrCPOBViLzfm-dRGSbmNoSoE3XZ52S03mNeqUORVF963E-u_gVLA8E5Z93KQ6gM1rbMaxfmRQhRE5V-lPD6fAcij-VPIXnHdgC9XVE4HrPuRjOYxvq_etudB9uweVRYXe-pubCShWXfgDDBREH7uTgXkb_B_jDN7V6El4Gf5zXJvWi4UYVodd0Aw1fqJ3mQo92s7gJmm3E1W60oqWRuT12Y4M2RYvaqZSqZQMjrpu-5Vx4aaH6WNq7Md0j-3-D0',
} as const;

const resolvedAboutPortrait = resolveLocalPhoto(
  LOCAL_PHOTO_FILENAMES.aboutPortrait,
  FALLBACK_IMAGES.aboutPortrait,
);

export const PORTFOLIO_IMAGES = {
  heroDoll: resolveLocalPhoto(
    LOCAL_PHOTO_FILENAMES.heroDoll,
    FALLBACK_IMAGES.heroDoll,
  ),
  aboutPolaroid: resolveLocalPhoto(
    LOCAL_PHOTO_FILENAMES.aboutPolaroid,
    FALLBACK_IMAGES.scrapbookMoment1,
  ),
  aboutPortrait: resolvedAboutPortrait,
  laptopWallpaper: resolveLocalPhoto(
    LOCAL_PHOTO_FILENAMES.laptopWallpaper,
    FALLBACK_IMAGES.laptopWallpaper,
  ),
  scrapbookMoment1: resolveLocalPhoto(
    LOCAL_PHOTO_FILENAMES.scrapbookMoment1,
    FALLBACK_IMAGES.scrapbookMoment1,
  ),
  scrapbookMoment2: resolveLocalPhoto(
    LOCAL_PHOTO_FILENAMES.scrapbookMoment2,
    FALLBACK_IMAGES.scrapbookMoment2,
  ),
  scrapbookMoment3: resolveLocalPhoto(
    LOCAL_PHOTO_FILENAMES.scrapbookMoment3,
    FALLBACK_IMAGES.scrapbookMoment3,
  ),
  scrapbookPortrait: resolveLocalPhoto(
    LOCAL_PHOTO_FILENAMES.scrapbookPortrait,
    resolvedAboutPortrait,
  ),
  bunnyPixel: resolveLocalPhoto(
    LOCAL_PHOTO_FILENAMES.bunnyPixel,
    FALLBACK_IMAGES.scrapbookMoment1,
  ),
  pastelBlossom: resolveLocalPhoto(
    LOCAL_PHOTO_FILENAMES.pastelBlossom,
    FALLBACK_IMAGES.scrapbookMoment2,
  ),
} as const;

export interface FolderCardItem {
  tag: string;
  title: string;
  body: string;
  thumb?: string;
  thumbAlt?: string;
}

export interface FolderEntry {
  id: 'favourites' | 'playlist' | 'keepsakes' | 'minibuilds' | 'someday';
  icon: string;
  label: string;
  bgClass: string;
  textClass: string;
  title: string;
  desc: string;
  cards: FolderCardItem[];
}

export const LAPTOP_FOLDERS: FolderEntry[] = [
  {
    id: 'favourites',
    icon: 'favorite',
    label: 'My Favourites',
    bgClass: 'bg-primary',
    textClass: 'text-on-primary',
    title: 'My Favourites',
    desc: 'a few small favourites i always come back to.',
    cards: [
      {
        tag: 'books',
        title: 'the little prince & the book thief',
        body: 'both stay with me forever.',
      },
      {
        tag: 'movies',
        title: 'grave of the fireflies & the blue umbrella',
        body: 'completely different vibes, both unforgettable.',
      },
      {
        tag: 'drink',
        title: 'coffee',
        body: 'coffee, always.',
      },
      {
        tag: 'vibe',
        title: 'jolly, smiley, soft, calm',
        body: 'warm sunlight and gentle vintage charm.',
      },
    ],
  },
  {
    id: 'playlist',
    icon: 'music_note',
    label: 'My Playlist',
    bgClass: 'bg-sky-accent',
    textClass: 'text-on-sky-accent',
    title: 'My Playlist',
    desc: 'what i listen to depending on the moment.',
    cards: [
      {
        tag: 'jazz',
        title: 'jazz',
        body: 'easygoing, warm, and always hits right.',
      },
      {
        tag: 'vintage',
        title: 'vintage & pleasant',
        body: 'calm, classic, nice to have on in the background.',
      },
      {
        tag: 'energy',
        title: 'party tracks',
        body: 'fun, loud, good mood boosters when i want energy.',
      },
      {
        tag: 'mix',
        title: 'everything else',
        body: 'i honestly listen to all kinds of music depending on the moment.',
      },
    ],
  },
  {
    id: 'keepsakes',
    icon: 'photo_camera',
    label: 'Quiet Keepsakes',
    bgClass: 'bg-tertiary',
    textClass: 'text-on-tertiary',
    title: 'Quiet Keepsakes',
    desc: 'soft little things worth holding onto.',
    cards: [
      {
        tag: 'keepsake 01',
        title: 'warm sunbeams',
        body: 'afternoon light coming through a window when everything feels quiet and unhurried.',
      },
      {
        tag: 'keepsake 02',
        title: 'little happy things',
        body: 'a good cup of coffee, a random laugh, or a breeze that makes you pause.',
      },
      {
        tag: 'keepsake 03',
        title: 'vintage details',
        body: 'old-school charm, soft colors, and things that feel a bit timeless.',
      },
      {
        tag: 'keepsake 04',
        title: 'staying soft',
        body: 'keeping a kind heart and not taking every single thing too seriously.',
      },
    ],
  },
  {
    id: 'minibuilds',
    icon: 'work_outline',
    label: 'Mini Builds',
    bgClass: 'bg-secondary',
    textClass: 'text-on-secondary',
    title: 'Mini Builds',
    desc: 'light interactive concepts and playful web ideas.',
    cards: [
      {
        tag: 'mini build',
        title: 'tiny garden game',
        body: 'a small, slow game where you water little plants and watch flowers pop up.',
      },
      {
        tag: 'concept',
        title: 'postcard maker',
        body: 'pick a cozy paper look, slap a sticker or stamp on it, and write a short note.',
      },
      {
        tag: 'mini build',
        title: 'coffee & rain corner',
        body: 'a simple little screen with warm tones, soft motion, and calm background loops.',
      },
      {
        tag: 'concept',
        title: 'pixel bunny patch',
        body: 'a tiny pixel-style corner inspired by cute sprites and easy days.',
        thumb: resolveLocalPhoto(
          LOCAL_PHOTO_FILENAMES.bunnyPixel,
          FALLBACK_IMAGES.scrapbookMoment1,
        ),
        thumbAlt: 'Pixel bunny holding a pink flower on grid paper',
      },
    ],
  },
  {
    id: 'someday',
    icon: 'flight_takeoff',
    label: 'Someday, Somewhere',
    bgClass: 'bg-surface-container',
    textClass: 'text-on-surface',
    title: 'Someday, Somewhere',
    desc: 'places to see and gentle things to build.',
    cards: [
      {
        tag: 'place',
        title: 'grindelwald, switzerland',
        body: 'top of the list. mountains, green slopes, fresh air—looks unreal.',
      },
      {
        tag: 'making',
        title: 'games & fun sites',
        body: 'actually building cool, playful things on the web.',
      },
      {
        tag: 'kindness',
        title: 'helping out',
        body: 'keeping animals safer, giving someone a second chance, leaving things better than i found them.',
      },
    ],
  },
];

export interface PolaroidMoment {
  id: string;
  title: string;
  filename: string;
  img: string;
  alt: string;
  tapeClass: string;
  desc: string;
}

export const SCRAPBOOK_POLAROIDS: PolaroidMoment[] = [
  {
    id: 'moment-1',
    title: 'warm sunbeams',
    filename: 'moment-1.webp',
    img: PORTFOLIO_IMAGES.scrapbookMoment1,
    alt: 'Warm afternoon light scrapbook memory',
    tapeClass: 'bg-tertiary',
    desc: 'afternoon light coming through a window when everything feels quiet and unhurried.',
  },
  {
    id: 'moment-2',
    title: 'little happy things',
    filename: 'moment-2.webp',
    img: PORTFOLIO_IMAGES.scrapbookMoment2,
    alt: 'Soft pastel sky scrapbook memory',
    tapeClass: 'bg-primary',
    desc: 'a good cup of coffee, a random laugh, or a breeze that makes you pause.',
  },
  {
    id: 'moment-3',
    title: 'vintage details',
    filename: 'moment-3.webp',
    img: PORTFOLIO_IMAGES.scrapbookMoment3,
    alt: 'Keepsakes flatlay scrapbook memory',
    tapeClass: 'bg-sky-accent',
    desc: 'old-school charm, soft colors, and things that feel a bit timeless.',
  },
];

export interface ScrapbookSpreadPage {
  badge: string;
  badgeClass: string;
  img: string;
  alt: string;
  caption: string;
  note: string;
}

export const SCRAPBOOK_PAGES: ScrapbookSpreadPage[] = [
  {
    badge: 'page 01 • sunbeams',
    badgeClass: 'bg-tertiary text-on-tertiary',
    img: PORTFOLIO_IMAGES.scrapbookMoment1,
    alt: 'Scrapbook page 1 — warm sunbeams',
    caption: 'afternoon light & quiet pages.',
    note: 'afternoon light coming through a window when everything feels quiet and unhurried.',
  },
  {
    badge: 'page 02 • happy things',
    badgeClass: 'bg-sky-accent text-on-sky-accent',
    img: PORTFOLIO_IMAGES.scrapbookMoment2,
    alt: 'Scrapbook page 2 — little happy things',
    caption: 'soft skies & slow pauses.',
    note: 'a good cup of coffee, a random laugh, or a breeze that makes you pause.',
  },
  {
    badge: 'page 03 • vintage',
    badgeClass: 'bg-primary text-on-primary',
    img: PORTFOLIO_IMAGES.scrapbookMoment3,
    alt: 'Scrapbook page 3 — vintage details',
    caption: 'timeless little treasures.',
    note: 'old-school charm, soft colors, and things that feel a bit timeless.',
  },
  {
    badge: 'page 04 • tayyaba',
    badgeClass: 'bg-secondary text-on-secondary',
    img: PORTFOLIO_IMAGES.scrapbookPortrait,
    alt: 'Scrapbook page 4 — portrait of Tayyaba',
    caption: 'hello from my little corner!',
    note: 'keeping a kind heart and not taking every single thing too seriously.',
  },
  {
    badge: 'page 05 • pixel bunny',
    badgeClass: 'bg-tertiary text-on-tertiary',
    img: PORTFOLIO_IMAGES.bunnyPixel,
    alt: 'Pixel bunny holding a pink flower on grid paper',
    caption: 'pixel bunny patch.',
    note: 'a tiny pixel-style corner inspired by cute sprites and easy days.',
  },
  {
    badge: 'page 06 • blossoms',
    badgeClass: 'bg-primary text-on-primary',
    img: PORTFOLIO_IMAGES.pastelBlossom,
    alt: 'Pastel blossom illustration with star and clover hairclips',
    caption: 'pastel blooms & star clips.',
    note: 'soft petals, tiny clover charms, and gentle pastel warmth.',
  },
];

export const SUPPLEMENTAL_KEEPSAKES = [
  {
    id: 'bunny-pixel',
    title: 'pixel bunny patch',
    label: 'Bunny pixel art.jpg',
    img: PORTFOLIO_IMAGES.bunnyPixel,
    alt: 'Pixel bunny holding a pink flower on grid paper',
    note: 'inspired by cute sprites and easy days.',
    tapeClass: 'bg-tertiary',
  },
  {
    id: 'pastel-blossom',
    title: 'pastel blossoms',
    label: '1123085225878552405.jpg',
    img: PORTFOLIO_IMAGES.pastelBlossom,
    alt: 'Pastel floral illustration with star hairclips',
    note: 'soft petals, clover charms & warm sunlight.',
    tapeClass: 'bg-primary',
  },
] as const;

export interface AdoreItem {
  icon: string;
  bgClass: string;
  textClass: string;
  title: string;
  desc: string;
}

export const ADORE_ITEMS: AdoreItem[] = [
  {
    icon: 'eco',
    bgClass: 'bg-primary',
    textClass: 'text-on-primary',
    title: 'nature',
    desc: 'easily what i adore the most.',
  },
  {
    icon: 'wb_sunny',
    bgClass: 'bg-tertiary',
    textClass: 'text-on-tertiary',
    title: 'sunlight & sunrays',
    desc: 'soft, warm sunrays are my go-to vibe every single time.',
  },
  {
    icon: 'local_cafe',
    bgClass: 'bg-secondary',
    textClass: 'text-on-secondary',
    title: 'coffee & smiles',
    desc: 'simple things that keep the day light.',
  },
];

export const CONTACT_INFO = {
  email: 'amoditayyaba67@gmail.com',
} as const;
