import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CategoryPage from "./pages/CategoryPage";
import PostAd from "./pages/PostAd";
import AdDetail from "./pages/AdDetail";
import SearchResults from "./pages/SearchResults";
import Profile from "./pages/Profile";
import MyAds from "./pages/MyAds";
import Favorites from "./pages/Favorites";
import Chat from "./pages/Chat";

function AppContent() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/category/:categoryId" element={<CategoryPage />} />
        <Route path="/category/:categoryId/:subcategoryId" element={<CategoryPage />} />
        <Route path="/post-ad" element={<PostAd />} />
        <Route path="/ad/:adId" element={<AdDetail />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Profile />} />
        <Route path="/my-ads" element={<MyAds />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/chat" element={<Chat />} />
        {/* Static pages */}
        <Route path="/about" element={<StaticPage title="من نحن" />} />
        <Route path="/terms" element={<StaticPage title="الشروط والأحكام" />} />
        <Route path="/privacy" element={<StaticPage title="سياسة الخصوصية" />} />
        <Route path="/safety" element={<StaticPage title="نصائح الأمان" />} />
        <Route path="/contact" element={<StaticPage title="اتصل بنا" />} />
        <Route path="/faq" element={<StaticPage title="الأسئلة الشائعة" />} />
        <Route path="/how-to-sell" element={<StaticPage title="كيف تبيع" />} />
        <Route path="/how-to-buy" element={<StaticPage title="كيف تشتري" />} />
        <Route path="/sitemap" element={<StaticPage title="خريطة الموقع" />} />
        <Route path="/forgot-password" element={<StaticPage title="استعادة كلمة المرور" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

function StaticPage({ title }) {
  return (
    <div className="page-wrapper">
      <div className="container">
        <div style={{
          background: "var(--card-bg)",
          borderRadius: "var(--radius-lg)",
          padding: "48px 32px",
          boxShadow: "var(--shadow)",
          textAlign: "center",
          marginTop: "20px",
        }}>
          <h1 style={{ fontSize: "28px", fontWeight: 800, marginBottom: "16px" }}>{title}</h1>
          <p style={{ color: "var(--text-light)", fontSize: "16px", lineHeight: 1.8 }}>
            هذه الصفحة قيد الإنشاء. سيتم إضافة المحتوى قريباً.
          </p>
        </div>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="page-wrapper">
      <div className="container">
        <div style={{
          textAlign: "center",
          padding: "80px 20px",
        }}>
          <h1 style={{ fontSize: "72px", fontWeight: 800, color: "var(--accent)", marginBottom: "12px" }}>404</h1>
          <h2 style={{ fontSize: "24px", marginBottom: "8px" }}>الصفحة غير موجودة</h2>
          <p style={{ color: "var(--text-light)", marginBottom: "24px" }}>
            عذراً، الصفحة التي تبحث عنها غير موجودة
          </p>
          <a href="/" className="btn btn-accent">العودة للرئيسية</a>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
