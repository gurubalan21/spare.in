import { Helmet } from 'react-helmet-async';
import HeroSlider from '../components/HeroSlider';
import MotorPartsCategories from '../components/MotorPartsCategories';
import SearchSection from '../components/SearchSection';
import FeatureIcons from '../components/FeatureIcons';

const Home = () => {
  return (
    <div className="bg-white min-h-screen">
      <Helmet>
        <title>Spare.in - Lowest Prices Everyday in minutes</title>
        <meta name="description" content="Buy premium bike and car spare parts online at Spare.in." />
      </Helmet>
      
      <HeroSlider />
      <MotorPartsCategories />
      <SearchSection />
      <FeatureIcons />
      
    </div>
  );
};

export default Home;
