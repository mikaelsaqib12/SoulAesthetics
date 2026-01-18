import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Star, Plus, ArrowRight } from "lucide-react";
import sunScreenImg from "@/assets/products/sun_screen.jpeg";
import retinolSerumImg from "@/assets/products/retinol_serum.png";
import glycolicAcidImg from "@/assets/products/glycolic_acid.png";
import serumImg from "@/assets/product-serum.png";

const realProducts = [
  {
    id: 1,
    name: "Soul Protection SPF 50+",
    description: "Broad-spectrum clinical sunscreen with zinc oxide and antioxidants for post-procedure protection.",
    price: 4500,
    originalPrice: 5500,
    rating: 4.9,
    reviews: 124,
    image: sunScreenImg,
    badge: "Clinical Must-Have"
  },
  {
    id: 2,
    name: "Retinol 1.0 Night Repair",
    description: "Medical-grade pure retinol to accelerate cellular turnover and improve skin texture.",
    price: 8500,
    originalPrice: null,
    rating: 4.8,
    reviews: 95,
    image: retinolSerumImg,
    badge: "Age Defense"
  },
  {
    id: 3,
    name: "Glycolic Glow Exfoliator",
    description: "10% Glycolic Acid treatment to gently dissolve dead skin cells and reveal radiance.",
    price: 6500,
    originalPrice: 7200,
    rating: 4.7,
    reviews: 78,
    image: glycolicAcidImg,
    badge: "Skin Renewal"
  },
  {
    id: 4,
    name: "Hydrating B5 Gel",
    description: "Intense hydration booster with hyaluronic acid and Vitamin B5 for moisture binding.",
    price: 5200,
    originalPrice: null,
    rating: 4.9,
    reviews: 210,
    image: serumImg,
    badge: "Hydration Hero"
  },
  {
    id: 5,
    name: "Vitamin C Brightening Essential",
    description: "High-potency antioxidant serum to protect against environmental damage and brighten tone.",
    price: 7800,
    originalPrice: 8500,
    rating: 4.8,
    reviews: 156,
    image: serumImg,
    badge: "Daily Defense"
  }
];

const Products = () => {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      
      {/* Header */}
      <div className="pt-32 pb-16 bg-card border-b border-border/50">
        <div className="container-luxury text-center">
          <span className="text-primary text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">Clinical Skincare</span>
          <h1 className="text-5xl md:text-7xl font-serif text-foreground mb-6">
            Our <span className="italic font-light text-primary">Products</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Medical-grade formulations curated by our clinicans to extend the results 
            of your treatments and maintain optimal skin health.
          </p>
        </div>
      </div>

      {/* Product Grid */}
      <div className="py-24">
        <div className="container-luxury">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {realProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden shadow-luxury border border-border/50 group flex flex-col h-full transition-all duration-500 hover:-translate-y-2"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-cream">
                  {product.badge && (
                    <span className="absolute top-4 left-4 z-10 px-3 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                      {product.badge}
                    </span>
                  )}
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-serif font-semibold text-foreground mb-2">{product.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-border'}`} 
                      />
                    ))}
                    <span className="ml-2 text-xs text-muted-foreground tracking-widest font-medium uppercase">
                      ({product.reviews} reviews)
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-2xl font-bold text-primary">Rs. {product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through decoration-primary/50">
                          Rs. {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                    <a 
                      href="https://wa.me/923247926573"
                      className="btn-primary py-3 px-8 text-sm group"
                    >
                      Buy Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Products;
