import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { submitLead } from "../utils/submitLead";
import { navigateToThankYou } from "../utils/navigateToThankYou";
import {
  ArrowRight,
  BatteryCharging,
  CalendarDays,
  CheckCircle2,
  CircleHelp,
  Disc3,
  Gauge,
  ShieldCheck,
  Snowflake,
} from "lucide-react";
import "../styles/pages.css";

const services = [
  {
    icon: CalendarDays,
    title: "Kiểm tra định kỳ",
    description: "Kiểm tra tổng quan theo lịch sử dụng và khuyến nghị trong tài liệu xe VF 3.",
    items: ["Tình trạng vận hành", "Đèn và cảnh báo", "Kiểm tra các hạng mục an toàn"],
  },
  {
    icon: BatteryCharging,
    title: "Pin và hệ thống điện",
    description: "Đánh giá cảnh báo pin, cổng sạc và các chức năng điện bởi người có chuyên môn.",
    items: ["Kiểm tra cảnh báo trên xe", "Quan sát cổng sạc", "Chẩn đoán theo quy trình phù hợp"],
  },
  {
    icon: Disc3,
    title: "Lốp và phanh",
    description: "Theo dõi các bộ phận chịu ảnh hưởng trực tiếp đến độ bám đường và khả năng dừng xe.",
    items: ["Tình trạng và áp suất lốp", "Độ mòn lốp", "Kiểm tra phanh"],
  },
  {
    icon: Snowflake,
    title: "Điều hòa và khoang cabin",
    description: "Kiểm tra khả năng làm mát, lọc gió và các tiện nghi thường dùng trong cabin.",
    items: ["Hiệu quả làm mát", "Lọc gió cabin", "Vệ sinh khu vực nội thất"],
  },
];

const steps = [
  { number: "01", title: "Gửi yêu cầu", description: "Chọn hạng mục và thời gian mong muốn trong biểu mẫu." },
  { number: "02", title: "Xác nhận lịch", description: "Trao đổi tình trạng xe và thống nhất thời gian tiếp nhận phù hợp." },
  { number: "03", title: "Kiểm tra VF 3", description: "Xe được kiểm tra theo hạng mục đã thống nhất trước khi thực hiện dịch vụ." },
];

const faqs = [
  {
    question: "Khi nào nên đưa VF 3 đi kiểm tra?",
    answer: "Theo dõi lịch bảo dưỡng trong tài liệu xe và các nhắc nhở trên xe. Nếu xuất hiện cảnh báo, tiếng động hoặc cảm giác vận hành bất thường, hãy liên hệ nơi tiếp nhận để được hướng dẫn kiểm tra.",
  },
  {
    question: "Có thể yêu cầu kiểm tra riêng pin và cổng sạc không?",
    answer: "Có thể chọn hạng mục pin và hệ thống điện trong biểu mẫu. Phần kiểm tra chuyên môn cần được thực hiện bởi kỹ thuật viên có thiết bị và quy trình phù hợp; không tự tháo mở pin hoặc bộ phận điện áp cao.",
  },
  {
    question: "Ngày chọn trong biểu mẫu có phải lịch đã xác nhận không?",
    answer: "Ngày bạn chọn là thời gian mong muốn. Lịch tiếp nhận chính thức cần được xác nhận sau khi trao đổi với nơi cung cấp dịch vụ.",
  },
];

function Maintenance() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Kiểm tra định kỳ",
    date: "",
    note: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      setError("Vui lòng nhập họ tên và số điện thoại.");
      return;
    }

    const phone = form.phone.replace(/[\s()-]/g, "");
    if (!/^\+?[0-9]{9,12}$/.test(phone)) {
      setError("Số điện thoại chưa hợp lệ. Vui lòng kiểm tra lại.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await submitLead("maintenance", {
        name: form.name.trim(),
        phone,
        service: form.service,
        preferredDate: form.date,
        note: form.note.trim(),
      });
      navigateToThankYou("maintenance", navigate);
    } catch (submissionError) {
      setError(submissionError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container maintenance-page">
      <section className="maintenance-hero">
        <div className="maintenance-hero-copy">
          <span className="badge">Chăm sóc VinFast VF 3</span>
          <h1>Bảo dưỡng đúng cách, an tâm trên mọi hành trình</h1>
          <p>
            Chọn hạng mục kiểm tra phù hợp cho xe điện VF 3: từ lốp, phanh,
            điều hòa đến pin và hệ thống điện.
          </p>
          <div className="maintenance-hero-actions">
            <a className="btn btn-primary" href="#dat-lich-vf3">
              Đặt lịch kiểm tra <ArrowRight size={16} />
            </a>
            <a className="btn btn-outline" href="#dich-vu-vf3">Xem dịch vụ</a>
          </div>
          <div className="maintenance-trust-row">
            <span><CheckCircle2 size={16} /> Nội dung dành cho xe điện</span>
            <span><ShieldCheck size={16} /> Ưu tiên an toàn hệ thống điện</span>
          </div>
        </div>
        <div className="maintenance-hero-visual">
          <img src="/vf3/vf3-vang.webp" alt="VinFast VF 3 màu vàng" />
          <div className="maintenance-visual-caption">
            <Gauge size={18} />
            <span><strong>VinFast VF 3</strong><small>Chăm sóc theo nhu cầu sử dụng</small></span>
          </div>
        </div>
      </section>

      <section id="dich-vu-vf3" className="maintenance-services-section">
        <div className="maintenance-section-heading">
          <span className="badge">Danh mục dịch vụ</span>
          <h2>Các hạng mục dành cho VF 3</h2>
          <p>Chọn hạng mục phù hợp; phạm vi kiểm tra thực tế sẽ được trao đổi khi tiếp nhận xe.</p>
        </div>
        <div className="maintenance-services-grid">
          {services.map(({ icon: Icon, title, description, items }) => (
            <article className="maintenance-service-card" key={title}>
              <span className="maintenance-service-icon"><Icon size={22} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              <a href="#dat-lich-vf3" onClick={() => setForm((current) => ({ ...current, service: title }))}>
                Chọn hạng mục <ArrowRight size={15} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="maintenance-process-section">
        <div className="maintenance-section-heading">
          <span className="badge">Quy trình tiếp nhận</span>
          <h2>Đặt lịch đơn giản, nắm rõ từng bước</h2>
        </div>
        <div className="maintenance-steps-grid">
          {steps.map((step) => (
            <article className="maintenance-step" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="dat-lich-vf3" className="maintenance-booking-section">
        <div className="maintenance-booking-copy">
          <span className="badge badge-light">Đặt lịch dịch vụ</span>
          <h2>Để lại thông tin về chiếc VF 3 của bạn</h2>
          <p>Chọn hạng mục và thời gian mong muốn. Ngày hẹn sẽ được xác nhận sau khi tiếp nhận yêu cầu.</p>
          <div className="maintenance-booking-note">
            <ShieldCheck size={19} />
            <span>Không tự tháo mở pin hoặc các bộ phận điện áp cao. Nếu xe có cảnh báo an toàn, hãy làm theo sách hướng dẫn và liên hệ kỹ thuật viên.</span>
          </div>
        </div>

        <form className="maintenance-form" onSubmit={handleSubmit} noValidate>
          <h3>Thông tin đặt lịch</h3>
          <label htmlFor="service-name">Họ và tên</label>
          <input
            id="service-name"
            type="text"
            autoComplete="name"
            placeholder="Nhập họ và tên"
            required
            value={form.name}
            onChange={(event) => { setForm({ ...form, name: event.target.value }); setError(""); }}
          />
          <label htmlFor="service-phone">Số điện thoại</label>
          <input
            id="service-phone"
            type="tel"
            autoComplete="tel"
            placeholder="Nhập số điện thoại"
            required
            value={form.phone}
            onChange={(event) => { setForm({ ...form, phone: event.target.value }); setError(""); }}
          />
          <div className="maintenance-form-row">
            <div>
              <label htmlFor="service-type">Hạng mục cần kiểm tra</label>
              <select
                id="service-type"
                value={form.service}
                onChange={(event) => setForm({ ...form, service: event.target.value })}
              >
                {services.map((service) => <option key={service.title}>{service.title}</option>)}
                <option>Kiểm tra tổng quát VF 3</option>
              </select>
            </div>
            <div>
              <label htmlFor="service-date">Ngày mong muốn</label>
              <input
                id="service-date"
                type="date"
                value={form.date}
                onChange={(event) => setForm({ ...form, date: event.target.value })}
              />
            </div>
          </div>
          <label htmlFor="service-note">Mô tả tình trạng xe (không bắt buộc)</label>
          <textarea
            id="service-note"
            rows="3"
            placeholder="Ví dụ: cảnh báo trên màn hình, tiếng động bất thường..."
            value={form.note}
            onChange={(event) => setForm({ ...form, note: event.target.value })}
          />
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Đang gửi..." : "Gửi yêu cầu đặt lịch"} <ArrowRight size={16} />
          </button>
          <p className="maintenance-form-footnote">Ngày bạn chọn là thời gian mong muốn, chưa phải lịch hẹn xác nhận. Thông tin đăng ký sẽ được gửi tới hộp thư bảo dưỡng đã cấu hình.</p>
        </form>
      </section>

      <section className="maintenance-faq-section">
        <div className="maintenance-section-heading">
          <span className="badge">Hỏi đáp</span>
          <h2>Câu hỏi về bảo dưỡng VF 3</h2>
        </div>
        <div className="maintenance-faq-list">
          {faqs.map(({ question, answer }) => (
            <details className="maintenance-faq-item" key={question}>
              <summary><CircleHelp size={18} />{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="maintenance-bottom-cta">
        <div>
          <span className="badge badge-light">Hỗ trợ VF 3</span>
          <h2>Cần tìm hiểu thêm về xe?</h2>
          <p>Xem bảng giá tham khảo, màu xe và thông số VF 3 trước khi đặt lịch.</p>
        </div>
        <Link className="btn btn-white" to="/vf3">Xem thông tin VF 3 <ArrowRight size={16} /></Link>
      </section>
    </div>
  );
}

export default Maintenance;
