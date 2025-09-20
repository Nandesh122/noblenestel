export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: "10 Creative Ways to Use Junk Journal Pages",
      excerpt: "Transform your junk journal pages into beautiful art pieces with these inspiring techniques and ideas for mixed media creativity.",
      content: `
        <p>Junk journaling is all about freedom and creativity. There are no rules, which is both liberating and sometimes a little daunting. If you've got a stack of beautiful digital pages but aren't sure where to start, here are 10 creative ways to use them:</p>
        <br/>
        <h3 class="text-2xl font-bold font-serif text-boho-text mb-4">1. Create Pockets and Tucks</h3>
        <p>Cut your pages into various shapes to create corner tucks, side pockets, and belly bands. This adds interactivity and storage to your journal for tags, notes, and other ephemera.</p>
        <br/>
        <h3 class="text-2xl font-bold font-serif text-boho-text mb-4">2. Layering for Depth</h3>
        <p>Don’t be afraid to layer different patterns and textures. Tear edges, ink them with distress ink, and stack pieces to create a rich, tactile experience on your page.</p>
        <br/>
        <h3 class="text-2xl font-bold font-serif text-boho-text mb-4">3. Make Your Own Ephemera</h3>
        <p>Use smaller sections of your printed pages to create your own tags, journal cards, and labels. This ensures your entire journal has a cohesive feel.</p>
        <br/>
        <p>These are just a few ideas to get you started. The most important thing is to have fun and let your creativity flow. Happy journaling!</p>
      `,
      date: "2025-01-15",
      author: "Sarah Creative",
      category: "Tutorials",
      image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x600/e7e5e4/5D544D?text=Creative+Ideas",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "The History and Art of Junk Journaling",
      excerpt: "Discover the fascinating origins of junk journaling and how this art form has evolved into a beloved creative practice worldwide.",
      content: `<p>The concept of junk journaling isn't new. It has its roots in scrapbooking and commonplace books, where people would collect clippings, recipes, and personal notes. This article explores the journey of this unique art form, from Victorian-era scrapbooks to the modern-day mixed-media creations we love.</p>`,
      date: "2025-01-12",
      author: "Maria Arts",
      category: "History",
      image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x600/d6d3d1/5D544D?text=History+of+Journaling",
      readTime: "8 min read"
    },
    {
      id: 3,
      title: "Essential Supplies for Junk Journal Beginners",
      excerpt: "Everything you need to know about getting started with junk journaling, from basic supplies to advanced tools and techniques.",
      content: `<p>Getting started with junk journaling is easier than you think. You don't need a lot of fancy supplies. Here's a list of essentials to kickstart your creative journey: a good pair of scissors, glue, an old book to use as a base, and of course, our beautiful printable pages! From there, you can add anything that inspires you: fabric scraps, old letters, stamps, and more.</p>`,
      date: "2025-01-10",
      author: "Emma Craft",
      category: "Beginners",
      image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x600/f5f5f4/5D544D?text=Essential+Supplies",
      readTime: "6 min read"
    },
    {
      id: 4,
      title: "Seasonal Junk Journal Ideas for Winter",
      excerpt: "Create cozy winter-themed junk journal pages with our collection of seasonal ideas, prompts, and decorative elements.",
      content: `<p>Winter is a magical time for journaling. Think cozy themes, warm color palettes, and festive elements. Use our winter collection to create pages that capture the feeling of a warm fireplace on a cold day. Incorporate textures like flannel, faux fur, and dried winter botanicals.</p>`,
      date: "2025-01-08",
      author: "Sophie Winter",
      category: "Seasonal",
      image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x600/e7e5e4/5D544D?text=Winter+Journals",
      readTime: "7 min read"
    },
    {
      id: 5,
      title: "Digital vs Physical: Choosing Your Journal Style",
      excerpt: "Explore the benefits of digital printable journals versus traditional handmade books to find the perfect style for your creativity.",
      content: `<p>The debate between digital and physical journaling is ongoing. Digital offers convenience and endless supplies, while physical provides a tactile, hands-on experience. We believe our printable journals offer the best of both worlds! You get the beautiful, professional design of digital with the satisfaction of creating a physical book.</p>`,
      date: "2025-01-05",
      author: "Alex Digital",
      category: "Tips",
      image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x600/d6d3d1/5D544D?text=Digital+vs+Physical",
      readTime: "4 min read"
    },
    {
      id: 6,
      title: "Building a Creative Community Through Journaling",
      excerpt: "Learn how junk journaling can connect you with like-minded creatives and build lasting friendships through shared artistic passion.",
      content: `<p>Journaling can be a solitary activity, but it doesn't have to be. Sharing your work and connecting with other artists can be incredibly rewarding. Join our online community to share your pages, participate in challenges, and get inspired by others. Art is always better when shared.</p>`,
      date: "2025-01-03",
      author: "Luna Community",
      category: "Community",
      image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/1200x600/f5f5f4/5D544D?text=Creative+Community",
      readTime: "5 min read"
    }
];

export const getBlogPosts = (): BlogPost[] => {
  return blogPosts;
};

export const getBlogPostById = (id: number): BlogPost | undefined => {
  return blogPosts.find(post => post.id === id);
};
