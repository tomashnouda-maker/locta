import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ref, update, get } from "firebase/database";
import { updateProfile } from "firebase/auth";
import { db, auth } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { egyptLocations } from "../data/categories";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaCamera } from "react-icons/fa";
import "./Profile.css";

export default function Profile() {
  const { currentUser, fetchUserProfile } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    displayName: "",
    phone: "",
    location: "",
    bio: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!currentUser) {
      navigate("/login");
      return;
    }
    get(ref(db, `users/${currentUser.uid}`)).then((snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        setFormData({
          displayName: data.displayName || currentUser.displayName || "",
          phone: data.phone || "",
          location: data.location || "",
          bio: data.bio || "",
        });
      }
    });
  }, [currentUser, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await updateProfile(auth.currentUser, {
        displayName: formData.displayName,
      });
      await update(ref(db, `users/${currentUser.uid}`), {
        displayName: formData.displayName,
        phone: formData.phone,
        location: formData.location,
        bio: formData.bio,
      });
      await fetchUserProfile(currentUser.uid);
      setSuccess("تم تحديث الملف الشخصي بنجاح");
    } catch {
      setError("حدث خطأ أثناء التحديث");
    }
    setLoading(false);
  };

  if (!currentUser) return null;

  return (
    <div className="page-wrapper profile-page">
      <div className="container">
        <div className="profile-layout">
          <div className="profile-sidebar-card">
            <div className="profile-avatar-section">
              {currentUser.photoURL ? (
                <img src={currentUser.photoURL} alt="" className="profile-avatar" />
              ) : (
                <div className="profile-avatar-placeholder">
                  <FaUser />
                </div>
              )}
              <label className="avatar-upload-btn">
                <FaCamera />
                <input type="file" accept="image/*" hidden />
              </label>
            </div>
            <h3>{currentUser.displayName || "مستخدم لُقطة"}</h3>
            <p>{currentUser.email}</p>
          </div>

          <div className="profile-main">
            <h1>الملف الشخصي</h1>

            {success && <div className="alert success">{success}</div>}
            {error && <div className="alert error">{error}</div>}

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-group">
                <label><FaUser /> الاسم الكامل</label>
                <input
                  type="text"
                  name="displayName"
                  value={formData.displayName}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label><FaEnvelope /> البريد الإلكتروني</label>
                <input
                  type="email"
                  value={currentUser.email || ""}
                  className="form-input"
                  disabled
                />
              </div>

              <div className="form-group">
                <label><FaPhone /> رقم الهاتف</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="أدخل رقم هاتفك"
                />
              </div>

              <div className="form-group">
                <label><FaMapMarkerAlt /> الموقع</label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">اختر الموقع</option>
                  {egyptLocations.map((loc) => (
                    <option key={loc.id} value={loc.id}>{loc.name}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>نبذة عنك</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  className="form-textarea"
                  rows={3}
                  placeholder="اكتب نبذة قصيرة عنك..."
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "جاري الحفظ..." : "حفظ التغييرات"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
