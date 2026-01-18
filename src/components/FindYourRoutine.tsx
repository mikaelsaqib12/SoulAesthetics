import { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import productCollection from '@/assets/product-collection.jpg';

const treatmentGoals = [
  { 
    id: 'antiaging', 
    name: 'Anti-Aging', 
    emoji: '✨',
    description: 'Wrinkles, fine lines, sagging skin'
  },
  { 
    id: 'volume', 
    name: 'Volume Loss', 
    emoji: '💧',
    description: 'Hollow cheeks, thin lips, facial volume'
  },
  { 
    id: 'bodycontouring', 
    name: 'Body Contouring', 
    emoji: '🎯',
    description: 'Fat reduction, skin tightening'
  },
  { 
    id: 'skinrejuvenation', 
    name: 'Skin Quality', 
    emoji: '🌸',
    description: 'Texture, tone, pigmentation issues'
  },
];

const consultationSteps = [
  { step: 1, name: 'Assessment', time: '15 min' },
  { step: 2, name: 'Skin Analysis', time: '10 min' },
  { step: 3, name: 'Treatment Plan', time: '15 min' },
  { step: 4, name: 'Pricing Review', time: '5 min' },
  { step: 5, name: 'Schedule', time: '5 min' },
  { step: 6, name: 'Q&A Session', time: '10 min' },
];

const FindYourRoutine = () => {
  const [selectedType, setSelectedType] = useState<string | null>(null);

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="heading-section mb-4">
            Book Your Free Consultation
          </h2>
          <p className="text-body max-w-2xl mx-auto">
            Start your aesthetic journey with a complimentary consultation. Our 
            <strong className="text-primary"> board-certified practitioners</strong> will create a 
            personalized treatment plan tailored to your unique goals and concerns.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Skin Type Selector */}
          <div className="space-y-6">
            <h3 className="font-serif text-xl font-semibold text-foreground">
              What's Your Main Concern?
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              {treatmentGoals.map((goal) => (
                <button
                  key={goal.id}
                  onClick={() => setSelectedType(goal.id)}
                  className={`relative p-5 rounded-2xl text-left transition-all duration-300 ${
                    selectedType === goal.id 
                      ? 'bg-primary text-primary-foreground shadow-purple' 
                      : 'bg-secondary hover:bg-muted'
                  }`}
                >
                  {selectedType === goal.id && (
                    <div className="absolute top-3 right-3">
                      <Check className="w-5 h-5" />
                    </div>
                  )}
                  <span className="text-2xl mb-2 block">{goal.emoji}</span>
                  <p className="font-semibold mb-1">{goal.name}</p>
                  <p className={`text-xs ${
                    selectedType === goal.id 
                      ? 'text-primary-foreground/80' 
                      : 'text-muted-foreground'
                  }`}>
                    {goal.description}
                  </p>
                </button>
              ))}
            </div>

            {selectedType && (
              <button className="btn-primary w-full flex items-center justify-center gap-2 group">
                Get My Free Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            )}
          </div>

          {/* Routine Preview */}
          <div className="relative">
            <div className="bg-secondary rounded-3xl p-6 md:p-8">
              <h3 className="font-serif text-xl font-semibold text-foreground mb-6">
                Your Consultation Process
              </h3>
              
              <div className="grid grid-cols-3 gap-4">
                {consultationSteps.map((step, idx) => (
                  <div 
                    key={idx}
                    className={`bg-card rounded-xl p-4 text-center transition-all duration-300 ${
                      selectedType ? 'animate-fade-in' : 'opacity-50'
                    }`}
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-purple-light flex items-center justify-center">
                      <span className="font-bold text-primary">{step.step}</span>
                    </div>
                    <p className="text-sm font-semibold text-foreground mb-1">{step.name}</p>
                    <p className="text-xs text-muted-foreground">{step.time}</p>
                  </div>
                ))}
              </div>

              {/* Product Preview */}
              <div className="mt-6 rounded-2xl overflow-hidden">
                <img 
                  src={productCollection}
                  alt="Soul Aesthetics consultation"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FindYourRoutine;
