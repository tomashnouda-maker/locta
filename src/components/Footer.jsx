import { Link } from "react-router-dom";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-title">لُقطة</h3>
            <p className="footer-desc">
              أكبر موقع إعلانات مبوبة في مصر. بيع واشتري كل حاجة على لُقطة.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook"><FaFacebook /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="YouTube"><FaYoutube /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>خانات شائعة</h4>
            <ul>
              <li><Link to="/category/vehicles">سيارات</Link></li>
              <li><Link to="/category/properties">عقارات</Link></li>
              <li><Link to="/category/mobiles">موبايلات</Link></li>
              <li><Link to="/category/electronics">إلكترونيات</Link></li>
              <li><Link to="/category/jobs">وظائف</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>عن لُقطة</h4>
            <ul>
              <li><Link to="/about">من نحن</Link></li>
              <li><Link to="/terms">الشروط والأحكام</Link></li>
              <li><Link to="/privacy">سياسة الخصوصية</Link></li>
              <li><Link to="/safety">نصائح الأمان</Link></li>
              <li><Link to="/contact">اتصل بنا</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>مساعدة</h4>
            <ul>
              <li><Link to="/faq">الأسئلة الشائعة</Link></li>
              <li><Link to="/how-to-sell">كيف تبيع</Link></li>
              <li><Link to="/how-to-buy">كيف تشتري</Link></li>
              <li><Link to="/sitemap">خريطة الموقع</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} لُقطة - جميع الحقوق محفوظة</p>
          <p>صنع بكل حب في مصر</p>
        </div>
      </div>
    </footer>
  );
}
