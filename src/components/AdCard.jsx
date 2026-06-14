import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import { useState, useMemo } from "react";
import { ref, set, remove } from "firebase/database";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { formatTimeAgo } from "../utils/timeAgo";
import "./AdCard.css";

export default function AdCard({ ad, isFavorite = false }) {
  const { currentUser } = useAuth();
  const [fav, setFav] = useState(isFavorite);

  const toggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!currentUser) return;

    if (fav) {
      await remove(ref(db, `favorites/${currentUser.uid}/${ad.id}`));
    } else {
      await set(ref(db, `favorites/${currentUser.uid}/${ad.id}`), true);
    }
    setFav(!fav);
  };

  const timeDisplay = useMemo(() => formatTimeAgo(ad.createdAt), [ad.createdAt]);

  const placeholderImg = `https://placehold.co/400x300/e8e8e8/999?text=${encodeURIComponent(ad.title || "إعلان")}`;

  return (
    <Link to={`/ad/${ad.id}`} className="ad-card">
      <div className="ad-card-image">
        <img
          src={ad.images?.[0] || placeholderImg}
          alt={ad.title}
          onError={(e) => { e.target.src = placeholderImg; }}
        />
        {ad.featured && <span className="ad-badge featured">مميز</span>}
        {currentUser && (
          <button className="fav-btn" onClick={toggleFavorite}>
            {fav ? <FaHeart className="fav-active" /> : <FaRegHeart />}
          </button>
        )}
      </div>
      <div className="ad-card-body">
        <h3 className="ad-card-title">{ad.title}</h3>
        <p className="ad-card-price">
          {ad.price ? `${Number(ad.price).toLocaleString("ar-EG")} ج.م` : "السعر عند التواصل"}
        </p>
        <div className="ad-card-meta">
          <span className="ad-location">
            <FaMapMarkerAlt />
            {ad.locationName || "مصر"}
          </span>
          <span className="ad-time">
            <FaClock />
            {timeDisplay}
          </span>
        </div>
      </div>
    </Link>
  );
}
