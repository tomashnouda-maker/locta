import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ref, onValue, query, orderByChild, limitToLast } from "firebase/database";
import { db } from "../firebase";
import categories from "../data/categories";
import AdCard from "../components/AdCard";
import { FaArrowLeft, FaFire, FaShieldAlt, FaHandshake, FaRocket } from "react-icons/fa";
import "./Home.css";

export default function Home() {
  const [latestAds, setLatestAds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const adsRef = query(ref(db, "ads"), orderByChild("createdAt"), limitToLast(12));
    const unsubscribe = onValue(adsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const adsList = Object.entries(data)
          .map(([id, ad]) => ({ id, ...ad }))
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setLatestAds(adsList);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>بيع واشتري أي حاجة على <span className="highlight">لُقطة</span></h1>
            <p>أكبر موقع إعلانات مبوبة في مصر - آلاف الإعلانات الجديدة يومياً</p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">+١٠٠ ألف</span>
                <span className="stat-label">إعلان نشط</span>
              </div>
              <div className="stat">
                <span className="stat-number">+٥٠ ألف</span>
                <span className="stat-label">مستخدم</span>
              </div>
              <div className="stat">
                <span className="stat-number">+٤٠</span>
                <span className="stat-label">مدينة</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header">
            <h2>تصفح الخانات</h2>
            <p>اختر الخانة اللي تبحث فيها</p>
          </div>
          <div className="categories-grid">
            {categories.map((cat) => {
              const IconComp = cat.icon;
              return (
                <Link
                  key={cat.id}
                  to={`/category/${cat.id}`}
                  className="category-card"
                >
                  <div className="category-icon" style={{ background: cat.color }}>
                    <IconComp />
                  </div>
                  <span className="category-name">{cat.name}</span>
                  <span className="category-count">
                    {cat.subcategories.length} خانة فرعية
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Ads */}
      <section className="latest-ads-section">
        <div className="container">
          <div className="section-header">
            <h2><FaFire className="section-icon" /> أحدث الإعلانات</h2>
            <Link to="/search" className="see-all">
              عرض الكل <FaArrowLeft />
            </Link>
          </div>
          {loading ? (
            <div className="spinner"></div>
          ) : latestAds.length > 0 ? (
            <div className="ads-grid">
              {latestAds.map((ad) => (
                <AdCard key={ad.id} ad={ad} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>لا توجد إعلانات حالياً</p>
              <Link to="/post-ad" className="btn btn-accent">
                كن أول من يضيف إعلان!
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>ليه لُقطة؟</h2>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <FaRocket />
              </div>
              <h3>سريع وسهل</h3>
              <p>أضف إعلانك في أقل من دقيقة واوصل لآلاف المشترين</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FaShieldAlt />
              </div>
              <h3>آمن وموثوق</h3>
              <p>نظام تحقق من المستخدمين لحماية عمليات البيع والشراء</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FaHandshake />
              </div>
              <h3>مجاني ١٠٠٪</h3>
              <p>أضف إعلاناتك مجاناً بدون أي رسوم أو عمولات</p>
            </div>
          </div>
        </div>
      </section>

      {/* Download App CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>حمّل تطبيق لُقطة</h2>
            <p>تابع إعلاناتك وتواصل مع البائعين في أي وقت ومن أي مكان</p>
            <div className="cta-buttons">
              <button className="btn btn-accent">App Store</button>
              <button className="btn btn-accent">Google Play</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
