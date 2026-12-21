import PageLayout from "../components/layout/PageLayout";
import About from "../sections/About";
import ContactCta from "../sections/ContactCta";
import Hero from "../sections/Hero";
import Portfolio from "../sections/Portfolio";

const HomePage = () => (
  <PageLayout>
    <Hero />
    <Portfolio />
    <About />
    <ContactCta />
  </PageLayout>
);

export default HomePage;
