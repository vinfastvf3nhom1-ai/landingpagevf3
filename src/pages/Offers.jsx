import { Link } from "react-router-dom";
import {
  BadgePercent,
  BatteryCharging,
  CircleDollarSign,
  Gift,
  Landmark,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import "../styles/pages.css";

const privileges = [
  {
    icon: BadgePercent,
    label: "Ưu đãi có điều kiện",
    title: "Giảm 3% khi chuyển đổi xe xăng",
    description:
      "Chương trình “Vì Tương Lai Xanh” lần 2 áp dụng cho khách hàng đủ điều kiện chuyển từ xe xăng sang ô tô điện VinFast.",
    footnote: "Đến hết 19/12/2026 · Ước tính tối đa 8,55 triệu đồng trên giá 285 triệu",
    tone: "mint",
  },
  {
    icon: BatteryCharging,
    label: "Quyền lợi sạc",
    title: "Miễn phí sạc tại V-Green",
    description:
      "Xe cá nhân đủ điều kiện được miễn phí tối đa 10 lần sạc mỗi tháng tại hệ thống trạm sạc V-Green.",
    footnote: "Theo chính sách hiện hành · đến hết 10/02/2029",
    tone: "mint",
  },
  {
    icon: CircleDollarSign,
    label: "Giải pháp tài chính",
    title: "Có thể vay đến 100% giá xe",
    description:
      "Chính sách “Mua xe 0 Đồng” hỗ trợ khoản vay lên tới 100% giá trị xe. Ngân hàng quyết định hạn mức theo hồ sơ.",
    footnote: "Thời hạn chương trình công bố đến 31/12/2026",
    tone: "gold",
  },
  {
    icon: Landmark,
    label: "Tư vấn trả góp",
    title: "So sánh phương án trả góp",
    description:
      "Yêu cầu bảng dự toán khoản vay, số tiền trả hàng tháng và các khoản phí trước khi chọn phương án.",
    footnote: "Lãi suất và điều kiện tùy ngân hàng, hồ sơ được duyệt",
    tone: "mint",
  },
  {
    icon: Gift,
    label: "Quà tặng đại lý",
    title: "Kiểm tra quà tặng kèm xe",
    description:
      "Phụ kiện hoặc dịch vụ tặng thêm có thể tùy chương trình riêng của đại lý và thời điểm ký hợp đồng.",
    footnote: "Xác nhận tên quà, giá trị và điều kiện trên báo giá",
    tone: "gold",
  },
  {
    icon: ShieldCheck,
    label: "Báo giá rõ ràng",
    title: "Nhận dự toán chi phí lăn bánh",
    description:
      "Đối chiếu giá xe, lệ phí đăng ký và các khoản liên quan theo địa phương để nắm tổng ngân sách dự kiến.",
    footnote: "Chi phí thực tế phụ thuộc địa phương và hồ sơ đăng ký",
    tone: "mint",
  },
];

const versions = [
  {
    name: "VinFast VF 3 Eco",
    price: "285.000.000 ₫",
    eligiblePrice: "276.450.000 ₫",
    features: [
      "Giá niêm yết tham khảo: 285 triệu đồng",
      "Ước tính còn 276,45 triệu nếu đủ điều kiện giảm 3%",
      "Có thể hỏi thêm phương án vay và chi phí lăn bánh",
    ],
  },
  {
    name: "VinFast VF 3 Plus",
    price: "296.000.000 ₫",
    eligiblePrice: "287.120.000 ₫",
    features: [
      "Giá niêm yết tham khảo: 296 triệu đồng",
      "Ước tính còn 287,12 triệu nếu đủ điều kiện giảm 3%",
      "Có thể hỏi thêm phương án vay và chi phí lăn bánh",
    ],
    featured: true,
  },
];

function Offers() {
  return (
    <main className="page-container offers-page">
      <section className="offers-hero">
        <div className="offers-hero-copy">
          <span className="offers-eyebrow">VINFAST VF 3 · QUYỀN LỢI SỞ HỮU XE</span>
          <h1>Khám phá ưu đãi và phương án phù hợp cho VF 3</h1>
          <p>
            Xem các quyền lợi về giá, sạc và tài chính; sau đó nhận báo giá theo
            phiên bản và điều kiện cụ thể của bạn.
          </p>
          <div className="offers-actions">
            <Link className="offers-button offers-button-primary" to="/dang-ky-tu-van">
              Nhận báo giá VF 3
            </Link>
            <Link className="offers-button offers-button-outline" to="/vf3">
              Xem thông tin xe
            </Link>
          </div>
          <small>Ưu đãi cần đối chiếu theo chính sách chính thức và ngày xuất hóa đơn.</small>
        </div>
        <div className="offers-hero-visual">
          <img src="/vf3/vf3-vang.webp" alt="Xe điện VinFast VF 3 màu vàng" />
          <div className="offers-hero-tag"><strong>VF 3</strong><span>Giá tham khảo từ 285 triệu đồng</span></div>
        </div>
      </section>

      <section className="offers-benefits-section offers-privileges">
        <div className="offers-section-heading offers-section-heading-left">
          <span className="offers-eyebrow">QUYỀN LỢI DÀNH CHO VF 3</span>
          <h2>Chi tiết 6 quyền lợi và hạng mục cần kiểm tra</h2>
          <p>Từ ưu đãi trực tiếp đến chi phí sử dụng và phương án tài chính.</p>
        </div>
        <div className="offers-benefit-grid">
          {privileges.map((item) => {
            const Icon = item.icon;
            return (
              <article className={`offers-benefit-card offers-benefit-${item.tone}`} key={item.title}>
                <div className="offers-card-topline">
                  <span className="offers-icon-box"><Icon size={21} strokeWidth={2.2} /></span>
                  <span className="offers-benefit-badge">{item.label}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="offers-benefit-highlight"><span aria-hidden="true">✓</span>{item.footnote}</div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="offers-price-section offers-ownership">
        <div className="offers-section-heading offers-section-heading-left">
          <span className="offers-eyebrow">BẢNG GIÁ THAM KHẢO</span>
          <h2>Chọn phiên bản VinFast VF 3</h2>
          <p>Giá dự kiến sau ưu đãi chỉ áp dụng nếu hồ sơ đủ điều kiện nhận mức giảm 3%.</p>
        </div>
        <div className="offers-price-grid">
          {versions.map((version) => (
            <article className={`offers-price-card ${version.featured ? "offers-price-card-featured" : ""}`} key={version.name}>
              {version.featured && <span className="offers-popular">PHIÊN BẢN PLUS</span>}
              <span className="offers-version-label">PHIÊN BẢN</span>
              <h3>{version.name}</h3>
              <p className="offers-price">{version.price}</p>
              <div className="offers-discount-price"><span>Giá ước tính nếu đủ điều kiện giảm 3%</span><strong>{version.eligiblePrice}</strong></div>
              <ul>{version.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
              <Link className="offers-price-cta" to="/dang-ky-tu-van">Nhận dự toán phiên bản này <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
        <p className="offers-disclaimer">Giá niêm yết là mức tham khảo trên website. Mức giảm 3% nêu trên dành cho khách đủ điều kiện theo chương trình chuyển đổi xe xăng; không mặc định áp dụng cho mọi khách hàng hay cộng dồn với chương trình khác. Giá lăn bánh cần báo riêng theo địa phương.</p>
      </section>

      <section className="offers-final-cta">
        <div className="offers-cta-copy">
          <span className="offers-eyebrow">NHẬN BÁO GIÁ VF 3</span>
          <h2>Kiểm tra ưu đãi và dự toán chi phí theo nhu cầu</h2>
          <p>Đăng ký tư vấn để trao đổi phiên bản, điều kiện khuyến mãi và dự toán lăn bánh. Quà tặng đại lý (nếu có) sẽ được xác nhận trong báo giá.</p>
          <div className="offers-cta-assurance"><MapPin size={18} /><span>Chi phí đăng ký có thể thay đổi theo tỉnh/thành và hồ sơ xe.</span></div>
        </div>
        <Link className="offers-button offers-button-primary" to="/dang-ky-tu-van">Đăng ký nhận báo giá <span aria-hidden="true">→</span></Link>
      </section>

      <section className="offers-faq-section">
        <div className="offers-section-heading"><span className="offers-eyebrow">CÂU HỎI THƯỜNG GẶP</span><h2>Thông tin cần biết trước khi đăng ký</h2></div>
        <details><summary>Mức giảm 3% VF 3 áp dụng cho tất cả khách hàng không?</summary><p>Không. Đây là ưu đãi trong chương trình chuyển đổi từ xe xăng sang xe điện, có điều kiện về đối tượng và hồ sơ. Mức giảm ước tính trên trang chỉ để tham khảo, cần xác nhận trước khi đặt mua.</p></details>
        <details><summary>VF 3 được miễn phí sạc như thế nào?</summary><p>Chính sách công bố áp dụng tối đa 10 lần sạc mỗi tháng tại V-Green đến hết 10/02/2029 cho xe và khách hàng đủ điều kiện. Điều khoản áp dụng cần đối chiếu theo chính sách hiện hành.</p></details>
        <details><summary>Giá ước tính sau giảm đã bao gồm chi phí lăn bánh chưa?</summary><p>Chưa. Đây là phép tính tham khảo từ giá xe và mức giảm 3%. Lệ phí đăng ký và các khoản liên quan được tính riêng theo địa phương.</p></details>
        <details><summary>Xe có được tặng phụ kiện hoặc dịch vụ miễn phí không?</summary><p>Quà tặng phụ kiện, bảo hiểm hoặc dịch vụ có thể tùy chương trình riêng của đại lý. Hãy yêu cầu ghi rõ quà tặng, giá trị và thời hạn trong báo giá hoặc hợp đồng.</p></details>
      </section>
    </main>
  );
}

export default Offers;
