import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import FoodCard from "../../components/FoodCard/FoodCard.jsx";
import menuData from "../../data/MenuData.js";
import SearchBar from "../../components/Input/SearchBar/SearchBar.jsx";
import "./MenuPage.css";

const MENU_CATEGORIES = [
  "All",
  "Starters",
  "Soups",
  "Salads",
  "Main Course",
  "Pasta",
  "Pizza",
  "Seafood",
  "Desserts",
  "Drinks",
];

const DIET_OPTIONS = [
  { label: "All", value: "all" },
  { label: "Veg", value: "veg" },
  { label: "Non-Veg", value: "non-veg" },
];

const PRICE_OPTIONS = [
  { label: "Default", value: "default" },
  { label: "Price: High to Low", value: "high-low" },
  { label: "Price: Low to High", value: "low-high" },
];

function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  const [activeCategory, setActiveCategory] = useState(
    MENU_CATEGORIES.includes(categoryFromUrl) ? categoryFromUrl : "All"
  );
  const [dietFilter, setDietFilter] = useState("all");
  const [priceSort, setPriceSort] = useState("default");
  const [bestSellerOnly, setBestSellerOnly] = useState(false);
  const [newOnly, setNewOnly] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [visibleCount, setVisibleCount] = useState(15);

  // Keep state in sync if the URL changes (e.g. navigated from Navbar dropdown again)
  useEffect(() => {
    if (categoryFromUrl && MENU_CATEGORIES.includes(categoryFromUrl)) {
      setActiveCategory(categoryFromUrl);
    }
  }, [categoryFromUrl]);

  const handleCategoryClick = (category) => {
    setActiveCategory(category);
    setSearchParams(category === "All" ? {} : { category });
    setVisibleCount(15);
  };

  const handleDietChange = (value) => {
    setDietFilter(value);
    setVisibleCount(15);
  };

  const handlePriceChange = (value) => {
    setPriceSort(value);
    setVisibleCount(15);
  };

  const handleBestSellerToggle = () => {
    setBestSellerOnly((prev) => !prev);
    setVisibleCount(15);
  };

  const handleNewToggle = () => {
    setNewOnly((prev) => !prev);
    setVisibleCount(15);
  };

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    setVisibleCount(15);
  };

  const filteredFood = useMemo(() => {
    const term = searchText.trim().toLowerCase();

    let foods = menuData.filter((food) => {
      const matchesCategory =
        activeCategory === "All" || food.category === activeCategory;

      const matchesDiet =
        dietFilter === "all" ||
        (dietFilter === "veg" && food.isVeg) ||
        (dietFilter === "non-veg" && !food.isVeg);

      const matchesSearch =
        term === "" ||
        food.name.toLowerCase().includes(term) ||
        food.description.toLowerCase().includes(term) ||
        food.category.toLowerCase().includes(term);

      const matchesBestSeller = !bestSellerOnly || food.isBestSeller;
      const matchesNew = !newOnly || food.isNew;

      return (
        matchesCategory &&
        matchesDiet &&
        matchesSearch &&
        matchesBestSeller &&
        matchesNew
      );
    });

    if (priceSort === "high-low") {
      foods = [...foods].sort((a, b) => b.price - a.price);
    } else if (priceSort === "low-high") {
      foods = [...foods].sort((a, b) => a.price - b.price);
    }

    return foods;
  }, [activeCategory, dietFilter, priceSort, bestSellerOnly, newOnly, searchText]);

  const visibleFood = filteredFood.slice(0, visibleCount);
  const hasMore = visibleCount < filteredFood.length;

  return (
    <>
      <Navbar />

      <section className="menu-page-hero">
        <div className="menu-page-hero-overlay" />
        <div className="menu-page-hero-content">
          <span className="menu-page-eyebrow">Our Menu</span>
          <h1 className="menu-page-title">
            Crafted Dishes, Seasonal Ingredients
          </h1>
          <p className="menu-page-subtitle">
            Every plate is built around what's fresh that week.
          </p>
        </div>
      </section>

      <section className="menu-page">
        <div className="menu-page-categories">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              className={`menu-page-tab ${activeCategory === category ? "active" : ""}`}
              onClick={() => handleCategoryClick(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="menu-toolbar">
          <select
            className="menu-toolbar-select"
            value={priceSort}
            onChange={(e) => handlePriceChange(e.target.value)}
            aria-label="Sort by price"
          >
            {PRICE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <select
            className="menu-toolbar-select"
            value={dietFilter}
            onChange={(e) => handleDietChange(e.target.value)}
            aria-label="Filter by diet"
          >
            {DIET_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <div className="menu-toolbar-search">
            <SearchBar value={searchText} onChange={handleSearchChange} />
          </div>

          <button
            className={`menu-toolbar-toggle ${bestSellerOnly ? "active" : ""}`}
            onClick={handleBestSellerToggle}
          >
            Best Seller
          </button>

          <button
            className={`menu-toolbar-toggle ${newOnly ? "active" : ""}`}
            onClick={handleNewToggle}
          >
            New
          </button>
        </div>

        {filteredFood.length > 0 ? (
          <>
            <div className="menu-food-grid">
              {visibleFood.map((food) => (
                <FoodCard key={food.id} food={food} />
              ))}
            </div>

            {hasMore && (
              <div className="menu-load-more-wrap">
                <button
                  className="menu-load-more"
                  onClick={() => setVisibleCount((prev) => prev + 15)}
                >
                  Load More
                </button>
              </div>
            )}
          </>
        ) : (
          <p className="menu-page-empty">
            No dishes found. Try a different filter or search term.
          </p>
        )}
      </section>

      <Footer />
    </>
  );
}

export default MenuPage;