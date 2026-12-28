// Packages follow balilens.com (28 Dec 2026), each Rp 150.000 cheaper; graduation and sport prices are set by the owner. " · " in detail separates items.
export const PRICELIST = [
  {
    title: 'Wisuda', titleEn: 'Graduation',
    packages: [
      { name: 'Wisuda (1 jam)', nameEn: 'Graduation (1 hour)', price: 800000, detail: 'Sesi 1 jam · 20 foto edit · Tambah jam: + Rp 400.000 per jam', detailEn: '1-hour session · 20 edited photos · Extra hours: + Rp 400,000 per hour' }
    ]
  },
  {
    title: 'Personal', titleEn: 'Personal',
    packages: [
      { name: 'Moment (2 jam)', nameEn: 'Moment (2 hours)', price: 1350000, detail: '20 foto edit', detailEn: '20 edited photos' },
      { name: 'Half Day (4 jam)', nameEn: 'Half Day (4 hours)', price: 2350000, detail: '35 foto edit', detailEn: '35 edited photos' },
      { name: 'Full Day (8 jam)', nameEn: 'Full Day (8 hours)', price: 4350000, detail: '1 fotografer · 100+ foto color-corrected, termasuk 40 foto retouch pilihanmu', detailEn: '1 photographer · 100+ colour-corrected photos, including 40 retouched photos of your choice' }
    ]
  },
  {
    title: 'Personal Foto + Video', titleEn: 'Personal Photo + Video',
    packages: [
      { name: 'Moment (2 jam)', nameEn: 'Moment (2 hours)', price: 2850000, detail: '1 fotografer + 1 videografer · 20 foto edit + 1 video edit (min. 1 menit)', detailEn: '1 photographer + 1 videographer · 20 edited photos + 1 edited video (min. 1 min)' },
      { name: 'Half Day (4 jam)', nameEn: 'Half Day (4 hours)', price: 4850000, detail: '1 fotografer + 1 videografer · 35 foto edit + 1 video edit (min. 2 menit)', detailEn: '1 photographer + 1 videographer · 35 edited photos + 1 edited video (min. 2 min)' },
      { name: 'Full Day (8 jam)', nameEn: 'Full Day (8 hours)', price: 7350000, detail: '1 fotografer + 1 videografer · 100+ foto color-corrected, termasuk 40 foto retouch pilihanmu + video 2–3 menit', detailEn: '1 photographer + 1 videographer · 100+ colour-corrected photos, including 40 retouched photos of your choice + 2–3 min video' }
    ]
  },
  {
    title: 'Pre-wedding', titleEn: 'Pre-wedding',
    packages: [
      { name: 'Pre-wedding Foto', nameEn: 'Pre-wedding Photo', price: 2350000, detail: 'Sesi 2 jam · 40 foto edit · cetak 10R + bingkai', detailEn: '2-hour session · 40 edited photos · 10R print + frame' },
      { name: 'Pre-wedding Foto + Video', nameEn: 'Pre-wedding Photo + Video', price: 3850000, detail: 'Sesi 2 jam · 40 foto edit + highlight 1 menit · cetak 10R + bingkai', detailEn: '2-hour session · 40 edited photos + 1 min highlight · 10R print + frame' }
    ]
  },
  {
    title: 'Wedding', titleEn: 'Wedding',
    packages: [
      { name: 'Wedding Full Day', nameEn: 'Wedding Full Day', price: 8850000, detail: '8 jam · 2 kru · 100+ foto color-corrected, termasuk 40 foto retouch pilihanmu + video highlight 2–3 menit · 1 lokasi', detailEn: '8 hours · 2 crew · 100+ colour-corrected photos, including 40 retouched photos of your choice + 2–3 min highlight video · 1 location' }
    ]
  },
  {
    title: 'Corporate', titleEn: 'Corporate',
    packages: [
      { name: 'Corporate Half Day', nameEn: 'Corporate Half Day', price: 7850000, detail: '', detailEn: '' },
      { name: 'Corporate Full Day + Video', nameEn: 'Corporate Full Day + Video', price: 14850000, detail: '', detailEn: '' }
    ]
  },
  {
    title: 'Videografi', titleEn: 'Videography',
    packages: [
      { name: 'Moment (2 jam)', nameEn: 'Moment (2 hours)', price: 1350000, detail: '1 videografer · 1 video highlight (min. 1 menit) · color grading, format web & sosial media', detailEn: '1 videographer · 1 highlight video (min. 1 min) · color grading, web & social formats' },
      { name: 'Half Day (4 jam)', nameEn: 'Half Day (4 hours)', price: 2350000, detail: '1 videografer · 1 video highlight (min. 2 menit) · color grading, format web & sosial media', detailEn: '1 videographer · 1 highlight video (min. 2 min) · color grading, web & social formats' },
      { name: 'Full Day (8 jam)', nameEn: 'Full Day (8 hours)', price: 4350000, detail: '1 videografer · 1 video highlight (2–3 menit)', detailEn: '1 videographer · 1 highlight video (2–3 min)' },
      { name: 'Full Day Foto + Video (8 jam)', nameEn: 'Full Day Photo + Video (8 hours)', price: 7350000, detail: '1 fotografer + 1 videografer · 100+ foto edit + video 2–3 menit', detailEn: '1 photographer + 1 videographer · 100+ edited photos + 2–3 min video' }
    ]
  },
  { title: 'Food & Beverage', titleEn: 'Food & Beverage', packages: [{ name: '10 Menu', nameEn: '10 Dishes', price: 2350000, detail: 'Sesi 2 jam', detailEn: '2-hour session' }] },
  { title: 'Produk', titleEn: 'Product', packages: [{ name: '10 SKU', nameEn: '10 SKU', price: 2350000, detail: 'Sesi 2 jam', detailEn: '2-hour session' }] },
  {
    title: 'Hotel & Villa', titleEn: 'Hotel & Villa',
    packages: [
      { name: 'Compact', nameEn: 'Compact', price: 2850000, detail: 'Studio – 2 kamar · 3–4 jam · 25 foto edit · interior & eksterior, area kolam, detail utama', detailEn: 'Studio – 2 bedrooms · 3–4 hours · 25 edited photos · interior & exterior, pool area, key details' },
      { name: 'Standard', nameEn: 'Standard', price: 4350000, detail: '3–4 kamar · 5–6 jam · 40 foto edit · semua ruangan, eksterior, kolam & taman, golden hour', detailEn: '3–4 bedrooms · 5–6 hours · 40 edited photos · all rooms, exterior, pool & garden, golden hour' },
      { name: 'Grand', nameEn: 'Grand', price: 6350000, detail: '5+ kamar / komersial · seharian · 55+ foto edit · semua area, beberapa sesi, golden hour', detailEn: '5+ bedrooms / commercial · full day · 55+ edited photos · all areas, several sessions, golden hour' }
    ]
  },
  {
    title: 'Sport', titleEn: 'Sport',
    packages: [
      { name: 'Basket', nameEn: 'Basketball', price: 650000, detail: 'Harga per match', detailEn: 'Price per match' },
      { name: 'Sepak bola', nameEn: 'Football', price: 1800000, detail: '1 pertandingan full time', detailEn: '1 full-time match' },
      { name: 'Padel, badminton, tenis, mini soccer', nameEn: 'Padel, badminton, tennis, mini soccer', price: 650000, detail: 'Harga per match (maks. 1 jam)', detailEn: 'Price per match (max. 1 hour)' }
    ]
  }
];

export const rupiah = (n: number, lang = 'id') => `Rp ${n.toLocaleString(lang === 'en' ? 'en-US' : 'id-ID')}`;
