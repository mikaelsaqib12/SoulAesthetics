import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ClinicalResults from '@/components/ClinicalResults';
import Bestsellers from '@/components/Bestsellers';
import RealResults from '@/components/RealResults';
import IngredientsBenefits from '@/components/IngredientsBenefits';
import RealReviews from '@/components/RealReviews';
import Articles from '@/components/Articles';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <ClinicalResults />
        <Bestsellers />
        <RealResults />
        <IngredientsBenefits />
        <RealReviews />
        {/* <Articles /> */}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
