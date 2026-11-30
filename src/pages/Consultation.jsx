import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { submitLead } from "../utils/submitLead";
import { navigateToThankYou } from "../utils/navigateToThankYou";
import "../styles/pages.css";

function Consultation() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      setError("Vui lòng nhập họ tên và số điện thoại.");
      return;
    }

    const normalizedPhone = form.phone.replace(/[\s()-]/g, "");
    if (!/^\+?[0-9]{9,12}$/.test(normalizedPhone)) {
      setError("Số điện thoại chưa hợp lệ. Vui lòng kiểm tra lại.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await submitLead("consultation", {
        name: form.name.trim(),
        phone: normalizedPhone,
      });
      navigateToThankYou("consultation", navigate);
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container consultation-page">
      <section className="consultation-intro">
        <span className="badge">Tư vấn VinFast VF 3</span>
        <h1>Đăng ký nhận tư vấn</h1>
        <p>
          Để lại thông tin để được tư vấn về phiên bản, màu xe, giá tham khảo,
          ưu đãi và lịch lái thử phù hợp.
        </p>
        <ul className="consultation-benefits">
          <li><CheckCircle2 size={18} /> Tìm hiểu phiên bản và màu xe VF 3</li>
          <li><CheckCircle2 size={18} /> Nhận thông tin giá và chương trình ưu đãi</li>
          <li><CheckCircle2 size={18} /> Được hỗ trợ sắp xếp lịch lái thử</li>
        </ul>
        <Link to="/vf3" className="consultation-back-link">
          <ArrowLeft size={16} />
          Xem lại thông tin VF 3
        </Link>
      </section>

      <section className="consultation-card">
        <h2>Thông tin liên hệ</h2>
        <p>Điền thông tin bên dưới để tiếp tục.</p>
        <form className="consultation-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="consultation-name">Họ và tên</label>
          <input
            id="consultation-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Ví dụ: Nguyễn Văn An"
            required
            maxLength={120}
            value={form.name}
            onChange={(event) => {
              setForm({ ...form, name: event.target.value });
              setError("");
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "consultation-error" : undefined}
          />

          <label htmlFor="consultation-phone">Số điện thoại</label>
          <input
            id="consultation-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Ví dụ: 09xx xxx xxx"
            required
            maxLength={16}
            value={form.phone}
            onChange={(event) => {
              setForm({ ...form, phone: event.target.value });
              setError("");
            }}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "consultation-error" : undefined}
          />

          {error && <p className="form-error" id="consultation-error" role="alert">{error}</p>}
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Đang gửi..." : "Gửi đăng ký"}
            <ArrowRight size={17} />
          </button>
        </form>
        <p className="consultation-privacy">
          Khi gửi, họ tên và số điện thoại sẽ được chuyển tới hộp thư tư vấn đã cấu hình.
        </p>
      </section>
    </div>
  );
}

export default Consultation;
