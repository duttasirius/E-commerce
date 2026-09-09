import React from "react";
import Hero from "../components/Hero";
import LatestCollection from "../components/LatestCollection";
import BestSeller from "../components/BestSeller";
import OurPolicy from "../components/OurPolicy";
import NewsLetter from "../components/NewsLetter";
import WhyChooseForever from "../components/ WhyChooseForever";
import FAQSection from "../components/ FAQSection";

import ReviewStars from "../components/ReviewStars";
import PromotionalSection from "../components/PromotionalSection";
import ForeverStyleWall from "../components/ForeverStyleWall.jsx";
import StyleJournal from "../components/StyleJournal.jsx";
import ShopTheLook from "../components/ShopTheLook.jsx.jsx";
import ForeverCommunity from "../components/ForeverCommunity.jsx";
import ForeverLookbook from "../components/ForeverLookbook.jsx";
const Home = () => {
  return (
    <div>
      <Hero />
      <LatestCollection />
      <BestSeller />

      {/* <OurPolicy /> */}
      <WhyChooseForever />
      <FAQSection />
      <ReviewStars />
      <PromotionalSection />
      <ForeverStyleWall />
      <StyleJournal />
      <ShopTheLook />
      <ForeverCommunity />
      {/* <ForeverLookbook /> */}
      <NewsLetter />
    </div>
  );
};

export default Home;
