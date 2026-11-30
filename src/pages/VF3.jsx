import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  BatteryCharging,
  CircleParking,
  Gauge,
  Monitor,
  Ruler,
  ShieldCheck,
  Timer,
  Users,
  Zap,
} from "lucide-react";
import "../styles/pages.css";

const colors = [
  { name: "Vàng", value: "#EBCB32", image: "/vf3/vf3-vang.webp" },
  { name: "Hồng", value: "#D77B9B", image: "/vf3/vf3-hong.webp" },
  { name: "Xanh dương", value: "#3985B9", image: "/vf3/vf3-xanh-duong.webp" },
  { name: "Đỏ", value: "#C92732", image: "/vf3/vf3-do.webp" },
  { name: "Xám", value: "#7C8793", image: "/vf3/vf3-xam.webp" },
  { name: "Trắng", value: "#E2E8F0", image: "/vf3/vf3-trang.webp" },
];

const prices = [
  { version: "VF 3 Eco", price: "285.000.000 ₫" },
  { version: "VF 3 Plus", price: "296.000.000 ₫" },
];

const specGroups = [
  {
    title: "Kích thước và động cơ",
    specs: [
      { icon: Ruler, label: "Dài × rộng × cao", value: "3.190 × 1.679 × 1.652 mm" },
      { icon: Ruler, label: "Chiều dài cơ sở", value: "2.075 mm" },
      { icon: Gauge, label: "Đường kính quay đầu tối thiểu", value: "9 m (bán kính 4,5 m)" },
      { icon: Zap, label: "Công suất tối đa", value: "30 kW" },
      { icon: Gauge, label: "Mô-men xoắn cực đại", value: "110 Nm" },
      { icon: Users, label: "Số chỗ ngồi", value: "4 chỗ" },
      { icon: Ruler, label: "Kích thước la-zăng", value: "16 inch" },
    ],
  },
  {
    title: "Pin, sạc và trang bị",
    specs: [
      { icon: BatteryCharging, label: "Quãng đường (NEDC)", value: "215 km mỗi lần sạc" },
      { icon: BatteryCharging, label: "Dung lượng pin khả dụng", value: "18,64 kWh" },
      { icon: Timer, label: "Sạc nhanh DC 10–70%", value: "36 phút (tối đa 24 kW)" },
      { icon: Monitor, label: "Màn hình giải trí", value: "Cảm ứng 10 inch" },
      { icon: ShieldCheck, label: "An toàn chủ động", value: "ABS và hỗ trợ khởi hành ngang dốc HSA" },
      { icon: CircleParking, label: "Hỗ trợ đỗ xe", value: "Cảm biến phía sau" },
      { icon: ShieldCheck, label: "Túi khí", value: "1 túi khí" },
      { icon: BadgeCheck, label: "Bảo hành xe", value: "7 năm hoặc 160.000 km" },
    ],
  },
];

function VF3() {
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  return (
    <div className="page-container">
      <section className="vf3-hero">
        <span className="badge badge-light">VinFast VF3</span>
        <h1>Nhỏ gọn mỗi ngày — Tự do muốn nơi</h1>
        <p>
          Mini SUV điện 4 chỗ được thiết kế riêng cho nhịp di chuyển trong đô thị:
          linh hoạt, êm ái và tiết kiệm.
        </p>
        <h2>Hai phiên bản VF 3 Eco và VF 3 Plus</h2>
      </section>

      <section className="vf3-pricing">
        <div className="features-header">
          <div className="badge">Giá tham khảo</div>
          <h2 className="section-title">Chọn phiên bản phù hợp</h2>
          <p className="section-subtitle">
            Mức giá niêm yết tham khảo theo thông tin trên trang VinFast GO ngày 01/12/2026.
            Giá thực tế và ưu đãi có thể thay đổi theo thời điểm.
          </p>
        </div>
        <div className="vf3-price-grid">
          {prices.map((item) => (
            <div className="vf3-price-card" key={item.version}>
              <h3>{item.version}</h3>
              <p>Giá bán từ</p>
              <strong>{item.price}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="vf3-showcase">
        <div className="vf3-visual">
          <img
            className="vf3-real-image"
            src={selectedColor.image}
            alt={`VinFast VF 3 màu ${selectedColor.name}`}
            fetchPriority="high"
          />
        </div>
        <div className="vf3-config">
          <h2>Lựa chọn màu sắc</h2>
          <div className="color-options">
            {colors.map((color) => (
              <button
                key={color.name}
                type="button"
                className={selectedColor.name === color.name ? "color-swatch selected" : "color-swatch"}
                style={{ backgroundColor: color.value }}
                onClick={() => setSelectedColor(color)}
                aria-label={`Màu ${color.name}`}
                aria-pressed={selectedColor.name === color.name}
                title={color.name}
              />
            ))}
          </div>
          <p className="color-caption">Màu đang chọn: <strong>{selectedColor.name}</strong></p>
        </div>
      </section>

      <section>
        <h2>Thông số kỹ thuật VinFast VF 3</h2>
        <p className="section-subtitle">Thông số công bố trên trang thông tin VF 3.</p>
        {specGroups.map((group) => (
          <div className="vf3-spec-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="page-spec-grid">
              {group.specs.map(({ icon: Icon, label, value }) => (
                <div className="page-spec-card" key={label}>
                  <span className="spec-icon"><Icon size={20} /></span>
                  <span className="spec-label">{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="vf3-note">
        <h2>Khám phá ngoại thất và nội thất</h2>
        <p>
          Xem thêm thiết kế ngoại thất và khoang lái của VinFast VF 3 qua hình ảnh thực tế.
        </p>
        <div className="vf3-details-grid">
          <figure className="vf3-detail-card">
            <img src="/vf3/vf3-ngoai-that.webp" alt="Chi tiết ngoại thất VinFast VF 3 màu vàng" loading="lazy" />
            <figcaption>Đường nét ngoại thất VF 3</figcaption>
          </figure>
          <figure className="vf3-detail-card">
            <img src="/vf3/vf3-noi-that.webp" alt="Khoang lái và màn hình cảm ứng VinFast VF 3" loading="lazy" />
            <figcaption>Khoang lái và màn hình cảm ứng</figcaption>
          </figure>
        </div>
        <Link to="/dang-ky-tu-van" className="btn btn-outline">
          Đăng ký tư vấn
          <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}

export default VF3;
