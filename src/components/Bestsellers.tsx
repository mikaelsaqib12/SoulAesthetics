import { Star, Plus, ArrowRight } from 'lucide-react';
import sunScreen from '@/assets/products/sun_screen.jpeg';
import retinolSerum from '@/assets/products/retinol_serum.png';
import glycolicAcid from '@/assets/products/glycolic_acid.png';

const skincareProducts = [
  { 
    id: 1, 
    name: 'Sun Screen', 
    description: 'High protection SPF for daily use',
    price: 4500, 
    originalPrice: 5500, 
    rating: 4.9, 
    reviews: 124, 
    image: sunScreen,
    badge: 'Must Have'
  },
  { 
    id: 2, 
    name: 'Retinol Serum', 
    description: 'Advanced anti-aging formula',
    price: 8500, 
    originalPrice: null, 
    rating: 4.8, 
    reviews: 95, 
    image: retinolSerum,
    badge: 'Top Rated'
  },
  { 
    id: 3, 
    name: 'Glycolic Acid', 
    description: 'Gentle exfoliation for glowing skin',
    price: 6500, 
    originalPrice: 7200, 
    rating: 4.7, 
    reviews: 78, 
    image: glycolicAcid,
    badge: 'Popular'
  },
];

const Bestsellers = () => {
  const getBadgeClass = (badge: string | null) => {
    if (!badge) return '';
    switch (badge) {
      case 'Top Rated': return 'bg-primary text-primary-foreground';
      case 'Popular': return 'bg-destructive text-destructive-foreground';
      case 'Must Have': return 'bg-gold text-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section id="shop" className="py-16 md:py-24 bg-card">
      <div className="container-luxury">
        {/* Section Header - Centered */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
            Soul Skin Care
          </h2>
          <p className="text-body">
            Experience the essence of purity with <strong className="text-primary">Soul Skin Care</strong>. 
            Our medical-grade formulations are designed to nourish, protect, and revitalize your skin naturally.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {skincareProducts.map((product) => (
            <div 
              key={product.id}
              className="product-card group flex flex-col h-full bg-background rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Image - Increased Height */}
              <div className="relative overflow-hidden bg-cream aspect-[3/4]">
                {product.badge && (
                  <span className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-semibold ${getBadgeClass(product.badge)}`}>
                    {product.badge}
                  </span>
                )}
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute bottom-4 right-4 w-12 h-12 bg-card rounded-full shadow-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-primary hover:text-primary-foreground">
                  <Plus className="w-6 h-6" />
                </button>
              </div>
              
              {/* Content */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-2">
                  <h3 className="text-xl font-semibold text-foreground">{product.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                </div>
                
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-border'}`} 
                    />
                  ))}
                  <span className="ml-1 text-xs text-muted-foreground">({product.reviews})</span>
                </div>
                
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xl font-bold text-foreground">Rs. {product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through">Rs. {product.originalPrice.toLocaleString()}</span>
                    )}
                  </div>
                  <a 
                    href="https://calendly.com/soulaestheticspk" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-primary py-2.5 px-6 text-sm"
                  >
                    Buy Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button className="btn-outline flex items-center gap-2 mx-auto group">
            View All Products
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Bestsellers;
