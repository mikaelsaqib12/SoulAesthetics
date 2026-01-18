import { Check, Calendar, ArrowRight } from 'lucide-react';

const weekStrategies = [
  {
    week: 'Week 1',
    phase: 'Detoxification & Priming',
    strategy: 'Focus on deep pore cleansing and restoring surface hydration levels.',
    actions: [
      'Gentle enzymatic exfoliation',
      'Hydration replenishment',
      'Surface debris removal'
    ],
  },
  {
    week: 'Week 2',
    phase: 'Active Repair',
    strategy: 'Initiate cellular turnover and strengthen the lipid barrier.',
    actions: [
      'Barrier lipid infusion',
      'pH balance stabilization',
      'Calming inflammation'
    ],
  },
  {
    week: 'Week 3',
    phase: 'Regeneration',
    strategy: 'Deep dermal stimulation to promote collagen and elastin synthesis.',
    actions: [
      'Collagen priming',
      'Micro-circulation boost',
      'Fine line softening'
    ],
  },
  {
    week: 'Week 4',
    phase: 'Transformation',
    strategy: 'Finalize the renewal cycle for lasting texture and tone improvement.',
    actions: [
      'Texture refinement',
      'Luminosity lock',
      'Protection reinforcement'
    ],
  },
];

const RealResults = () => {
  return (
    <section id="results" className="py-24 bg-cream">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-primary text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">Proven Methodology</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground leading-tight mb-6">
            Real Results, <span className="italic font-light">Real People</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Our clinical 4-week transformation strategy is designed to deliver visible, lasting 
            improvements through a structured medical approach.
          </p>
        </div>

        {/* Strategies Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {weekStrategies.map((item, index) => (
            <div 
              key={index}
              className="group relative bg-white p-8 rounded-[2rem] shadow-luxury border border-border/50 transition-all duration-500 hover:-translate-y-2 hover:border-primary/20"
            >
              {/* Week Indicator */}
              <div className="inline-flex items-center justify-center w-12 h-12 bg-secondary rounded-2xl mb-6 text-primary font-bold group-hover:bg-primary group-hover:text-white transition-colors">
                {index + 1}
              </div>
              
              <div className="space-y-4">
                <div>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest mb-1">{item.week}</p>
                  <h3 className="text-xl font-serif font-semibold text-foreground leading-tight">
                    {item.phase}
                  </h3>
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed italic">
                  "{item.strategy}"
                </p>

                <div className="h-px bg-border/50 my-6" />

                <ul className="space-y-3">
                  {item.actions.map((action, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="mt-1 flex-shrink-0">
                        <Check className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-sm text-foreground/80 leading-snug">{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Decorative Element */}
              <div className="absolute top-8 right-8 text-primary/5 group-hover:text-primary/10 transition-colors">
                <Calendar className="w-12 h-12" />
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col md:flex-row items-center gap-8 p-8 md:p-1 rounded-[2.5rem] bg-white border border-border/50 shadow-soft">
            <div className="px-8 py-4 md:py-0">
              <p className="text-foreground font-serif text-lg italic italic">
                Ready to start your own transformation?
              </p>
            </div>
            <a 
              href="https://calendly.com/soulaestheticspk" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary flex items-center gap-3 w-full md:w-auto justify-center"
            >
              Book Clinical Consultation
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealResults;
