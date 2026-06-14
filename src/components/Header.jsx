import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaMapMarkerAlt, FaChevronDown, FaPlus, FaUser, FaHeart, FaComments, FaBars, FaTimes } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { egyptLocations } from "../data/categories";
import "./Header.css";

export default function Header() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const locationRef = useRef(null);
  const userMenuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (locationRef.current && !locationRef.current.contains(e.target)) {
        setShowLocationDropdown(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}${selectedLocation ? `&location=${selectedLocation}` : ""}`);
    }
  };

  const handleLogout = async () => {
    await logout();
    setShowUserMenu(false);
    navigate("/");
  };

  const filteredLocations = egyptLocations.filter((loc) =>
    loc.name.includes(locationSearch)
  );

  const selectedLocationName = egyptLocations.find((l) => l.id === selectedLocation)?.name || "كل مصر";

  return (
    <header className="header">
      <div className="header-top">
        <div className="container header-top-inner">
          <Link to="/" className="logo">
            <span className="logo-text">لُقطة</span>
          </Link>

          <div className="search-section">
            <div className="location-selector" ref={locationRef}>
              <button
                className="location-btn"
                onClick={() => setShowLocationDropdown(!showLocationDropdown)}
              >
                <FaMapMarkerAlt />
                <span>{selectedLocationName}</span>
                <FaChevronDown className={`chevron ${showLocationDropdown ? "open" : ""}`} />
              </button>
              {showLocationDropdown && (
                <div className="location-dropdown">
                  <input
                    type="text"
                    placeholder="ابحث عن المنطقة..."
                    value={locationSearch}
                    onChange={(e) => setLocationSearch(e.target.value)}
                    className="location-search-input"
                    autoFocus
                  />
                  <div className="location-list">
                    <div
                      className={`location-item ${!selectedLocation ? "active" : ""}`}
                      onClick={() => {
                        setSelectedLocation("");
                        setShowLocationDropdown(false);
                      }}
                    >
                      كل مصر
                    </div>
                    {filteredLocations.map((loc) => (
                      <div
                        key={loc.id}
                        className={`location-item ${selectedLocation === loc.id ? "active" : ""}`}
                        onClick={() => {
                          setSelectedLocation(loc.id);
                          setShowLocationDropdown(false);
                          setLocationSearch("");
                        }}
                      >
                        {loc.name}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <form className="search-form" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="ابحث في لُقطة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              <button type="submit" className="search-btn">
                <FaSearch />
              </button>
            </form>
          </div>

          <div className="header-actions">
            {currentUser ? (
              <>
                <Link to="/favorites" className="action-icon" title="المفضلة">
                  <FaHeart />
                </Link>
                <Link to="/chat" className="action-icon" title="المحادثات">
                  <FaComments />
                </Link>
                <div className="user-menu-wrapper" ref={userMenuRef}>
                  <button
                    className="user-btn"
                    onClick={() => setShowUserMenu(!showUserMenu)}
                  >
                    {currentUser.photoURL ? (
                      <img src={currentUser.photoURL} alt="" className="user-avatar" />
                    ) : (
                      <FaUser />
                    )}
                    <span className="user-name">{currentUser.displayName || "حسابي"}</span>
                    <FaChevronDown />
                  </button>
                  {showUserMenu && (
                    <div className="user-dropdown">
                      <Link to="/profile" className="dropdown-item" onClick={() => setShowUserMenu(false)}>
                        حسابي
                      </Link>
                      <Link to="/my-ads" className="dropdown-item" onClick={() => setShowUserMenu(false)}>
                        إعلاناتي
                      </Link>
                      <Link to="/favorites" className="dropdown-item" onClick={() => setShowUserMenu(false)}>
                        المفضلة
                      </Link>
                      <Link to="/settings" className="dropdown-item" onClick={() => setShowUserMenu(false)}>
                        الإعدادات
                      </Link>
                      <button className="dropdown-item logout-btn" onClick={handleLogout}>
                        تسجيل خروج
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link to="/login" className="btn btn-outline login-btn">
                <FaUser />
                <span>تسجيل الدخول</span>
              </Link>
            )}

            <Link to="/post-ad" className="btn btn-sell">
              <FaPlus />
              <span>أضف إعلانك</span>
            </Link>

            <button className="mobile-menu-btn" onClick={() => setShowMobileMenu(!showMobileMenu)}>
              {showMobileMenu ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {showMobileMenu && (
        <div className="mobile-menu">
          <div className="container">
            <form className="mobile-search-form" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="ابحث في لُقطة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit"><FaSearch /></button>
            </form>
            <nav className="mobile-nav">
              {currentUser ? (
                <>
                  <Link to="/profile" onClick={() => setShowMobileMenu(false)}>حسابي</Link>
                  <Link to="/my-ads" onClick={() => setShowMobileMenu(false)}>إعلاناتي</Link>
                  <Link to="/favorites" onClick={() => setShowMobileMenu(false)}>المفضلة</Link>
                  <Link to="/chat" onClick={() => setShowMobileMenu(false)}>المحادثات</Link>
                  <Link to="/post-ad" onClick={() => setShowMobileMenu(false)}>أضف إعلانك</Link>
                  <button onClick={() => { handleLogout(); setShowMobileMenu(false); }}>تسجيل خروج</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setShowMobileMenu(false)}>تسجيل الدخول</Link>
                  <Link to="/register" onClick={() => setShowMobileMenu(false)}>إنشاء حساب</Link>
                  <Link to="/post-ad" onClick={() => setShowMobileMenu(false)}>أضف إعلانك</Link>
                </>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
