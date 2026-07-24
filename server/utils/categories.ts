const CATEGORIES: { name: string; keywords: string[]; priority: number }[] = [
  { name: 'Portfolio & Resume', keywords: ['portfolio', 'resume'], priority: 10 },
  { name: 'Coming Soon', keywords: ['coming-soon', 'coming_soon'], priority: 9 },
  { name: 'Admin & Dashboard', keywords: ['admin', 'dashboard'], priority: 9 },
  { name: 'Real Estate', keywords: ['real-estate', 'real_estate', 'estate'], priority: 8 },
  { name: 'Food & Restaurant', keywords: ['restaurant', 'food', 'coffee', 'eat', 'treehut'], priority: 8 },
  { name: 'Education', keywords: ['education', 'school', 'learning', 'college'], priority: 8 },
  { name: 'Health & Fitness', keywords: ['health', 'fitness', 'gym', 'medical', 'hospital', 'doctor', 'medplus'], priority: 8 },
  { name: 'Photography', keywords: ['photography', 'photo', 'camera'], priority: 8 },
  { name: 'Wedding & Events', keywords: ['wedding', 'event'], priority: 7 },
  { name: 'Automotive', keywords: ['car', 'auto', 'automobile'], priority: 7 },
  { name: 'Beauty & Spa', keywords: ['beauty', 'spa', 'salon'], priority: 7 },
  { name: 'Travel & Hotel', keywords: ['travel', 'hotel', 'traveller', 'tourism'], priority: 7 },
  { name: 'Tech & Hosting', keywords: ['hosting', 'cloud', 'tech', 'fiber', 'speed'], priority: 6 },
  { name: 'Design & Creative', keywords: ['design', 'interior', 'creative', 'agency'], priority: 6 },
  { name: 'Business & Corporate', keywords: ['business', 'corporate', 'consulting', 'enterprise'], priority: 5 },
]

export function classify(name: string): string {
  let bestMatch: { name: string; priority: number } | null = null

  for (const cat of CATEGORIES) {
    for (const kw of cat.keywords) {
      if (name.includes(kw)) {
        if (!bestMatch || cat.priority > bestMatch.priority) {
          bestMatch = { name: cat.name, priority: cat.priority }
        }
        break
      }
    }
  }

  return bestMatch?.name ?? 'Other'
}

export function getCategoryList(): string[] {
  return ['All', ...CATEGORIES.map((c) => c.name), 'Other']
}
