import { ArrowRight, Calendar } from 'lucide-react';
import productCollection from '@/assets/product-collection.jpg';
import ingredients from '@/assets/ingredients.jpg';
import modelFace from '@/assets/model-face.jpg';

const articles = [
  {
    id: 1,
    date: 'Jan 02, 2026',
    title: 'The Complete Guide to Aesthetic Treatments',
    excerpt: 'Everything you need to know about choosing the right aesthetic treatments for your goals.',
    image: productCollection,
  },
  {
    id: 2,
    date: 'Dec 28, 2025',
    title: 'Botox vs. Dermal Fillers: What\'s Right for You?',
    excerpt: 'Understanding the differences between neurotoxins and fillers for facial rejuvenation.',
    image: ingredients,
  },
  {
    id: 3,
    date: 'Dec 22, 2025',
    title: 'Laser Treatments: A Step-by-Step Guide',
    excerpt: 'What to expect before, during, and after laser skin rejuvenation treatments.',
    image: modelFace,
  },
  {
    id: 4,
    date: 'Dec 15, 2025',
    title: 'Body Contouring 101 for Beginners',
    excerpt: 'Understanding non-surgical body sculpting options and what they can achieve.',
    image: productCollection,
  },
  {
    id: 5,
    date: 'Dec 10, 2025',
    title: 'Combining Treatments for Maximum Results',
    excerpt: 'Learn which aesthetic treatments work best together for comprehensive rejuvenation.',
    image: ingredients,
  },
];

const Articles = () => {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
          <h2 className="heading-section">
            Educational Resources
          </h2>
          <button className="btn-outline flex items-center gap-2 w-fit group">
            See all
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Featured Article */}
          <div className="md:col-span-2 lg:row-span-2 relative rounded-3xl overflow-hidden group">
            <img 
              src={articles[0].image}
              alt={articles[0].title}
              className="w-full h-full min-h-[300px] lg:min-h-[500px] object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <div className="flex items-center gap-2 text-card/80 mb-3">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">{articles[0].date}</span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-card mb-2">
                {articles[0].title}
              </h3>
              <p className="text-card/80 mb-4 max-w-md">
                {articles[0].excerpt}
              </p>
              <button className="text-card font-semibold flex items-center gap-2 group/btn">
                Read More
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Other Articles */}
          {articles.slice(1).map((article) => (
            <div 
              key={article.id}
              className="bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-shadow duration-300 group"
            >
              <div className="relative h-40 overflow-hidden">
                <img 
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span className="text-xs">{article.date}</span>
                </div>
                <h4 className="font-serif font-semibold text-foreground mb-2 line-clamp-2">
                  {article.title}
                </h4>
                <button className="text-primary font-medium text-sm flex items-center gap-1 group/btn">
                  Read More
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Articles;

