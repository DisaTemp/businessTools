// AI, Technology, DJ & Music Streaming Affiliate Links
// Add your affiliate IDs after signing up for each program

export const aiTechAffiliateLinks = {
  // AI Tools
  synthesia: {
    name: 'Synthesia',
    url: 'https://www.synthesia.io/?ref=YOUR_AFFILIATE_ID',
    description: 'AI-powered video creation - turn text into professional videos',
    commission: '20% recurring (12 months)',
    category: 'ai',
    rating: 4.8,
    signupUrl: 'https://www.synthesia.io/affiliates'
  },
  speechify: {
    name: 'Speechify',
    url: 'https://speechify.com/?ref=YOUR_AFFILIATE_ID',
    description: 'AI text-to-speech platform - convert text to natural voice',
    commission: '50/50 revenue share',
    category: 'ai',
    rating: 4.7,
    signupUrl: 'https://speechify.com/affiliate'
  },
  murfAi: {
    name: 'Murf AI',
    url: 'https://murf.ai/?ref=YOUR_AFFILIATE_ID',
    description: 'AI voice cloning and text-to-speech for professionals',
    commission: '20% recurring',
    category: 'ai',
    rating: 4.6,
    signupUrl: 'https://murf.ai/affiliates'
  },
  adCreativeAi: {
    name: 'AdCreative.ai',
    url: 'https://www.adcreative.ai/?ref=YOUR_AFFILIATE_ID',
    description: 'AI-powered ad creative generator for marketers',
    commission: '30-40% recurring (tiered)',
    category: 'ai',
    rating: 4.5,
    signupUrl: 'https://www.adcreative.ai/affiliate'
  },
  writesonic: {
    name: 'Writesonic',
    url: 'https://writesonic.com/?ref=YOUR_AFFILIATE_ID',
    description: 'AI writing assistant for content creation',
    commission: 'Varies',
    category: 'ai',
    rating: 4.4,
    signupUrl: 'https://writesonic.com/affiliates'
  },
  lalalAi: {
    name: 'LALAL.AI',
    url: 'https://www.lalal.ai/?ref=YOUR_AFFILIATE_ID',
    description: 'AI audio separation - extract vocals and instruments',
    commission: '30%',
    category: 'ai',
    rating: 4.6,
    signupUrl: 'https://www.lalal.ai/affiliate'
  },

  // Technology & Software
  semrush: {
    name: 'SEMRush',
    url: 'https://www.semrush.com/?ref=YOUR_AFFILIATE_ID',
    description: 'All-in-one SEO and marketing toolkit',
    commission: 'Varies',
    category: 'technology',
    rating: 4.7,
    signupUrl: 'https://www.semrush.com/affiliate-program'
  },
  ahrefs: {
    name: 'Ahrefs',
    url: 'https://ahrefs.com/?ref=YOUR_AFFILIATE_ID',
    description: 'Professional SEO tools and backlink checker',
    commission: 'Varies',
    category: 'technology',
    rating: 4.8,
    signupUrl: 'https://ahrefs.com/affiliate'
  },
  canva: {
    name: 'Canva',
    url: 'https://www.canva.com/?ref=YOUR_AFFILIATE_ID',
    description: 'Online design tool for graphics and presentations',
    commission: 'Varies',
    category: 'technology',
    rating: 4.6,
    signupUrl: 'https://www.canva.com/affiliate-program'
  },

  // DJ Software
  djStudio: {
    name: 'DJ.Studio',
    url: 'https://dj.studio/?ref=YOUR_AFFILIATE_ID',
    description: 'Professional DJ mixing software',
    commission: '20% recurring (12 months)',
    category: 'dj',
    rating: 4.6,
    signupUrl: 'https://dj.studio/affiliate-program'
  },

  // Music Distribution & Streaming
  unchainedMusic: {
    name: 'Unchained Music',
    url: 'https://www.unchainedmusic.io/?ref=YOUR_AFFILIATE_ID',
    description: 'Music distribution service for independent artists',
    commission: '50% of subscription (first year)',
    category: 'music',
    rating: 4.5,
    signupUrl: 'https://www.unchainedmusic.io/music-affiliate-program'
  },
  distrokid: {
    name: 'DistroKid',
    url: 'https://distrokid.com/?ref=YOUR_AFFILIATE_ID',
    description: 'Music distribution to streaming platforms',
    commission: 'Varies',
    category: 'music',
    rating: 4.4,
    signupUrl: 'Check website for affiliate program'
  },
  amuse: {
    name: 'Amuse',
    url: 'https://amuse.io/?ref=YOUR_AFFILIATE_ID',
    description: 'Free music distribution and artist services',
    commission: 'Contact for details',
    category: 'music',
    rating: 4.3,
    signupUrl: 'https://amuse.io'
  }
};

// Get affiliate link by key
export function getAiTechLink(key) {
  return aiTechAffiliateLinks[key]?.url || '#';
}

// Get all links by category
export function getAiTechLinksByCategory(category) {
  return Object.values(aiTechAffiliateLinks).filter(link => link.category === category);
}

// Get all AI links
export function getAllAiLinks() {
  return getAiTechLinksByCategory('ai');
}

// Get all DJ links
export function getAllDjLinks() {
  return getAiTechLinksByCategory('dj');
}

// Get all music links
export function getAllMusicLinks() {
  return getAiTechLinksByCategory('music');
}
