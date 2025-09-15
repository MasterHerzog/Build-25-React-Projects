import './App.css';
import Accordian from './components/accordian';
import RandomColor from './components/random-color';
import StarRating from './components/star-rating';
import ImageSlider from './components/image-slider';
import LoadMore from './components/load-more';
import TreeView from './components/tree-view';
import menuData from './components/tree-view/data';
import QRCodeGenerator from './components/qr-code-generator';
import ThemeToggle from './components/theme-toggle';
import SliderIndicator from './components/slider-indicator';
import TabTest from './components/custom-tabs/tabs-test';
import PopupTest from './components/popup-tab/popup-test';
import GithubFinder from './components/github-finder';
import Autocomplete from './components/autocomplete';
import TicTacToe from './components/tic-tac-toe';

function App() {
  return (
    <div className="App">
      {/* Accordian Component */}
      {/* <Accordian /> */}
      
      {/* Random Color Component */}
      {/* <RandomColor /> */}

      {/* Star Rating Component */}
      {/* <StarRating noOfStars={5} /> */}

      {/* Image Slider Component */}
      {/* <ImageSlider url="https://picsum.photos/v2/list" page={1} limit={10} /> */}

      {/* Load More Component */}
      {/* <LoadMore /> */}

      {/* Tree View Component */}
      {/* <TreeView menus={menuData} /> */}

      {/* QR Code Generator Component */}
      {/* <QRCodeGenerator /> */}

      {/* Theme Component */}
      {/* <ThemeToggle /> */}

      {/* Slider Indicator Component */}
      {/* <SliderIndicator url="https://dummyjson.com/products?limit=20" /> */}

      {/* Custom Tabs Component */}
      {/* <TabTest /> */}

      {/* Custom Popup Component */}
      {/* <PopupTest /> */}

      {/* Github Finder Component */}
      {/* <GithubFinder /> */}

      {/* Autocomplete Component */}
      {/* <Autocomplete /> */}

      {/* Tic Tac Toe Component */}
      <TicTacToe />
    </div>
  );
}

export default App;
