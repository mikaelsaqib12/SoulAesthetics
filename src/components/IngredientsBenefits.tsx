import { Zap, Droplet, Sparkles, Activity } from 'lucide-react';
import technologiesImg from '@/assets/services/header.png';

const techHighlights = [
  {
    icon: Sparkles,
    title: 'Advanced Lasers',
    description: 'Non-invasive PicoSure® platforms for resurfacing and pigmentation correction'
  },
  {
    icon: Droplet,
    title: 'Medical Facials',
    description: 'Clinical grade HydraFacial and oxygen therapy for deep skin detoxification'
  },
  {
    icon: Zap,
    title: 'RF & Energy',
    description: 'Leading-edge radiofrequency for skin tightening without surgery'
  },
  {
    icon: Activity,
    title: 'Clinical Peels',
    description: 'Physician-grade exfoliation treatments for texture and tone refinement'
  },
];

const IngredientsBenefits = () => {
  return (
    <section id="technologies" className="py-12 bg-cream">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Content Side */}
          <div className="space-y-6">
            <div className="space-y-3">
              <span className="text-primary text-xs font-semibold tracking-[0.3em] uppercase">The Soul Standard</span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
                Non-Invasive <br /> <span className="italic font-light">Clinical Technologies</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
                We specialize exclusively in non-invasive clinical procedures. We invest in 
                the world's most advanced medical platforms to deliver safe, effective results 
                without the need for surgery or invasive aesthetics.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {techHighlights.map((tech, index) => (
                <div key={index} className="group p-5 rounded-2xl bg-white border border-border/50 hover:border-primary/20 hover:shadow-luxury transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center mb-3 transition-colors group-hover:bg-primary/10">
                    <tech.icon className="w-5 h-5 text-primary" />
                  </div>
                  <h4 className="font-semibold text-foreground mb-1">{tech.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {tech.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Side */}
          <div className="relative">
            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-square">
              <img 
                src={technologiesImg}
                alt="Our clinical technologies"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-primary/20 rounded-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default IngredientsBenefits;
