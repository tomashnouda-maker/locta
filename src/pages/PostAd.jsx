import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ref, push, set, serverTimestamp } from "firebase/database";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import categories, { egyptLocations } from "../data/categories";
import { FaCamera, FaTimes, FaChevronLeft } from "react-icons/fa";
import "./PostAd.css";

export default function PostAd() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    categoryId: "",
    subcategoryId: "",
    title: "",
    description: "",
    price: "",
    negotiable: false,
    condition: "used",
    location: "",
    contactPhone: "",
    images: [],
    imageUrls: [],
  });

  const selectedCategory = categories.find((c) => c.id === formData.categoryId);
  const selectedSubcategory = selectedCategory?.subcategories?.find(
    (s) => s.id === formData.subcategoryId
  );

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    if (formData.imageUrls.length + files.length > 8) {
      setError("الحد الأقصى 8 صور");
      return;
    }

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setFormData((prev) => ({
          ...prev,
          imageUrls: [...prev.imageUrls, ev.target.result],
        }));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, i) => i !== index),
    }));
  };

  const handleCategorySelect = (catId) => {
    setFormData({ ...formData, categoryId: catId, subcategoryId: "" });
    setStep(2);
  };

  const handleSubcategorySelect = (subId) => {
    setFormData({ ...formData, subcategoryId: subId });
    setStep(3);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!currentUser) {
      navigate("/login");
      return;
    }

    if (!formData.title || !formData.categoryId || !formData.subcategoryId) {
      setError("يرجى ملء جميع الحقول المطلوبة");
      return;
    }

    setLoading(true);
    try {
      const locationName = egyptLocations.find((l) => l.id === formData.location)?.name || "";
      const adRef = push(ref(db, "ads"));
      await set(adRef, {
        title: formData.title,
        description: formData.description,
        price: formData.price || 0,
        negotiable: formData.negotiable,
        condition: formData.condition,
        categoryId: formData.categoryId,
        subcategoryId: formData.subcategoryId,
        categoryName: selectedCategory?.name || "",
        subcategoryName: selectedSubcategory?.name || "",
        location: formData.location,
        locationName,
        contactPhone: formData.contactPhone,
        images: formData.imageUrls,
        userId: currentUser.uid,
        userName: currentUser.displayName || "",
        userPhoto: currentUser.photoURL || "",
        createdAt: serverTimestamp(),
        featured: false,
        status: "active",
      });
      navigate(`/ad/${adRef.key}`);
    } catch {
      setError("حدث خطأ أثناء نشر الإعلان");
    }
    setLoading(false);
  };

  if (!currentUser) {
    return (
      <div className="page-wrapper">
        <div className="container">
          <div className="auth-required">
            <h2>يجب تسجيل الدخول أولاً</h2>
            <p>لإضافة إعلان، يرجى تسجيل الدخول أو إنشاء حساب جديد</p>
            <div className="auth-required-btns">
              <Link to="/login" className="btn btn-primary">تسجيل الدخول</Link>
              <Link to="/register" className="btn btn-outline">إنشاء حساب</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper post-ad-page">
      <div className="container">
        <div className="post-ad-header">
          <h1>أضف إعلانك</h1>
          <div className="steps-indicator">
            <div className={`step-dot ${step >= 1 ? "active" : ""}`}>١</div>
            <div className="step-line"></div>
            <div className={`step-dot ${step >= 2 ? "active" : ""}`}>٢</div>
            <div className="step-line"></div>
            <div className={`step-dot ${step >= 3 ? "active" : ""}`}>٣</div>
          </div>
        </div>

        {error && <div className="auth-error">{error}</div>}

        {/* Step 1: Choose Category */}
        {step === 1 && (
          <div className="step-content">
            <h2>اختر الخانة الرئيسية</h2>
            <div className="category-select-grid">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.id}
                    className={`category-select-card ${formData.categoryId === cat.id ? "selected" : ""}`}
                    onClick={() => handleCategorySelect(cat.id)}
                  >
                    <div className="cat-select-icon" style={{ background: cat.color }}>
                      <Icon />
                    </div>
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 2: Choose Subcategory */}
        {step === 2 && selectedCategory && (
          <div className="step-content">
            <button className="back-btn" onClick={() => setStep(1)}>
              <FaChevronLeft /> الرجوع
            </button>
            <h2>اختر الخانة الفرعية في {selectedCategory.name}</h2>
            <div className="subcategory-select-grid">
              {selectedCategory.subcategories.map((sub) => (
                <button
                  key={sub.id}
                  className={`subcategory-select-card ${formData.subcategoryId === sub.id ? "selected" : ""}`}
                  onClick={() => handleSubcategorySelect(sub.id)}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Ad Details */}
        {step === 3 && (
          <div className="step-content">
            <button className="back-btn" onClick={() => setStep(2)}>
              <FaChevronLeft /> الرجوع
            </button>
            <h2>تفاصيل الإعلان</h2>
            <p className="step-subtitle">
              {selectedCategory?.name} &gt; {selectedSubcategory?.name}
            </p>

            <form onSubmit={handleSubmit} className="ad-form">
              {/* Images */}
              <div className="form-section">
                <h3>الصور (حتى 8 صور)</h3>
                <div className="image-upload-area">
                  {formData.imageUrls.map((url, i) => (
                    <div key={i} className="image-preview">
                      <img src={url} alt={`صورة ${i + 1}`} />
                      <button type="button" className="remove-img" onClick={() => removeImage(i)}>
                        <FaTimes />
                      </button>
                    </div>
                  ))}
                  {formData.imageUrls.length < 8 && (
                    <label className="image-upload-btn">
                      <FaCamera />
                      <span>إضافة صورة</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        hidden
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Title */}
              <div className="form-section">
                <label>عنوان الإعلان *</label>
                <input
                  type="text"
                  name="title"
                  placeholder="اكتب عنوان واضح ومختصر لإعلانك"
                  value={formData.title}
                  onChange={handleChange}
                  className="form-input"
                  maxLength={100}
                />
                <span className="char-count">{formData.title.length}/100</span>
              </div>

              {/* Description */}
              <div className="form-section">
                <label>وصف الإعلان *</label>
                <textarea
                  name="description"
                  placeholder="اكتب وصف تفصيلي لإعلانك..."
                  value={formData.description}
                  onChange={handleChange}
                  className="form-textarea"
                  rows={5}
                  maxLength={2000}
                />
                <span className="char-count">{formData.description.length}/2000</span>
              </div>

              {/* Price */}
              <div className="form-row-group">
                <div className="form-section">
                  <label>السعر (ج.م)</label>
                  <input
                    type="number"
                    name="price"
                    placeholder="أدخل السعر"
                    value={formData.price}
                    onChange={handleChange}
                    className="form-input"
                    min={0}
                  />
                </div>
                <div className="form-section checkbox-inline">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="negotiable"
                      checked={formData.negotiable}
                      onChange={handleChange}
                    />
                    <span>قابل للتفاوض</span>
                  </label>
                </div>
              </div>

              {/* Condition */}
              <div className="form-section">
                <label>الحالة</label>
                <div className="condition-options">
                  <label className={`condition-option ${formData.condition === "new" ? "active" : ""}`}>
                    <input
                      type="radio"
                      name="condition"
                      value="new"
                      checked={formData.condition === "new"}
                      onChange={handleChange}
                      hidden
                    />
                    جديد
                  </label>
                  <label className={`condition-option ${formData.condition === "used" ? "active" : ""}`}>
                    <input
                      type="radio"
                      name="condition"
                      value="used"
                      checked={formData.condition === "used"}
                      onChange={handleChange}
                      hidden
                    />
                    مستعمل
                  </label>
                </div>
              </div>

              {/* Location */}
              <div className="form-section">
                <label>الموقع *</label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="">اختر الموقع</option>
                  {egyptLocations.map((loc) => (
                    <option key={loc.id} value={loc.id}>{loc.name}</option>
                  ))}
                </select>
              </div>

              {/* Contact Phone */}
              <div className="form-section">
                <label>رقم التواصل</label>
                <input
                  type="tel"
                  name="contactPhone"
                  placeholder="رقم الهاتف للتواصل"
                  value={formData.contactPhone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary submit-ad-btn"
                disabled={loading}
              >
                {loading ? "جاري النشر..." : "نشر الإعلان"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
