import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import buildingImage from "@/assets/building_image.png";
import headerImg from "@/assets/services/header.png";

const Contact = () => {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      
      {/* Header Section */}
      <div className="relative h-[300px] md:h-[400px] flex items-center justify-center overflow-hidden">
        <img
          src={headerImg}
          alt="Contact Us"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <h1 className="relative text-5xl md:text-7xl lg:text-8xl font-serif text-white uppercase tracking-[0.2em] font-light italic">
          Contact Us
        </h1>
      </div>

      {/* Main Content */}
      <div className="py-16 md:py-24">
        <div className="container-luxury">
          {/* Section Heading */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-12">
              Visit Our Clinic
            </h2>
            
            {/* WhatsApp Integration */}
            <div className="flex flex-col items-center mb-16">
              <a 
                href="https://wa.me/923247926573"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-4 transition-transform hover:scale-105"
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-luxury flex items-center justify-center border border-border/50 group-hover:bg-emerald-50 transition-colors">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="32" height="32" className="text-emerald-500">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-sm font-bold uppercase tracking-[0.2em] text-foreground">Chat With Us</span>
                  <div className="flex flex-col items-center">
                    <span className="text-muted-foreground font-medium">+92-3247926573</span>
                    <span className="text-muted-foreground font-medium">+92-3214129778</span>
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Single Location Showcase */}
          <div className="max-w-4xl mx-auto">
            <div className="group relative overflow-hidden rounded-[2rem] shadow-luxury bg-white border border-border/50">
              <div className="grid md:grid-cols-2">
                <div className="aspect-[4/3] md:aspect-auto overflow-hidden">
                  <img 
                    src={buildingImage} 
                    alt="Soul Aesthetics Gulberg"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="space-y-6">
                    <div>
                      <span className="text-primary text-xs font-semibold tracking-widest uppercase mb-2 block">Our Flagship Location</span>
                      <h3 className="text-4xl font-serif italic text-foreground mb-4">Lahore</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Office No.2, First Floor, 17, New Canal Garden Society, Taj Bagh Scheme Stop, Lahore, 54000
                      </p>
                    </div>

                    <a 
                      href="https://share.google/y8ltHC6aTDHZluzf9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 text-primary font-semibold hover:gap-5 transition-all duration-300"
                    >
                      <span className="border-b-2 border-primary/20 hover:border-primary transition-all">
                        Route to Soul Aesthetics
                      </span>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
