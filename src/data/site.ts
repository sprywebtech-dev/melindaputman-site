/** Site-wide facts: name, menu and streaming links. */
import type { AstroComponentFactory } from 'astro/runtime/server/index.js';
import HearNow from '../assets/icons/hearnow.svg';
import Spotify from '../assets/icons/spotify.svg';
import YouTube from '../assets/icons/youtube.svg';
import AppleMusic from '../assets/icons/apple-music.svg';
import Deezer from '../assets/icons/deezer.svg';
import AmazonMusic from '../assets/icons/amazon-music.svg';
import IHeart from '../assets/icons/iheart.svg';
import Pandora from '../assets/icons/pandora.svg';

export const SITE = {
  name: 'Melinda Putman Music',
  artist: 'Melinda Putman',
  tagline: 'Neoclassical, New age, Instrumental piano.',
  url: 'https://melindaputman.music',
};

/** Cloudflare Turnstile site key (public). The secret is the Worker's TURNSTILE_SECRET. */
export const TURNSTILE_SITEKEY = '0x4AAAAAAHHiqNTf4JgGNti0';

/** Files over 25 MiB live in the R2 bucket "melindaputman-media", public at this address. */
export const MEDIA_URL = 'https://media.melindaputman.music';

export const MENU = [
  { label: 'Overview', href: '/' },
  { label: 'Songs', href: '/songs/' },
  { label: 'Albums', href: '/albums/' },
  { label: 'Videos', href: '/videos/' },
  { label: 'Shop', href: '/shop/' },
  { label: 'Contact', href: '/contact-me/' },
];

export const STREAMING: { label: string; href: string; icon: AstroComponentFactory }[] = [
  { label: 'HearNow', href: 'https://melindaputman.hearnow.com/sunset-moon', icon: HearNow as never },
  { label: 'Spotify', href: 'https://open.spotify.com/artist/6TMm3rRxNySuq8SzljvMyu?si=jDQhIk3QRkiIs8vSxBpbeQ&pi=W8uGcqk6RNa_Q', icon: Spotify as never },
  { label: 'YouTube', href: 'https://youtube.com/channel/UCIjm7vKq5x8UvfZ6ELuOubQ?feature=shared', icon: YouTube as never },
  { label: 'Apple Music', href: 'https://music.apple.com/us/artist/melinda-putman/1442647234', icon: AppleMusic as never },
  { label: 'Deezer', href: 'https://www.deezer.com/us/artist/55589982?deferredFl=1&utm_campaign=artist&utm_source=google&utm_medium=organic', icon: Deezer as never },
  { label: 'Amazon Music', href: 'https://music.amazon.com/artists/B07L6TJ86V/melinda-putman', icon: AmazonMusic as never },
  { label: 'iHeart', href: 'https://www.iheart.com/artist/melinda-putman-33888620/', icon: IHeart as never },
  { label: 'Pandora', href: 'https://www.pandora.com/artist/melinda-putman/ARZhvrJf53X6Kw6', icon: Pandora as never },
];
