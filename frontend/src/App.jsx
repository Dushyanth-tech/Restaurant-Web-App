import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import GalleryPage from "./pages/GalleryPage/GalleryPage";
import MenuPage from "./pages/MenuPage/MenuPage";
import RoomsPage from "./pages/Roomspage/Roomspage";
import ScrollToHash from "./components/Scrolltohash/Scrolltohash";

function App() {
  return (
    <BrowserRouter>
    <ScrollToHash />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/rooms" element={<RoomsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;