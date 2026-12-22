export const SITE = {
  brand: 'Gadgor Lighting & Decor',
  whatsapp: '923037406710',
  displayWhatsapp: '03037406710',
  phone: '+923420454364',
  displayPhone: '03420454364',
  email: 'gadgorlightingdecor@gmail.com',
  address: 'Chak Number 126, Salarwala Station, Faisalabad, Pakistan (near Khalid Kirana Store)',
  mapQuery: 'Chak Number 126, Salarwala Station, Faisalabad, Pakistan',
  serviceRadius: 'Approximately 40 km around Salarwala, Faisalabad',
  instagram: 'https://www.instagram.com/',
  facebook: 'https://www.facebook.com/',
  tiktok: 'https://www.tiktok.com/'
};
export const waLink = (message='Hello Gadgor Lighting & Decor, I would like to request a quote.') => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
