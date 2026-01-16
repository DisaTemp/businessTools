import { getAffiliateLink } from '@/data/affiliateLinks';

export default function AffiliateButton({ linkKey, text = 'Get Started', className = '' }) {
  const link = getAffiliateLink(linkKey);
  
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors ${className}`}
      onClick={() => {
        // Track click (you can add analytics here)
        if (typeof window !== 'undefined' && window.gtag) {
          window.gtag('event', 'click', {
            event_category: 'affiliate',
            event_label: linkKey
          });
        }
      }}
    >
      {text} →
    </a>
  );
}
