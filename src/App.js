import './App.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Categories from './Categories';
import Clientreview from './Clientreview';
import Contact from './Contact';
import Expertise from './Expertise';
import Footer from './Footer';
import Header from './Header';
import Home from './Home';
import Pricing from './Pricing';
import Projects from './Projects';
import Ratings from './Ratings';

function App() {
  return (
    <div className="App">
      <Header/>
        <Home/>
        <Projects/>
        <Ratings/>
        <Clientreview/>
        <Expertise/>
        <Pricing/>
        <Categories/>
        <Contact/>
      <Footer/>
    </div>
  );
}

export default App;
