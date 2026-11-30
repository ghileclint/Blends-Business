import { WHATSAPP_NUMBER } from '../data/siteData';

export const naira = (n) => '₦' + n.toLocaleString('en-NG');

export const openWhatsApp = (message) => {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
};
