// Affiliate Links Database
// Replace these with YOUR actual affiliate links from each platform

export const affiliateLinks = {
  // Invoice & Accounting Tools
  freshbooks: {
    name: 'FreshBooks',
    url: 'https://www.freshbooks.com/?ref=YOUR_AFFILIATE_ID',
    description: 'Cloud-based accounting software for small businesses',
    commission: '$50-100 per signup',
    category: 'accounting',
    rating: 4.5
  },
  quickbooks: {
    name: 'QuickBooks',
    url: 'https://quickbooks.intuit.com/?ref=YOUR_AFFILIATE_ID',
    description: 'Popular accounting software for businesses',
    commission: '$50 per signup',
    category: 'accounting',
    rating: 4.7
  },
  wave: {
    name: 'Wave',
    url: 'https://www.waveapps.com/?ref=YOUR_AFFILIATE_ID',
    description: 'Free accounting software for small businesses',
    commission: '$10-20 per signup',
    category: 'accounting',
    rating: 4.3
  },
  invoice2go: {
    name: 'Invoice2go',
    url: 'https://www.invoice2go.com/?ref=YOUR_AFFILIATE_ID',
    description: 'Mobile-first invoicing app',
    commission: '$15-30 per signup',
    category: 'invoicing',
    rating: 4.4
  },
  zohoInvoice: {
    name: 'Zoho Invoice',
    url: 'https://www.zoho.com/invoice/?ref=YOUR_AFFILIATE_ID',
    description: 'Free invoicing software with premium features',
    commission: '$20-40 per signup',
    category: 'invoicing',
    rating: 4.6
  },
  
  // Payment Processors
  stripe: {
    name: 'Stripe',
    url: 'https://stripe.com/?ref=YOUR_AFFILIATE_ID',
    description: 'Online payment processing',
    commission: '$5 per signup',
    category: 'payments',
    rating: 4.8
  },
  paypal: {
    name: 'PayPal',
    url: 'https://www.paypal.com/business?ref=YOUR_AFFILIATE_ID',
    description: 'Payment processing and invoicing',
    commission: '$5-10 per signup',
    category: 'payments',
    rating: 4.5
  },
  
  // Project Management
  asana: {
    name: 'Asana',
    url: 'https://asana.com/?ref=YOUR_AFFILIATE_ID',
    description: 'Project management tool',
    commission: '$20-50 per signup',
    category: 'productivity',
    rating: 4.5
  },
  trello: {
    name: 'Trello',
    url: 'https://trello.com/?ref=YOUR_AFFILIATE_ID',
    description: 'Visual project management',
    commission: '$15-30 per signup',
    category: 'productivity',
    rating: 4.4
  }
};

// Get affiliate link by key
export function getAffiliateLink(key) {
  return affiliateLinks[key]?.url || '#';
}

// Get all links by category
export function getLinksByCategory(category) {
  return Object.values(affiliateLinks).filter(link => link.category === category);
}

// Get top rated links
export function getTopRatedLinks(limit = 5) {
  return Object.values(affiliateLinks)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}
