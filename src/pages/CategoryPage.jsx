import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ref, onValue, query, orderByChild, equalTo } from "firebase/database";
import { db } from "../firebase";
import categories from "../data/categories";
import AdCard from "../components/AdCard";
import { FaChevronLeft, FaArrowRight } from "react-icons/fa";
import "./CategoryPage.css";

export default function CategoryPage() {
  const { categoryId, subcategoryId } = useParams();
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  const category = categories.find((c) => c.id === categoryId);
  const subcategory = subcategoryId
    ? category?.subcategories?.find((s) => s.id === subcategoryId)
    : null;

  useEffect(() => {
    const adsRef = subcategoryId
      ? query(ref(db, "ads"), orderByChild("subcategoryId"), equalTo(subcategoryId))
      : query(ref(db, "ads"), orderByChild("categoryId"), equalTo(categoryId));

    const unsubscribe = onValue(adsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const adsList = Object.entries(data)
          .map(([id, ad]) => ({ id, ...ad }))
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setAds(adsList);
      } else {
        setAds([]);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [categoryId, subcategoryId]);

  if (!category) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <h2>الخانة غير موجودة</h2>
            <Link to="/" className="btn btn-accent">العودة للرئيسية</Link>
          </div>
        </div>
      </div>
    );
  }

  const IconComp = category.icon;

  return (
    <div className="page-wrapper category-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">الرئيسية</Link>
          <FaChevronLeft className="breadcrumb-sep" />
          {subcategory ? (
            <>
              <Link to={`/category/${categoryId}`}>{category.name}</Link>
              <FaChevronLeft className="breadcrumb-sep" />
              <span>{subcategory.name}</span>
            </>
          ) : (
            <span>{category.name}</span>
          )}
        </nav>

        {/* Category Header */}
        <div className="category-header">
          <div className="category-header-icon" style={{ background: category.color }}>
            <IconComp />
          </div>
          <div>
            <h1>{subcategory ? subcategory.name : category.name}</h1>
            <p>
              {ads.length > 0
                ? `${ads.length} إعلان متاح`
                : "لا توجد إعلانات حالياً"}
            </p>
          </div>
        </div>

        {/* Subcategories */}
        {!subcategoryId && (
          <div className="subcategories-section">
            <h2>الخانات الفرعية</h2>
            <div className="subcategories-grid">
              {category.subcategories.map((sub) => (
                <Link
                  key={sub.id}
                  to={`/category/${categoryId}/${sub.id}`}
                  className="subcategory-card"
                >
                  <span>{sub.name}</span>
                  <FaArrowRight className="sub-arrow" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Ads Grid */}
        <div className="category-ads-section">
          <h2>الإعلانات {subcategory ? `في ${subcategory.name}` : `في ${category.name}`}</h2>
          {loading ? (
            <div className="spinner"></div>
          ) : ads.length > 0 ? (
            <div className="ads-grid">
              {ads.map((ad) => (
                <AdCard key={ad.id} ad={ad} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>لا توجد إعلانات في هذا القسم حالياً</p>
              <Link to="/post-ad" className="btn btn-accent">
                كن أول من يضيف إعلان!
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
