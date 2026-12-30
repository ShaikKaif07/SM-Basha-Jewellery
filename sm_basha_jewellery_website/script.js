const SHOP_WHATSAPP = '919440106935';
const form = document.getElementById('orderForm');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const mobile = String(data.get('mobile') || '').trim();
  const category = String(data.get('category') || '').trim();
  const details = String(data.get('details') || '').trim();
  const message = [
    'SM Basha Jewellery — Order Enquiry',
    `Name: ${name}`,
    `Mobile: ${mobile}`,
    `Category: ${category}`,
    `Item / design details: ${details || 'Not specified'}`,
    'Please contact me about availability and pricing.'
  ].join('\n');
  window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const translations = {
  te: {home:'హోమ్',collections:'కలెక్షన్లు',ourshop:'మా షాప్',owners:'మా యజమానులు',gallery:'గ్యాలరీ',contact:'సంప్రదించండి',enquire:'విచారించండి',explore:'కలెక్షన్లు చూడండి',orderonline:'ఆర్డర్ విచారణ'},
  hi: {home:'होम',collections:'कलेक्शन',ourshop:'हमारी दुकान',owners:'हमारे मालिक',gallery:'गैलरी',contact:'संपर्क',enquire:'पूछताछ करें',explore:'कलेक्शन देखें',orderonline:'ऑर्डर पूछताछ'}
};
document.getElementById('language').addEventListener('change', e => {
  const lang = e.target.value;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = lang === 'en' ? ({home:'Home',collections:'Collections',ourshop:'Our Shop',owners:'Our Owners',gallery:'Gallery',contact:'Contact',enquire:'Enquire Now',explore:'Explore Collections',orderonline:'Order Enquiry'}[key]) : (translations[lang]?.[key] || el.textContent);
  });
});
