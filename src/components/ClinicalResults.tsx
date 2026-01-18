import { Award, Sparkles, Users } from 'lucide-react';

const stats = [
  {
    icon: Award,
    value: '1+',
    label: 'Years Experience',
  },
  {
    icon: Sparkles,
    value: '98%',
    label: 'Satisfaction',
  },
  {
    icon: Users,
    value: '100+',
    label: 'Treatments Performed',
  },
];

const ClinicalResults = () => {
  return (
    <section className="py-24 bg-cream border-t border-border/50">
      <div className="container-luxury">
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {/* Header Part */}
          <div className="lg:col-span-1 space-y-4 text-center lg:text-left">
            <span className="text-primary text-xs font-semibold tracking-[0.3em] uppercase">Clinical Excellence</span>
            <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
              Results That Speak <br /> <span className="italic font-light">for Themselves</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
              Our commitment to excellence is reflected in the measurable transformations of our patients.
            </p>
          </div>

          {/* Stats Part */}
          <div className="lg:col-span-2 grid sm:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="group relative p-8 rounded-[2rem] bg-cream/50 border border-border/40 hover:bg-white hover:shadow-luxury transition-all duration-500 overflow-hidden"
              >
                {/* Background Accent */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700" />
                
                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="p-4 rounded-2xl bg-white shadow-sm mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-5xl font-serif font-bold text-primary">
                      {stat.value}
                    </p>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClinicalResults;
