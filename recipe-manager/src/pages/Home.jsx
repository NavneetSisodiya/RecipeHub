import Hero from '../components/Hero';
import RecipeSearch from '../components/RecipeSearch';
import Cards from '../components/cards';
import Stats from '../components/Stats';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Hero />
      <RecipeSearch />
      <Cards />
      <Stats />
      <Footer />
    </>
  );
}
