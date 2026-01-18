import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import laserHairRemovalImg from "@/assets/services/laser-hair-removal.png";
import hydrafacialImg from "@/assets/services/hydrafacial.png";
import carbonPeelImg from "@/assets/services/carbon-peel.png";
import laserTherapyImg from "@/assets/services/laser-therapy.png";
import microneedlingImg from "@/assets/services/microneedling.png";
import chemicalPeelsImg from "@/assets/services/chemical-peels.png";
import ivVitaminDripsImg from "@/assets/services/iv-vitamin-drips.png";
import dermatologicalTreatmentsImg from "@/assets/services/dermatological-treatments.png";
import headerImg from "@/assets/services/header.png";

const services = [
  {
    title: "Laser Hair Removal",
    description: "Indulge in Luxurious Skin Renewal with Our Comprehensive Hair Removal",
    image: laserHairRemovalImg,
  },
  {
    title: "HydraFacial",
    description: "Revitalize Your Glow with Our Expertly Crafted Facial Rejuvenation",
    image: hydrafacialImg,
  },
  {
    title: "Carbon Peel",
    description: "Reveal Your Inner Radiance with Our Skin Renewal Packages",
    image: carbonPeelImg,
  },
  {
    title: "Laser Therapy",
    description: "Renew and Revive Your Skin with Our Comprehensive Laser Treatments",
    image: laserTherapyImg,
  },
  {
    title: "Microneedling",
    description: "Elevate Your Skin with Our Specialized and Luxurious Microneedling Treatments",
    image: microneedlingImg,
  },
  {
    title: "Chemical Peels",
    description: "Rejuvenate Your Glow with Our Luxurious and Comprehensive Chemical Peels",
    image: chemicalPeelsImg,
  },
  {
    title: "IV Vitamin Drips",
    description: "Nourish Your Beauty with Our Comprehensive Skin Renewal and IV Drips",
    image: ivVitaminDripsImg,
  },
  {
    title: "Dermatological Treatments",
    description: "Indulge in Luxurious Skin Renewal with Our Comprehensive Dermatological Treatments",
    image: dermatologicalTreatmentsImg,
  },
];

const ServiceCard = ({ title, description, image }: { title: string; description: string; image: string }) => (
  <div className="product-card group flex flex-col h-full bg-card">
    <div className="relative h-64 overflow-hidden">
      <img
        src={image}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      {/* Wavy Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-12">
        <svg
          viewBox="0 0 1440 120"
          className="absolute bottom-0 w-full h-full fill-background"
          preserveAspectRatio="none"
        >
          <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </div>
    <div className="p-6 flex flex-col items-center text-center flex-grow">
      <h3 className="text-xl font-serif font-bold text-foreground mb-3">{title}</h3>
      <p className="text-sm text-muted-foreground mb-6 line-clamp-3">{description}</p>
      <div className="mt-auto">
        <Button className="bg-primary/80 hover:bg-primary text-white text-xs px-6 py-2 rounded-sm transition-all duration-300">
          Book Now
        </Button>
      </div>
    </div>
  </div>
);

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Header */}
      <div className="relative h-[250px] md:h-[300px] flex items-center justify-center overflow-hidden">
        <img
          src={headerImg}
          alt="Our Services"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <h1 className="relative text-4xl md:text-5xl lg:text-6xl font-serif text-white uppercase tracking-[0.2em] font-light">
          Our Services
        </h1>
      </div>

      {/* Services Grid */}
      <div className="section-cream py-16 md:py-24">
        <div className="container-luxury">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Services;
