import { sanityRead, sanityFresh, urlFor } from './sanity';
import type { Lang } from './i18n';

export const DEFAULT_SETTINGS = {
  name: 'Bagastya',
  tagline: 'Capturing moments, crafting stories.',
  tags: ['Freelance Photographer & Videographer', 'Available for booking'],
  tools: ['Lightroom', 'Premiere Pro', 'DaVinci Resolve', 'Illustrator'],
  avatar: null as string | null,
  aboutPhoto: '/bagastya.jpg',
  role: 'Founder · Photographer & Videographer',
  // Paragraphs separated by a blank line.
  about: `Bagastya memulai perjalanan sebagai fotografer dan videografer dari momen-momen kecil di sekitar — lalu berkembang ke wedding, event, produk, hingga food & beverage.

Dari situ lahir “LightJourney” — nama yang terinspirasi dari ide bahwa setiap karya adalah perjalanan cahaya: menangkap momen dan mengubahnya jadi cerita.

Lewat LightJourney, tujuannya sederhana: membuat karya yang bermakna dan membantu mewujudkan visi kamu.`,
  aboutEn: `Bagastya started out photographing and filming the small moments nearby, then moved on to weddings, events, products, and food & beverage.

That is where “LightJourney” came from: a name inspired by the idea that every work is a journey of light, catching a moment and turning it into a story.

The goal of LightJourney is simple: to make meaningful work and help bring your vision to life.`,
  whatsapp: '62895412230426',
  whatsappMessage: 'Halo Bagastya, saya tertarik untuk booking sesi foto/video.',
  instagram: 'https://www.instagram.com/journey.creativ4/',
  linkedin: 'https://www.linkedin.com/in/kadek-bagastya-adi-72701b2b5/',
  email: ''
};

export async function getSettings() {
  try {
    const doc = await sanityRead.fetch(`*[_type == "settings" && _id == "siteSettings"][0]`);
    if (!doc) return DEFAULT_SETTINGS;
    return {
      ...DEFAULT_SETTINGS,
      ...doc,
      avatar: doc.avatar ? urlFor(doc.avatar).width(200).height(200).fit('crop').url() : null,
      aboutPhoto: doc.avatar ? urlFor(doc.avatar).width(1080).height(1350).fit('crop').auto('format').url() : DEFAULT_SETTINGS.aboutPhoto,
      role: doc.role || DEFAULT_SETTINGS.role,
      about: doc.about || DEFAULT_SETTINGS.about,
      tags: doc.tags?.length ? doc.tags : DEFAULT_SETTINGS.tags,
      tools: doc.tools?.length ? doc.tools : DEFAULT_SETTINGS.tools
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

const GROUPS_QUERY = `*[_type == "projectGroup"] | order(order asc, date asc){ _id, title, cover }`;

const PROJECTS_QUERY = `*[_type == "project"] | order(_createdAt desc) {
  _id, title, category, description, client,
  "groupId": projectTitle._ref,
  "groupTitle": projectTitle->title,
  "images": images[]{
    ...,
    "width": asset->metadata.dimensions.width,
    "height": asset->metadata.dimensions.height
  },
  videoUrl,
  "videoFileUrl": videoFile.asset->url
}`;

export async function getCategories(fresh = false) {
  const client = fresh ? sanityFresh : sanityRead;
  try {
    const groups = await client.fetch(GROUPS_QUERY);
    return (groups || []).map((g: any) => ({
      ...g,
      coverUrl: g.cover?.asset ? urlFor(g.cover).width(1200).auto('format').url() : null
    }));
  } catch {
    return [];
  }
}

export async function getProjects(fresh = false) {
  const client = fresh ? sanityFresh : sanityRead;
  try {
    const docs = await client.fetch(PROJECTS_QUERY);
    return (docs || []).map((p: any) => ({
      ...p,
      thumbUrl: p.images?.[0] ? urlFor(p.images[0]).width(600).auto('format').url() : null,
      imageUrls: (p.images || []).map((img: any) => ({
        key: img._key,
        url: urlFor(img).width(1200).auto('format').url(),
        downloadUrl: urlFor(img).url(),
        width: img.width || 1200,
        height: img.height || 900
      })),
      heroImageUrls: (p.images || []).map((img: any) =>
        urlFor(img).width(720).auto('format').url()
      )
    }));
  } catch {
    return [];
  }
}

export function whatsappLink(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function formatDateId(iso: string, lang: Lang = 'id') {
  return new Date(`${iso}T00:00:00`).toLocaleDateString(lang === 'en' ? 'en-GB' : 'id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export const SESSION_TYPES: Record<string, string> = {
  wedding: 'Wedding',
  wisuda: 'Wisuda',
  sport: 'Sport',
  fnb: 'Food & Beverage',
  property: 'Hotel & Property',
  video: 'Videography',
  other: 'Lainnya'
};
export const SESSION_TYPES_EN: Record<string, string> = { ...SESSION_TYPES, wisuda: 'Graduation', other: 'Other' };

// "0812-345" -> "62812345" so wa.me links work with local-format numbers.
export function normalizeWa(raw: string | null | undefined) {
  const digits = (raw || '').replace(/[^0-9]/g, '');
  return digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
}

export function isIsoDate(s: string | null | undefined): s is string {
  return !!s && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
}
