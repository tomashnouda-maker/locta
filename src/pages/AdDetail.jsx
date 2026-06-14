import { useState, useEffect, useMemo } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ref, onValue, remove, set, get } from "firebase/database";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import {
  FaMapMarkerAlt,
  FaClock,
  FaPhone,
  FaHeart,
  FaRegHeart,
  FaShare,
  FaChevronLeft,
  FaChevronRight,
  FaFlag,
  FaUser,
  FaComments,
  FaTrash,
  FaWhatsapp,
} from "react-icons/fa";
import { formatTimeAgo } from "../utils/timeAgo";
import "./AdDetail.css";

export default function AdDetail() {
  const { adId } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [ad, setAd] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImage, setCurrentImage] = useState(0);
  const [isFav, setIsFav] = useState(false);
  const [showPhone, setShowPhone] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    const adRef = ref(db, `ads/${adId}`);
    const unsubscribe = onValue(adRef, (snapshot) => {
      if (snapshot.exists()) {
        setAd({ id: adId, ...snapshot.val() });
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, [adId]);

  useEffect(() => {
    if (currentUser && adId) {
      get(ref(db, `favorites/${currentUser.uid}/${adId}`)).then((snapshot) => {
        setIsFav(snapshot.exists());
      });
    }
  }, [currentUser, adId]);

  const toggleFav = async () => {
    if (!currentUser) return;
    if (isFav) {
      await remove(ref(db, `favorites/${currentUser.uid}/${adId}`));
    } else {
      await set(ref(db, `favorites/${currentUser.uid}/${adId}`), true);
    }
    setIsFav(!isFav);
  };

  const handleDelete = async () => {
    await remove(ref(db, `ads/${adId}`));
    navigate("/my-ads");
  };

  const timeDisplay = useMemo(() => formatTimeAgo(ad?.createdAt), [ad?.createdAt]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: ad.title,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("تم نسخ الرابط!");
    }
  };

  if (loading) return <div className="spinner"></div>;
  if (!ad) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="empty-state">
            <h2>الإعلان غير موجود</h2>
            <Link to="/" className="btn btn-accent">العودة للرئيسية</Link>
          </div>
        </div>
      </div>
    );
  }

  const images = ad.images?.length > 0 ? ad.images : [`https://placehold.co/800x600/e8e8e8/999?text=${encodeURIComponent(ad.title)}`];
  const isOwner = currentUser?.uid === ad.userId;

  return (
    <div className="page-wrapper ad-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">الرئيسية</Link>
          <FaChevronLeft className="breadcrumb-sep" />
          <Link to={`/category/${ad.categoryId}`}>{ad.categoryName}</Link>
          <FaChevronLeft className="breadcrumb-sep" />
          <Link to={`/category/${ad.categoryId}/${ad.subcategoryId}`}>{ad.subcategoryName}</Link>
          <FaChevronLeft className="breadcrumb-sep" />
          <span>{ad.title}</span>
        </nav>

        <div className="ad-detail-layout">
          {/* Main Content */}
          <div className="ad-detail-main">
            {/* Image Gallery */}
            <div className="gallery">
              <div className="gallery-main">
                <img src={images[currentImage]} alt={ad.title} />
                {images.length > 1 && (
                  <>
                    <button
                      className="gallery-nav prev"
                      onClick={() => setCurrentImage((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
                    >
                      <FaChevronRight />
                    </button>
                    <button
                      className="gallery-nav next"
                      onClick={() => setCurrentImage((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
                    >
                      <FaChevronLeft />
                    </button>
                  </>
                )}
                <div className="gallery-counter">{currentImage + 1}/{images.length}</div>
              </div>
              {images.length > 1 && (
                <div className="gallery-thumbs">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      className={`gallery-thumb ${i === currentImage ? "active" : ""}`}
                      onClick={() => setCurrentImage(i)}
                    >
                      <img src={img} alt={`${i + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Ad Info */}
            <div className="ad-info-section">
              <div className="ad-info-header">
                <h1>{ad.title}</h1>
                <div className="ad-actions">
                  {currentUser && (
                    <button className="action-btn" onClick={toggleFav}>
                      {isFav ? <FaHeart className="fav-active" /> : <FaRegHeart />}
                    </button>
                  )}
                  <button className="action-btn" onClick={handleShare}>
                    <FaShare />
                  </button>
                  <button className="action-btn">
                    <FaFlag />
                  </button>
                </div>
              </div>

              <p className="ad-price-detail">
                {ad.price ? `${Number(ad.price).toLocaleString("ar-EG")} ج.م` : "السعر عند التواصل"}
                {ad.negotiable && <span className="negotiable-badge">قابل للتفاوض</span>}
              </p>

              <div className="ad-meta-detail">
                <span><FaMapMarkerAlt /> {ad.locationName || "مصر"}</span>
                <span><FaClock /> {timeDisplay}</span>
                {ad.condition && (
                  <span className="condition-badge">
                    {ad.condition === "new" ? "جديد" : "مستعمل"}
                  </span>
                )}
              </div>

              <div className="ad-description">
                <h3>الوصف</h3>
                <p>{ad.description || "لا يوجد وصف"}</p>
              </div>
            </div>

            {/* Owner Actions */}
            {isOwner && (
              <div className="owner-actions">
                <button
                  className="btn btn-outline delete-btn"
                  onClick={() => setShowDeleteConfirm(true)}
                >
                  <FaTrash /> حذف الإعلان
                </button>
              </div>
            )}

            {showDeleteConfirm && (
              <div className="delete-modal-overlay">
                <div className="delete-modal">
                  <h3>هل أنت متأكد من حذف هذا الإعلان؟</h3>
                  <div className="delete-modal-btns">
                    <button className="btn btn-primary" onClick={handleDelete}>نعم، احذف</button>
                    <button className="btn btn-outline" onClick={() => setShowDeleteConfirm(false)}>إلغاء</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="ad-detail-sidebar">
            {/* Seller Info */}
            <div className="seller-card">
              <div className="seller-header">
                {ad.userPhoto ? (
                  <img src={ad.userPhoto} alt="" className="seller-avatar" />
                ) : (
                  <div className="seller-avatar-placeholder">
                    <FaUser />
                  </div>
                )}
                <div>
                  <h4>{ad.userName || "مستخدم لُقطة"}</h4>
                  <span className="member-since">عضو منذ {new Date(ad.createdAt).getFullYear()}</span>
                </div>
              </div>

              {!isOwner && (
                <div className="seller-actions">
                  <button className="btn btn-primary seller-action-btn" onClick={() => setShowPhone(!showPhone)}>
                    <FaPhone />
                    {showPhone ? (ad.contactPhone || "غير متوفر") : "اظهر رقم التليفون"}
                  </button>
                  <a
                    href={`https://wa.me/${ad.contactPhone?.replace(/[^0-9]/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline seller-action-btn whatsapp-btn"
                  >
                    <FaWhatsapp /> واتساب
                  </a>
                  <Link to="/chat" className="btn btn-outline seller-action-btn">
                    <FaComments /> محادثة
                  </Link>
                </div>
              )}
            </div>

            {/* Safety Tips */}
            <div className="safety-card">
              <h4>نصائح الأمان</h4>
              <ul>
                <li>قابل البائع في مكان عام</li>
                <li>تفحص المنتج قبل الشراء</li>
                <li>لا تدفع مقدماً أبداً</li>
                <li>احذر من العروض غير الواقعية</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
