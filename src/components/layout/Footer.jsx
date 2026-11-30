import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Check, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { navigation } from "../../data/navigation";
import { submitLead } from "../../utils/submitLead";

import "../../styles/footer.css";

function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubscribe = async (e) => {
    e.preventDefault();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setSubscribed(false);
      setSubmitError("Vui lòng nhập địa chỉ email hợp lệ.");
      return;
    }

    setSubmitting(true);
    setSubmitError("");
    try {
      await submitLead("newsletter", { email: email.trim() });
      setSubscribed(true);
      setEmail("");
    } catch (error) {
      setSubscribed(false);
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">VINFAST<span>GO</span></div>
          <p>
            Hệ sinh thái xe điện VinFast VF3 — nhỏ gọn mỗi ngày, tự do muốn nơi.
            Cập nhật trạm sạc, bảo dưỡng và ưu đãi mới nhất.
          </p>
          <Link to="/dang-ky-tu-van" className="footer-cta">
            Đăng ký nhận tư vấn
            <ArrowUpRight size={16} />
          </Link>

          <form className="footer-subscribe" onSubmit={handleSubscribe} noValidate>
            <label className="sr-only" htmlFor="footer-email">Email nhận tin</label>
            <div className="footer-input">
              <Mail size={17} />
              <input
                id="footer-email"
                type="email"
                placeholder="Email nhận tin mới"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setSubscribed(false);
                  setSubmitError("");
                }}
                required
              />
            </div>
            <button type="submit" aria-label="Đăng ký nhận tin" disabled={submitting}>
              <ArrowUpRight size={18} />
            </button>
          </form>
          {submitError && <p className="footer-error" role="alert">{submitError}</p>}
          {subscribed && (
            <p className="footer-success" role="status">
              <Check size={15} />
              Đã gửi đăng ký nhận tin thành công.
            </p>
          )}
        </div>

        <div>
          <h3>Khám phá</h3>
          <ul className="footer-links">
            {navigation.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Hỗ trợ khách hàng</h3>
          <ul className="footer-contact">
            <li>
              <a href="tel:1900232389">
                <Phone size={16} />
                <span>Hotline: 1900 23 23 89</span>
              </a>
            </li>
            <li>
              <MapPin size={16} />
              <span>63 tỉnh thành phủ sóng dịch vụ</span>
            </li>
            <li>
              <ShieldCheck size={16} />
              <span>Bảo hành xe điện chính hãng</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>Copyright © 2026 VinFast - Website do Nhóm 1 thực hiện</span>
        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={15} />
          Về đầu trang
        </button>
      </div>
    </footer>
  );
}

export default Footer;
