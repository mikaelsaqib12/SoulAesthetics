import { useState, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Hifza Nawaz',
    time: '1 week ago',
    rating: 5,
    content: 'Very satisfying process',
    initial: 'H',
    color: 'bg-emerald-600'
  },
  {
    id: 2,
    name: 'Dua kashif',
    time: '1 week ago',
    rating: 5,
    content: 'I have great experience with them. I have done my Carbon laser and hydra . Their services are amazing. Gud luck and keep up the gud work . Allah bless you with more.',
    initial: 'D',
    color: 'bg-orange-500'
  },
  {
    id: 3,
    name: 'Atika Inam',
    time: '4 weeks ago',
    rating: 5,
    content: 'Great experience, recommended',
    initial: 'A',
    color: 'bg-pink-500'
  },
  {
    id: 4,
    name: 'Rehab Masud',
    time: '6 weeks ago',
    rating: 5,
    content: 'I have visited the clinic and found the environment to be very hygienic. They have latest, medical grade equipment.',
    initial: 'R',
    color: 'bg-blue-600'
  },
  {
    id: 5,
    name: 'Mahnoor Tariq',
    time: '6 weeks ago',
    rating: 5,
    content: 'Best experience highly recommend. 💯',
    initial: 'M',
    color: 'bg-purple-600'
  },
  {
    id: 6,
    name: 'Shumaila Smile',
    time: '6 weeks ago',
    rating: 5,
    content: 'Best beauty clinic in Lahore. Highly recommended 💯',
    initial: 'S',
    color: 'bg-yellow-600'
  }
];

const RealReviews = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth / 2 
        : scrollLeft + clientWidth / 2;
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="mb-12">
          <p className="text-muted-foreground font-medium mb-1">Happy Clients</p>
          <div className="flex items-end justify-between">
            <h2 className="text-4xl md:text-5xl font-serif text-foreground leading-tight">
              Client's Review
            </h2>
            
            <div className="hidden md:flex items-center gap-3">
              <button 
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-muted transition-colors group"
                aria-label="Previous review"
              >
                <ChevronLeft className="w-6 h-6 text-foreground group-hover:scale-110 transition-transform" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center hover:opacity-90 transition-opacity group"
                aria-label="Next review"
              >
                <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        {/* Reviews Horizontal Scroll */}
        <div 
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {reviews.map((review) => (
            <div 
              key={review.id}
              className="flex-shrink-0 w-[280px] sm:w-[350px] snap-start"
            >
              <div className="bg-card p-6 rounded-2xl border border-border/50 shadow-sm h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full ${review.color} flex items-center justify-center text-white font-semibold text-lg`}>
                      {review.initial}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground leading-tight">{review.name}</h4>
                      <p className="text-xs text-muted-foreground">{review.time}</p>
                    </div>
                  </div>
                  <div className="flex-shrink-0">
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      />
                    </svg>
                  </div>
                </div>

                <div className="flex items-center gap-0.5 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-muted-foreground text-sm flex-grow line-clamp-4 leading-relaxed">
                  {review.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RealReviews;
