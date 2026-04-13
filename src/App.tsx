import LandingPageLayout from "./layout/landing-page-layout";

import {
  HeroSection,
  WhySection,
  CalculatorSection,
} from "./components/homepage-components";

function App() {
  return (
    <LandingPageLayout>
      <HeroSection />
      <CalculatorSection />
      <WhySection />
    </LandingPageLayout>
  );
}

export default App;
