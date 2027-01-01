/**
 * Everything listed on the site: songs, albums (with where to listen and buy) and videos, in display order.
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

/** One place to listen. Shown in the Listen menu, in order. */
export type Listen = { service: string; href: string };
export type Song = { title: string; artist: string; href: string; cover: Cover; listen: Listen[] };
export const SONGS: Song[] = [
  {
    title: 'Sunset Moon', artist: 'Melinda Putman', cover: COVERS.sunsetMoon,
    href: 'https://open.spotify.com/track/1B9f45tAmPBQ92JZkhX7XG?si=6ccd5a8b624543b5',
    listen: [
      { service: 'Spotify', href: 'https://open.spotify.com/track/1B9f45tAmPBQ92JZkhX7XG' },
      { service: 'Apple Music', href: 'https://music.apple.com/us/album/sunset-moon/1446411355?i=1446411366' },
      { service: 'YouTube Music', href: 'https://music.youtube.com/watch?v=o7kagbtEn-E' },
      { service: 'Deezer', href: 'https://www.deezer.com/track/602402122' },
      { service: 'Pandora', href: 'https://www.pandora.com/artist/melinda-putman/sunset-moon/sunset-moon/TRr6fj22bkK956V' },
      { service: 'iHeart', href: 'https://www.iheart.com/artist/melinda-putman-33888620/songs/sunset-moon-88849399' },
    ],
  },
  {
    title: 'Piano Peace', artist: 'Melinda Putman', cover: COVERS.sunsetMoon,
    href: 'https://open.spotify.com/track/7mFji0mj11uJxWqJQkb9ma?si=5e4c29b31ae04166',
    listen: [
      { service: 'Spotify', href: 'https://open.spotify.com/track/7mFji0mj11uJxWqJQkb9ma' },
      { service: 'Apple Music', href: 'https://music.apple.com/us/album/piano-peace/1446411355?i=1446411369' },
      { service: 'YouTube Music', href: 'https://music.youtube.com/watch?v=XPO3HB7vMbk' },
      { service: 'Deezer', href: 'https://www.deezer.com/track/602402152' },
      { service: 'Pandora', href: 'https://www.pandora.com/artist/melinda-putman/sunset-moon/piano-peace/TRhxcJznzfw42Jk' },
      { service: 'iHeart', href: 'https://www.iheart.com/artist/melinda-putman-33888620/songs/piano-peace-88849402' },
    ],
  },
  {
    title: 'Essential', artist: 'Melinda Putman', cover: COVERS.opusNo2,
    href: 'https://open.spotify.com/track/5y4LCgXLgYjhe7KKxJD6Sa?si=S342CikGQ_eHukG4UGh6Bg',
    listen: [
      { service: 'Spotify', href: 'https://open.spotify.com/track/5y4LCgXLgYjhe7KKxJD6Sa' },
      { service: 'Apple Music', href: 'https://music.apple.com/us/album/essential/1617934984?i=1617935076' },
      { service: 'YouTube Music', href: 'https://music.youtube.com/watch?v=VlmsAKdcUPQ' },
      { service: 'Pandora', href: 'https://www.pandora.com/artist/melinda-putman/opus-no-2-continuum/essential/TRghmrbKXn7q3zK' },
      { service: 'iHeart', href: 'https://www.iheart.com/artist/melinda-putman-33888620/songs/essential-164524783' },
    ],
  },
  {
    title: 'Exodus to Peace', artist: 'Melinda Putman', cover: COVERS.exodus,
    href: 'https://open.spotify.com/track/3SHDx7ZtZt7ynvbjlzqNUy?si=LdUou03LTmy7QcYht_GVhQ',
    listen: [
      { service: 'Spotify', href: 'https://open.spotify.com/track/3SHDx7ZtZt7ynvbjlzqNUy' },
      { service: 'Apple Music', href: 'https://music.apple.com/us/album/exodus-to-peace/1637345868?i=1637345872' },
      { service: 'YouTube Music', href: 'https://music.youtube.com/watch?v=fhGBfjm2Uk0' },
      { service: 'Deezer', href: 'https://www.deezer.com/track/1836870507' },
      { service: 'Pandora', href: 'https://www.pandora.com/artist/melinda-putman/exodus-to-peace/exodus-to-peace/TRfXZvXJ23zzmJZ' },
      { service: 'iHeart', href: 'https://www.iheart.com/artist/melinda-putman-33888620/songs/exodus-to-peace-176557726' },
    ],
  },
];

/** One place to buy an album. `format` is the small text under the store name. */
export type Offer = { store: string; format: string; price: string; href: string };
/** `href` = where the cover and title link. `listen` and `buy` = the options in the Listen and Buy menus, in order. */
export type Album = { title: string; artist: string; role?: string; year?: number; href: string; cover: Cover; listen: Listen[]; buy: Offer[] };
export const ALBUMS: Album[] = [
  {
    title: 'Sunset Moon', artist: 'Melinda Putman', role: 'Pianist/Composer', year: 2018, cover: COVERS.sunsetMoon,
    href: 'https://melindaputman.hearnow.com/sunset-moon',
    listen: [
      { service: 'Spotify', href: 'https://open.spotify.com/album/4Ts8m5yIy2EfOlUotnCFTG' },
      { service: 'Apple Music', href: 'https://music.apple.com/us/album/sunset-moon/1446411355' },
      { service: 'Amazon Music', href: 'https://music.amazon.com/albums/B07L6XN3RF' },
      { service: 'YouTube Music', href: 'https://music.youtube.com/playlist?list=OLAK5uy_lXht6d_Qy53oln7BZ7Tiu6VtuQyJIXt3w' },
      { service: 'Deezer', href: 'https://www.deezer.com/album/81448312' },
      { service: 'Pandora', href: 'https://www.pandora.com/artist/melinda-putman/sunset-moon/ALzqVdn37lccPcm' },
      { service: 'iHeart', href: 'https://www.iheart.com/artist/melinda-putman-33888620/albums/sunset-moon-88849396' },
      { service: 'HearNow', href: 'https://melindaputman.hearnow.com/sunset-moon' },
    ],
    buy: [
      { store: 'Amazon', format: 'CD, stream or download', price: '6.93', href: 'https://www.amazon.com/Sunset-Moon-Melinda-Putman/dp/B07L6XN3RF' },
      { store: 'Spinney Media', format: 'CD', price: '12.00', href: 'https://store.spinneymedia.com/products/melinda-putman-sunset-moon-cd?pr_prod_strat=e5_desc&pr_rec_id=48fb1aab7&pr_rec_pid=9982445486373&pr_ref_pid=10039180230949&pr_seq=uniform' },
      { store: 'eBay', format: 'CD', price: '12.00', href: 'https://www.ebay.com/itm/336148255977' },
      { store: 'Walmart', format: 'CD', price: '19.00', href: 'https://www.walmart.com/ip/Sunset-Moon-CD/616316600?classType=REGULAR&from=/search' },
    ],
  },
  {
    title: 'Exodus To Peace', artist: 'Melinda Putman', role: 'Pianist/Composer', year: 2022, cover: COVERS.exodus,
    href: 'https://melindaputman.hearnow.com/exodus-to-peace',
    listen: [
      { service: 'Spotify', href: 'https://open.spotify.com/album/5FOPEZeX9saWpkfLJivO5Y' },
      { service: 'Apple Music', href: 'https://music.apple.com/us/album/exodus-to-peace/1637345868' },
      { service: 'Amazon Music', href: 'https://music.amazon.com/albums/B0B7CNDZQW' },
      { service: 'YouTube Music', href: 'https://music.youtube.com/playlist?list=OLAK5uy_lGTSkiBdL-lQfuce1BL7jSNJ7SmCf2MV8' },
      { service: 'Deezer', href: 'https://www.deezer.com/album/338712457' },
      { service: 'Pandora', href: 'https://www.pandora.com/artist/melinda-putman/exodus-to-peace/ALg3dh9XlgkdX5c' },
      { service: 'iHeart', href: 'https://www.iheart.com/artist/melinda-putman-33888620/albums/exodus-to-peace-176557722' },
      { service: 'HearNow', href: 'https://melindaputman.hearnow.com/exodus-to-peace' },
    ],
    buy: [
      { store: 'Amazon', format: 'CD', price: '10.00', href: 'https://www.amazon.com/dp/B0FP443HRB' },
      { store: 'Spinney Media', format: 'CD', price: '10.00', href: 'https://store.spinneymedia.com/products/melinda-putman-exodus-to-peace-cd' },
      { store: 'Walmart', format: 'CD', price: '17.00', href: 'https://www.walmart.com/ip/Melinda-Putman-Exodus-To-Peace-CD/17709256586?classType=REGULAR&from=/search' },
    ],
  },
  {
    title: 'Opus No. 2 Continuum', artist: 'Melinda Putman', role: 'Pianist/Composer', year: 2022, cover: COVERS.opusNo2,
    href: 'https://melindaputman.hearnow.com/opus-no-2-continuum',
    listen: [
      { service: 'Spotify', href: 'https://open.spotify.com/album/2DwOWNP17hikistWKF797X' },
      { service: 'Apple Music', href: 'https://music.apple.com/us/album/opus-no-2-continuum-ep/1617934984' },
      { service: 'Amazon Music', href: 'https://music.amazon.com/albums/B09X95W97M' },
      { service: 'YouTube Music', href: 'https://music.youtube.com/playlist?list=OLAK5uy_l8XT2VSjItNOEc2p_8by1SlMw8Kti3HwI' },
      { service: 'Pandora', href: 'https://www.pandora.com/artist/melinda-putman/opus-no-2-continuum/ALPX5btJkmV4JJ4' },
      { service: 'iHeart', href: 'https://www.iheart.com/artist/melinda-putman-33888620/albums/opus-no-2-continuum-164524781' },
      { service: 'HearNow', href: 'https://melindaputman.hearnow.com/opus-no-2-continuum' },
    ],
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
