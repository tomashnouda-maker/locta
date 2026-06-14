import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ref, onValue, query, orderByChild, equalTo } from "firebase/database";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import AdCard from "../components/AdCard";
import { FaPlus } from "react-icons/fa";
import "./MyAds.css";

export default function MyAds() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    const adsRef = query(ref(db, "ads"), orderByChild("userId"), equalTo(currentUser.uid));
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
  }, [currentUser, navigate]);

  const filteredAds = filter === "all"
    ? ads
    : ads.filter((ad) => ad.status === filter);

  if (!currentUser) return null;

  return (
    <div className="page-wrapper my-ads-page">
      <div className="container">
        <div className="my-ads-header">
          <div>
            <h1>إعلاناتي</h1>
            <p>{ads.length} إعلان</p>
          </div>
          <Link to="/post-ad" className="btn btn-primary">
            <FaPlus /> إضافة إعلان جديد
          </Link>
        </div>

        <div className="my-ads-filters">
          <button
            className={`filter-tab ${filter === "all" ? "active" : ""}`}
            onClick={() => setFilter("all")}
          >
            الكل ({ads.length})
          </button>
          <button
            className={`filter-tab ${filter === "active" ? "active" : ""}`}
            onClick={() => setFilter("active")}
          >
            نشط ({ads.filter((a) => a.status === "active").length})
          </button>
          <button
            className={`filter-tab ${filter === "sold" ? "active" : ""}`}
            onClick={() => setFilter("sold")}
          >
            تم البيع ({ads.filter((a) => a.status === "sold").length})
          </button>
        </div>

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
            <h3>لا توجد إعلانات</h3>
            <p>ابدأ بإضافة إعلانك الأول!</p>
            <Link to="/post-ad" className="btn btn-accent">
              <FaPlus /> أضف إعلان
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
