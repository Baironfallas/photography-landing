import PageLayout from "../components/layout/PageLayout";
import About from "../sections/About";
import ContactCta from "../sections/ContactCta";
import Hero from "../sections/Hero";
import Portfolio from "../sections/Portfolio";
import Showcase from "../sections/Showcase";

const HomePage = () => (
  <PageLayout>
    <Hero />
    <Showcase />
    <Portfolio />
    <About />
    <ContactCta />
  </PageLayout>
);

export default HomePage;
