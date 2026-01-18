import { useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import heroBg from '../assets/first-section-bg.png';
import productCream from '@/assets/product-cream.jpg';
import afterHydra from '@/assets/before-after/after-hydra.png';
import beforeHydra from '@/assets/before-after/before-hydra.png';

const BeforeAfterSlider = () => {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className="relative w-full max-w-[450px] aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border border-white/20 group cursor-ew-resize">
      {/* After Image */}
      <img
        src={afterHydra}
        alt="After HydraFacial"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Before Image with clip-path */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${beforeHydra})`,
          clipPath: `inset(0 ${100 - sliderPos}% 0 0)`
        }}
      />
      
      {/* Slider Line & Handle */}
      <div 
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.3)] z-10 transition-colors group-hover:bg-primary/50"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white border-2 border-primary/20 rounded-full shadow-xl flex items-center justify-center backdrop-blur-sm">
          <div className="flex gap-1">
            <div className="w-0.5 h-4 bg-primary/30 rounded-full" />
            <div className="w-0.5 h-4 bg-primary/30 rounded-full" />
          </div>
        </div>
        
        {/* Labels */}
        <span className="absolute top-4 right-4 px-2 py-1 bg-black/40 backdrop-blur-md rounded text-[10px] text-white uppercase tracking-widest font-medium">After</span>
        <span className="absolute top-4 left-[-100px] px-2 py-1 bg-black/40 backdrop-blur-md rounded text-[10px] text-white uppercase tracking-widest font-medium">Before</span>
      </div>

      {/* Invisible Range Input for Control */}
      <input 
        type="range" 
        min="0" 
        max="100" 
        value={sliderPos} 
        onChange={(e) => setSliderPos(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />

      {/* Floating Info */}
      <div className="absolute bottom-6 left-6 right-6 z-10 bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl text-white">
        <h4 className="text-sm font-serif italic mb-1">HydraFacial Treatment</h4>
        <p className="text-[10px] uppercase tracking-widest text-white/70">Signature Transformation</p>
      </div>
    </div>
  );
};

const HeroSection = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-16 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-card/95 via-card/70 to-transparent" />
      </div>

      <div className="container-luxury relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[70vh]">
          {/* Left Content */}
          <div className="space-y-6 lg:space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 rounded-full border border-primary/10">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/40" />
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-primary/80">Non-Invasive Clinical Procedures</span>
            </div>
            
            <h1 className="heading-hero">
              Transform<br />
              Your Skin<br />
              <span className="text-primary italic font-normal">Naturally</span>
            </h1>
            
            <p className="text-body max-w-md font-light leading-relaxed">
              Experience the art of non-invasive clinical treatments with our board-certified practitioners. 
              We combine cutting-edge technology with personalized care to enhance your skin health.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="https://calendly.com/soulaestheticspk" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary flex items-center gap-2 group"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="btn-outline">
                Our Treatments
              </button>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
                <span className="ml-2 text-sm text-muted-foreground">4.9/5 (1,247 patient reviews)</span>
              </div>
            </div>
          </div>

          {/* Right - Transformation Slider */}
          <div className="flex justify-center lg:justify-end py-12 lg:py-0">
            <BeforeAfterSlider />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
