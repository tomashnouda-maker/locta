import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ref, onValue, get } from "firebase/database";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import AdCard from "../components/AdCard";
import { FaHeart } from "react-icons/fa";
import "./Favorites.css";

export default function Favorites() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [favAds, setFavAds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
      return;
    }

    const favRef = ref(db, `favorites/${currentUser.uid}`);
    const unsubscribe = onValue(favRef, async (snapshot) => {
      const favIds = snapshot.val();
      if (favIds) {
        const adPromises = Object.keys(favIds).map(async (adId) => {
          const adSnap = await get(ref(db, `ads/${adId}`));
          if (adSnap.exists()) {
            return { id: adId, ...adSnap.val() };
          }
          return null;
        });
        const ads = (await Promise.all(adPromises)).filter(Boolean);
        setFavAds(ads);
      } else {
        setFavAds([]);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [currentUser, navigate]);

  if (!currentUser) return null;

  return (
    <div className="page-wrapper favorites-page">
      <div className="container">
        <div className="favorites-header">
          <h1><FaHeart className="fav-icon" /> المفضلة</h1>
          <p>{favAds.length} إعلان محفوظ</p>
        </div>

        {loading ? (
          <div className="spinner"></div>
        ) : favAds.length > 0 ? (
          <div className="ads-grid">
            {favAds.map((ad) => (
              <AdCard key={ad.id} ad={ad} isFavorite />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <FaHeart className="empty-icon" />
            <h3>لا توجد إعلانات في المفضلة</h3>
            <p>تصفح الإعلانات وأضف ما يعجبك للمفضلة</p>
            <Link to="/" className="btn btn-accent">تصفح الإعلانات</Link>
          </div>
        )}
      </div>
    </div>
  );
}
