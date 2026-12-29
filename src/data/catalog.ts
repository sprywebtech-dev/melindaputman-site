/**
 * Everything listed on the site: songs, albums (with where to buy them) and videos, in display order.
 * To add one, copy a line and change it. New cover images go in src/assets/images/.
 */
import type { ImageMetadata } from 'astro';
import sunsetMoon from '../assets/images/cover-sunset-moon.webp';
import opusNo2 from '../assets/images/cover-opus-no-2-continuum.webp';
import exodus from '../assets/images/cover-exodus-to-peace.webp';
import exodusPoster from '../assets/images/video-for-exodus-to-peace.webp';
import bcPoster from '../assets/images/video-melinda-putman-bc.webp';
import { MEDIA_URL } from './site';

type Cover = { src: ImageMetadata; alt: string };
const COVERS = {
  sunsetMoon: { src: sunsetMoon, alt: 'Sunset Moon Album Cover' },
  opusNo2: { src: opusNo2, alt: 'Opus No. 2 Continuum' },
  exodus: { src: exodus, alt: 'Exodus To Peace Album cover' },
} satisfies Record<string, Cover>;

export type Song = { title: string; artist: string; href: string; cover: Cover };
export const SONGS: Song[] = [
  { title: 'Sunset Moon', artist: 'Melinda Putman', href: 'https://open.spotify.com/track/1B9f45tAmPBQ92JZkhX7XG?si=6ccd5a8b624543b5', cover: COVERS.sunsetMoon },
  { title: 'Piano Peace', artist: 'Melinda Putman', href: 'https://open.spotify.com/track/7mFji0mj11uJxWqJQkb9ma?si=5e4c29b31ae04166', cover: COVERS.sunsetMoon },
  { title: 'Essential', artist: 'Melinda Putman', href: 'https://open.spotify.com/track/5y4LCgXLgYjhe7KKxJD6Sa?si=S342CikGQ_eHukG4UGh6Bg', cover: COVERS.opusNo2 },
  { title: 'Exodus to Peace', artist: 'Melinda Putman', href: 'https://open.spotify.com/track/3SHDx7ZtZt7ynvbjlzqNUy?si=LdUou03LTmy7QcYht_GVhQ', cover: COVERS.exodus },
];

/** One place to buy an album. `format` is the small text under the store name. */
export type Offer = { store: string; format: string; price: string; href: string };
/** `href` = where to listen. `buy` = the options in the Buy menu, in order. */
export type Album = { title: string; artist: string; role?: string; year?: number; href: string; cover: Cover; buy: Offer[] };
export const ALBUMS: Album[] = [
  {
    title: 'Sunset Moon', artist: 'Melinda Putman', role: 'Pianist/Composer', year: 2019, cover: COVERS.sunsetMoon,
    href: 'https://melindaputman.hearnow.com/sunset-moon',
    buy: [
      { store: 'Amazon', format: 'CD, stream or download', price: '6.93', href: 'https://www.amazon.com/Sunset-Moon-Melinda-Putman/dp/B07L6XN3RF' },
      { store: 'Spinney Media', format: 'CD', price: '12.00', href: 'https://store.spinneymedia.com/products/melinda-putman-sunset-moon-cd?pr_prod_strat=e5_desc&pr_rec_id=48fb1aab7&pr_rec_pid=9982445486373&pr_ref_pid=10039180230949&pr_seq=uniform' },
      { store: 'eBay', format: 'CD', price: '12.00', href: 'https://www.ebay.com/itm/336148255977' },
      { store: 'Walmart', format: 'CD', price: '19.00', href: 'https://www.walmart.com/ip/Sunset-Moon-CD/616316600?classType=REGULAR&from=/search' },
    ],
  },
  {
    title: 'Exodus To Peace', artist: 'Melinda Putman', role: 'Pianist/Composer', cover: COVERS.exodus,
    href: 'https://melindaputman.hearnow.com/exodus-to-peace',
    buy: [
      // This link opens Spinney Media's page with all three CDs.
      { store: 'Spinney Media', format: 'CD (page lists all three CDs)', price: '12.00', href: 'https://store.spinneymedia.com/collections/melinda-putman?_pos=1&_psq=melinda+putman&_ss=e&_v=1.0' },
      { store: 'Walmart', format: 'CD', price: '17.00', href: 'https://www.walmart.com/ip/Melinda-Putman-Exodus-To-Peace-CD/17709256586?classType=REGULAR&from=/search' },
    ],
  },
  {
    title: 'Opus No. 2 Continuum', artist: 'Melinda Putman', role: 'Pianist/Composer', year: 2022, cover: COVERS.opusNo2,
    href: 'https://melindaputman.hearnow.com/opus-no-2-continuum',
    buy: [
      { store: 'Amazon', format: 'Stream', price: '4.95', href: 'https://www.amazon.com/gp/aw/d/B09X95W97M/ref=tmm_fbs_msc_title_0?ie=UTF8&qid=1744350134&sr=1-3' },
      { store: 'Spinney Media', format: 'CD', price: '10.00', href: 'https://store.spinneymedia.com/products/melinda-putman-opus-no-2-continuum-cd?pr_prod_strat=e5_desc&pr_rec_id=cea67f2c2&pr_rec_pid=10039180230949&pr_ref_pid=9982445486373&pr_seq=uniform' },
      { store: 'Walmart', format: 'CD', price: '17.00', href: 'https://www.walmart.com/ip/Melinda-Putman-Opus-no-2-Continuum-CD/17686652597?classType=REGULAR' },
    ],
  },
];

/** `file` = an MP4 (R2 bucket); `youtube` = a YouTube video ID. Each opens in a popup. */
export type Video = { id: string; title: string; poster: ImageMetadata; file?: string; youtube?: string };
export const VIDEOS: Video[] = [
  { id: 'for-exodus-to-peace', title: 'For Exodus To Peace', poster: exodusPoster, file: import.meta.env.PUBLIC_MEDIA_EXODUS || `${MEDIA_URL}/for-exodus-to-peace.mp4` },
  { id: 'melinda-putman-bc', title: 'Melinda Putman BC', poster: bcPoster, youtube: 'HJOL35SldFE' },
];
