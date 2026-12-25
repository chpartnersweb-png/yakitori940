import liver from '../assets/generated/liver-butter.png';
import harami from '../assets/generated/garlic-harami.png';
import tomato from '../assets/generated/tomato-wrap.png';
import sasami from '../assets/generated/plum-sasami.png';
import karaage from '../assets/line_oa_chat_261224_151117.jpg';

const addressRegion = '埼玉県';
const addressLocality = '川口市';
const streetAddress = '坂下町2-3-4';
const opens = '17:00';
const closes = '23:00';

export const shop = {
  name: 'やきとり 940',
  reading: 'KUSHIMARU',
  phone: '048-282-8653',
  postalCode: '〒334-0003',
  address: `${addressRegion}${addressLocality}${streetAddress}`,
  addressRegion,
  addressLocality,
  streetAddress,
  access: '鳩ヶ谷駅一番出口から徒歩10分',
  days: '火曜日～土曜日・祝日',
  hours: `${opens}～${closes}`,
  opens,
  closes,
  closed: '日曜日、月曜日',
  instagram: 'https://www.instagram.com/940_hatogaya',
};

export const phoneLink = `tel:${shop.phone.replaceAll('-', '')}`;

const directions = new URLSearchParams({
  api: '1',
  destination: `${shop.name} ${shop.address}`,
});
export const mapLink = `https://www.google.com/maps/dir/?${directions}`;

export const siteLinks = [
  { href: '#about', label: 'お店について', detail: '備長炭で焼く串と、店の雰囲気' },
  { href: '#menu', label: 'お品書き', detail: '串物四品と、自慢の唐揚げ' },
  { href: '#access', label: '店舗情報', detail: '営業時間・鳩ヶ谷駅からのアクセス' },
];

export const menu = [
  { name: 'レバーバター', price: 198, image: liver, description: 'レバーの濃い味わいに、バターのまろやかなコクを重ねた一本。' },
  { name: 'ハラミニンニクだれ', price: 198, image: harami, description: 'ハラミの旨みを、香りの立つニンニクだれで楽しむ串です。' },
  { name: '肉巻きトマト', price: 220, image: tomato, description: '肉の旨みとトマトの酸味。ひと口でふたつの味わいが広がります。' },
  { name: 'ささみ　梅', price: 275, image: sasami, description: 'ささみの淡い味わいに、梅の酸味を合わせたさっぱりした一本。' },
  { name: '自慢の唐揚げ', price: 440, image: karaage, featured: true, description: 'こんがり揚げた唐揚げ。串物と一緒に楽しめる、やきとり940自慢の一皿です。' },
];
