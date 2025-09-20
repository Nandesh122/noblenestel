// Etsy API Service
export interface EtsyProduct {
  listing_id: number;
  title: string;
  description: string;
  price: string;
  currency_code: string;
  quantity: number;
  tags: string[];
  images: EtsyImage[];
  image: string; // Primary image URL
  url: string;
  shop_section_id?: number;
  state: string;
  creation_timestamp: number;
  ending_timestamp: number;
  original_creation_timestamp: number;
  last_modified_timestamp: number;
}

export interface EtsyImage {
  listing_image_id: number;
  hex_code: string;
  red: number;
  green: number;
  blue: number;
  hue: number;
  saturation: number;
  brightness: number;
  is_black_and_white: boolean;
  creation_timestamp: number;
  listing_id: number;
  rank: number;
  url_75x75: string;
  url_170x135: string;
  url_570xN: string;
  url_fullxfull: string;
  full_height: number;
  full_width: number;
  alt_text: string;
}

export interface EtsyApiResponse {
  count: number;
  results: EtsyProduct[];
}

// Mock data for demonstration - replace with actual Etsy API calls
const mockEtsyProducts: EtsyProduct[] = [
  {
    listing_id: 1,
    title: "Vintage Botanical Digital Junk Journal - 30+ Pages Printable PDF",
    description: "Beautiful vintage-inspired botanical journal with pressed flower designs and antique elements perfect for nature lovers and crafting enthusiasts.",
    price: "$12.99",
    currency_code: "USD",
    quantity: 999,
    tags: ["vintage", "botanical", "digital", "printable", "journal", "crafting"],
    images: [],
    image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/f5f5f4/5D544D?text=Botanical+Journal",
    url: "https://etsy.com/listing/botanical-journal",
    state: "active",
    creation_timestamp: Date.now(),
    ending_timestamp: Date.now() + 86400000,
    original_creation_timestamp: Date.now(),
    last_modified_timestamp: Date.now()
  },
  {
    listing_id: 2,
    title: "Travel Adventure Junk Journal Kit - Instant Download Digital Planner",
    description: "Capture your travel memories with this adventure-themed journal featuring maps, tickets, and travel elements for wanderlust creators.",
    price: "$15.99",
    currency_code: "USD",
    quantity: 999,
    tags: ["travel", "adventure", "digital", "planner", "journal", "wanderlust"],
    images: [],
    image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/e7e5e4/5D544D?text=Travel+Journal",
    url: "https://etsy.com/listing/travel-journal",
    state: "active",
    creation_timestamp: Date.now(),
    ending_timestamp: Date.now() + 86400000,
    original_creation_timestamp: Date.now(),
    last_modified_timestamp: Date.now()
  },
  {
    listing_id: 3,
    title: "Minimalist Daily Planner Pages - Clean Digital Journal Template",
    description: "Clean and simple daily planner design perfect for organization and productivity with elegant minimalist aesthetics.",
    price: "$9.99",
    currency_code: "USD",
    quantity: 999,
    tags: ["minimalist", "planner", "digital", "clean", "productivity", "modern"],
    images: [],
    image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/d6d3d1/5D544D?text=Minimalist+Planner",
    url: "https://etsy.com/listing/minimalist-planner",
    state: "active",
    creation_timestamp: Date.now(),
    ending_timestamp: Date.now() + 86400000,
    original_creation_timestamp: Date.now(),
    last_modified_timestamp: Date.now()
  },
  {
    listing_id: 4,
    title: "Autumn Harvest Junk Journal - Seasonal Digital Scrapbook Kit",
    description: "Celebrate the fall season with this cozy autumn-themed journal featuring warm colors and seasonal elements.",
    price: "$11.99",
    currency_code: "USD",
    quantity: 999,
    tags: ["autumn", "seasonal", "harvest", "digital", "scrapbook", "fall"],
    images: [],
    image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/a8a29e/5D544D?text=Autumn+Journal",
    url: "https://etsy.com/listing/autumn-journal",
    state: "active",
    creation_timestamp: Date.now(),
    ending_timestamp: Date.now() + 86400000,
    original_creation_timestamp: Date.now(),
    last_modified_timestamp: Date.now()
  },
  {
    listing_id: 5,
    title: "Artist Creative Workbook - Mixed Media Digital Journal Pages",
    description: "Unleash your creativity with this artist's workbook featuring prompts, templates, and inspiration pages.",
    price: "$18.99",
    currency_code: "USD",
    quantity: 999,
    tags: ["artist", "creative", "workbook", "mixed-media", "inspiration", "art"],
    images: [],
    image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/f5f5f4/5D544D?text=Artist+Workbook",
    url: "https://etsy.com/listing/artist-workbook",
    state: "active",
    creation_timestamp: Date.now(),
    ending_timestamp: Date.now() + 86400000,
    original_creation_timestamp: Date.now(),
    last_modified_timestamp: Date.now()
  },
  {
    listing_id: 6,
    title: "Victorian Romance Journal - Elegant Digital Vintage Pages",
    description: "Elegant Victorian-era inspired journal with romantic elements, lace patterns, and vintage typography.",
    price: "$13.99",
    currency_code: "USD",
    quantity: 999,
    tags: ["victorian", "romance", "vintage", "elegant", "digital", "lace"],
    images: [],
    image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/e7e5e4/5D544D?text=Victorian+Journal",
    url: "https://etsy.com/listing/victorian-journal",
    state: "active",
    creation_timestamp: Date.now(),
    ending_timestamp: Date.now() + 86400000,
    original_creation_timestamp: Date.now(),
    last_modified_timestamp: Date.now()
  }
];

// Environment variable for Etsy API
const ETSY_API_KEY = import.meta.env.VITE_ETSY_API_KEY;
const ETSY_SHOP_ID = import.meta.env.VITE_ETSY_SHOP_ID;

export const fetchEtsyProducts = async (): Promise<EtsyProduct[]> => {
  // If API key is not configured, return mock data
  if (!ETSY_API_KEY || ETSY_API_KEY === 'YOUR_API_KEY') {
    console.log('Using mock Etsy data - configure ETSY_API_KEY for live data');
    return new Promise((resolve) => {
      setTimeout(() => resolve(mockEtsyProducts), 1000);
    });
  }

  try {
    // Real Etsy API call
    const response = await fetch(
      `https://openapi.etsy.com/v3/application/shops/${ETSY_SHOP_ID}/listings/active?includes=Images`,
      {
        headers: {
          'x-api-key': ETSY_API_KEY,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Etsy API error: ${response.status}`);
    }

    const data: EtsyApiResponse = await response.json();
    
    // Transform Etsy data to our interface
    return data.results.map((product) => ({
      ...product,
      price: `$${(product.price as any).amount / 100}`, // Convert cents to dollars
      image: product.images?.[0]?.url_570xN || 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/d6d3d1/5D544D?text=Journal',
    }));
  } catch (error) {
    console.error('Error fetching Etsy products:', error);
    // Fallback to mock data on error
    return mockEtsyProducts;
  }
};

export const fetchEtsyProduct = async (listingId: number): Promise<EtsyProduct | null> => {
  if (!ETSY_API_KEY || ETSY_API_KEY === 'YOUR_API_KEY') {
    return mockEtsyProducts.find(p => p.listing_id === listingId) || null;
  }

  try {
    const response = await fetch(
      `https://openapi.etsy.com/v3/application/listings/${listingId}?includes=Images`,
      {
        headers: {
          'x-api-key': ETSY_API_KEY,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Etsy API error: ${response.status}`);
    }

    const product: EtsyProduct = await response.json();
    
    return {
      ...product,
      price: `$${(product.price as any).amount / 100}`,
      image: product.images?.[0]?.url_570xN || 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/400x500/d6d3d1/5D544D?text=Journal',
    };
  } catch (error) {
    console.error('Error fetching Etsy product:', error);
    return null;
  }
};
