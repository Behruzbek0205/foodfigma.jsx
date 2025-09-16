import Header from "./components/Header/Header";
import Food from './components/food/food';
import Sous from './components/sous/sous';
import Card from './components/card/card';
import Recipes from './components/recipes/recipes';
import Install from './components/install/Instal';
import Comment from './components/comment/Comment';
import Footer from './components/footer/Footer';

function App() {
  return (
    <>
      <Header />
      <Food />
      <Sous />
      <Card />
      <Recipes />
      <Install />
      <Comment />
      <Footer />
    </>
  );
}

export default App;
