import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaGoogle, FaFacebook, FaUser, FaEnvelope, FaLock, FaPhone, FaEye, FaEyeSlash } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import "./Auth.css";

export default function Register() {
  const { signup, loginWithGoogle, loginWithFacebook } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    displayName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [agreed, setAgreed] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const { displayName, email, phone, password, confirmPassword } = formData;

    if (!displayName || !email || !password) {
      setError("يرجى ملء جميع الحقول المطلوبة");
      return;
    }
    if (password.length < 6) {
      setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }
    if (password !== confirmPassword) {
      setError("كلمة المرور غير متطابقة");
      return;
    }
    if (!agreed) {
      setError("يجب الموافقة على الشروط والأحكام");
      return;
    }

    setLoading(true);
    try {
      await signup(email, password, displayName, phone);
      navigate("/");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        setError("البريد الإلكتروني مستخدم بالفعل");
      } else if (err.code === "auth/weak-password") {
        setError("كلمة المرور ضعيفة جداً");
      } else {
        setError("حدث خطأ، يرجى المحاولة مرة أخرى");
      }
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle();
      navigate("/");
    } catch {
      setError("حدث خطأ أثناء التسجيل بـ Google");
    }
  };

  const handleFacebookLogin = async () => {
    try {
      await loginWithFacebook();
      navigate("/");
    } catch {
      setError("حدث خطأ أثناء التسجيل بـ Facebook");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <Link to="/" className="auth-logo">لُقطة</Link>
            <h1>إنشاء حساب جديد</h1>
            <p>انضم إلى مجتمع لُقطة اليوم!</p>
          </div>

          {error && <div className="auth-error">{error}</div>}

          <div className="social-auth">
            <button className="social-btn google" onClick={handleGoogleLogin}>
              <FaGoogle />
              <span>التسجيل بـ Google</span>
            </button>
            <button className="social-btn facebook" onClick={handleFacebookLogin}>
              <FaFacebook />
              <span>التسجيل بـ Facebook</span>
            </button>
          </div>

          <div className="auth-divider">
            <span>أو</span>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label>الاسم الكامل *</label>
              <div className="input-wrapper">
                <FaUser className="input-icon" />
                <input
                  type="text"
                  name="displayName"
                  placeholder="أدخل اسمك الكامل"
                  value={formData.displayName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>البريد الإلكتروني *</label>
              <div className="input-wrapper">
                <FaEnvelope className="input-icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>رقم الهاتف</label>
              <div className="input-wrapper">
                <FaPhone className="input-icon" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="أدخل رقم هاتفك"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>كلمة المرور *</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="كلمة المرور"
                    value={formData.password}
                    onChange={handleChange}
                  />
                  <button
                    type="button"
                    className="toggle-password"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
              </div>
              <div className="form-group">
                <label>تأكيد كلمة المرور *</label>
                <div className="input-wrapper">
                  <FaLock className="input-icon" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="أعد كلمة المرور"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <span>أوافق على <Link to="/terms">الشروط والأحكام</Link> و <Link to="/privacy">سياسة الخصوصية</Link></span>
              </label>
            </div>

            <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
              {loading ? "جاري إنشاء الحساب..." : "إنشاء حساب"}
            </button>
          </form>

          <p className="auth-switch">
            لديك حساب بالفعل؟ <Link to="/login">تسجيل الدخول</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
