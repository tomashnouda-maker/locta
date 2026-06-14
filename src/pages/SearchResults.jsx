import { useState, useEffect, useMemo } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { ref, onValue } from "firebase/database";
import { db } from "../firebase";
import categories, { egyptLocations } from "../data/categories";
import AdCard from "../components/AdCard";
import { FaSearch, FaSlidersH, FaTimes } from "react-icons/fa";
import "./SearchResults.css";

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allAds, setAllAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const queryParam = searchParams.get("q") || "";
  const locationParam = searchParams.get("location") || "";
  const categoryParam = searchParams.get("category") || "";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
  const sortBy = searchParams.get("sort") || "newest";

  const [localQuery, setLocalQuery] = useState(queryParam);
  const [localLocation, setLocalLocation] = useState(locationParam);
  const [localCategory, setLocalCategory] = useState(categoryParam);
  const [localMinPrice, setLocalMinPrice] = useState(minPrice);
  const [localMaxPrice, setLocalMaxPrice] = useState(maxPrice);
  const [localSort, setLocalSort] = useState(sortBy);

  useEffect(() => {
    const adsRef = ref(db, "ads");
    const unsubscribe = onValue(adsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const adsList = Object.entries(data).map(([id, ad]) => ({ id, ...ad }));
        setAllAds(adsList);
      } else {
        setAllAds([]);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const filteredAds = useMemo(() => {
    let results = [...allAds];

    if (queryParam) {
      const q = queryParam.toLowerCase();
      results = results.filter(
        (ad) =>
          ad.title?.toLowerCase().includes(q) ||
          ad.description?.toLowerCase().includes(q) ||
          ad.categoryName?.toLowerCase().includes(q) ||
          ad.subcategoryName?.toLowerCase().includes(q)
      );
    }

    if (locationParam) {
      results = results.filter((ad) => ad.location === locationParam);
    }

    if (categoryParam) {
      results = results.filter((ad) => ad.categoryId === categoryParam);
    }

    if (minPrice) {
      results = results.filter((ad) => Number(ad.price) >= Number(minPrice));
    }

    if (maxPrice) {
      results = results.filter((ad) => Number(ad.price) <= Number(maxPrice));
    }

    switch (sortBy) {
      case "newest":
        results.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        break;
      case "oldest":
        results.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
        break;
      case "price-low":
        results.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
        break;
      case "price-high":
        results.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
        break;
      default:
        break;
    }

    return results;
  }, [allAds, queryParam, locationParam, categoryParam, minPrice, maxPrice, sortBy]);

  const applyFilters = () => {
    const params = {};
    if (localQuery) params.q = localQuery;
    if (localLocation) params.location = localLocation;
    if (localCategory) params.category = localCategory;
    if (localMinPrice) params.minPrice = localMinPrice;
    if (localMaxPrice) params.maxPrice = localMaxPrice;
    if (localSort) params.sort = localSort;
    setSearchParams(params);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setLocalQuery("");
    setLocalLocation("");
    setLocalCategory("");
    setLocalMinPrice("");
    setLocalMaxPrice("");
    setLocalSort("newest");
    setSearchParams({});
    setShowFilters(false);
  };

  return (
    <div className="page-wrapper search-page">
      <div className="container">
        <div className="search-page-header">
          <h1>
            {queryParam ? `نتائج البحث عن "${queryParam}"` : "جميع الإعلانات"}
          </h1>
          <p>{filteredAds.length} إعلان</p>
        </div>

        <div className="search-layout">
          {/* Mobile Filter Toggle */}
          <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
            <FaSlidersH /> فلترة
          </button>

          {/* Filters Sidebar */}
          <aside className={`search-filters ${showFilters ? "show" : ""}`}>
            <div className="filters-header">
              <h3>فلترة النتائج</h3>
              <button className="close-filters" onClick={() => setShowFilters(false)}>
                <FaTimes />
              </button>
            </div>

            <div className="filter-group">
              <label>البحث</label>
              <div className="search-filter-input">
                <FaSearch />
                <input
                  type="text"
                  placeholder="ابحث..."
                  value={localQuery}
                  onChange={(e) => setLocalQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="filter-group">
              <label>الخانة</label>
              <select value={localCategory} onChange={(e) => setLocalCategory(e.target.value)}>
                <option value="">جميع الخانات</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>الموقع</label>
              <select value={localLocation} onChange={(e) => setLocalLocation(e.target.value)}>
                <option value="">كل مصر</option>
                {egyptLocations.map((loc) => (
                  <option key={loc.id} value={loc.id}>{loc.name}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>السعر</label>
              <div className="price-range">
                <input
                  type="number"
                  placeholder="من"
                  value={localMinPrice}
                  onChange={(e) => setLocalMinPrice(e.target.value)}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="إلى"
                  value={localMaxPrice}
                  onChange={(e) => setLocalMaxPrice(e.target.value)}
                />
              </div>
            </div>

            <div className="filter-group">
              <label>الترتيب</label>
              <select value={localSort} onChange={(e) => setLocalSort(e.target.value)}>
                <option value="newest">الأحدث</option>
                <option value="oldest">الأقدم</option>
                <option value="price-low">السعر: الأقل أولاً</option>
                <option value="price-high">السعر: الأعلى أولاً</option>
              </select>
            </div>

            <div className="filter-actions">
              <button className="btn btn-primary" onClick={applyFilters}>تطبيق</button>
              <button className="btn btn-outline" onClick={clearFilters}>مسح</button>
            </div>
          </aside>

          {/* Results */}
          <div className="search-results">
            {loading ? (
              <div className="spinner"></div>
            ) : filteredAds.length > 0 ? (
              <div className="ads-grid">
                {filteredAds.map((ad) => (
                  <AdCard key={ad.id} ad={ad} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <FaSearch className="empty-icon" />
                <h3>لم يتم العثور على نتائج</h3>
                <p>جرب تغيير كلمات البحث أو الفلاتر</p>
                <Link to="/" className="btn btn-accent">العودة للرئيسية</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
