import { Link } from "react-router-dom";
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  CircleHelp,
  Gauge,
  Leaf,
  MapPin,
  Navigation,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  Wallet,
  Wrench,
  Zap,
} from "lucide-react";
import { articles } from "../data/articles";
import "../styles/pages.css";

const stats = [
  { icon: Zap, number: "Xe điện", label: "Di chuyển không dùng xăng" },
  { icon: Users, number: "4 chỗ", label: "Không gian cho gia đình nhỏ" },
  { icon: MapPin, number: "Linh hoạt", label: "Tìm hiểu điểm sạc phù hợp" },
  { icon: ShieldCheck, number: "Đồng hành", label: "Thông tin bảo dưỡng & hỗ trợ" },
];

const features = [
  {
    icon: Zap,
    title: "Nhỏ gọn cho phố Việt",
    desc: "Tìm hiểu thiết kế mini SUV và những điểm cần cân nhắc cho lịch trình di chuyển hằng ngày.",
    path: "/vf3",
  },
  {
    icon: ShieldCheck,
    title: "Xem rõ thông số xe",
    desc: "Tham khảo kích thước, trang bị và thông tin phiên bản trước khi chọn xe phù hợp.",
    path: "/vf3",
  },
  {
    icon: Leaf,
    title: "Chủ động tìm hiểu cách sạc",
    desc: "Tìm hiểu lựa chọn sạc và tra cứu các điểm sạc trên hành trình của bạn.",
    path: "/tram-sac",
  },
  {
    icon: Wrench,
    title: "Có thông tin chăm sóc xe",
    desc: "Tìm hiểu các hạng mục bảo dưỡng và gửi yêu cầu để được liên hệ tư vấn.",
    path: "/bao-duong",
  },
  {
    icon: Smartphone,
    title: "Chọn màu theo sở thích",
    desc: "Khám phá hình ảnh ngoại thất và nội thất để hình dung chiếc VF 3 của bạn.",
    path: "/vf3",
  },
  {
    icon: Wallet,
    title: "Cập nhật ưu đãi tham khảo",
    desc: "Xem thông tin giá và chương trình ưu đãi, sau đó xác nhận điều kiện áp dụng với tư vấn viên.",
    path: "/uu-dai",
  },
];

const specs = [
  { icon: Gauge, label: "Đô thị linh hoạt", value: "Bán kính quay đầu 4,4 m" },
  { icon: Users, label: "Khoang cabin", value: "4 chỗ ngồi thực dụng" },
  { icon: BatteryCharging, label: "Nạp năng lượng", value: "Sạc tại nhà & trạm chính hãng" },
];

const newsIcons = [Sparkles, Navigation, Wrench];
function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-eyebrow">Xe điện VinFast VF3</div>
            <h1 className="hero-title">
              VinFast VF 3<br />
              <span>Nhỏ gọn cho phố Việt</span>
            </h1>
            <p className="hero-desc">
              Tìm hiểu thiết kế, thông số, màu sắc, cách sạc và chi phí sử dụng
              xe điện VinFast VF 3 trước khi lựa chọn.
            </p>
            <div className="hero-actions">
              <Link to="/dang-ky-tu-van" className="btn btn-primary">
                Nhận tư vấn VF 3
                <ArrowRight size={17} />
              </Link>
              <Link to="/uu-dai" className="btn btn-ghost">
                Xem giá & ưu đãi
              </Link>
            </div>
            <div className="hero-trust">
              <CheckCircle2 size={16} />
              <span>Để lại thông tin, nhận tư vấn theo nhu cầu</span>
            </div>
          </div>

          <div className="hero-visual">
            <img
              className="hero-car home-vf3-white"
              src="/vf3/vf3-trang.webp"
              alt="Xe điện VinFast VF 3 màu trắng nhìn ngang"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <div className="stats-bar">
        <div className="stats-inner" aria-label="Tóm tắt lợi ích VinFast VF 3">
          {stats.map(({ icon: Icon, number, label }) => (
            <div className="stat-item" key={label}>
              <span className="stat-icon">
                <Icon size={19} />
              </span>
              <div className="stat-number">{number}</div>
              <div className="stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>

      <section className="features-section" aria-labelledby="home-benefits-title">
        <div className="features-inner">
          <div className="features-header">
            <div className="badge">Vì sao chọn VinFast?</div>
            <h2 className="section-title" id="home-benefits-title">Tìm hiểu VinFast VF 3 trước khi chọn xe</h2>
            <p className="section-subtitle">
              Từ thiết kế, thông số đến cách sạc và chăm sóc xe, các nội dung được sắp xếp để bạn dễ cân nhắc theo nhu cầu thực tế.
            </p>
          </div>
          <div className="features-grid">
            {features.map(({ icon: Icon, title, desc, path }) => (
              <Link className="feature-card" key={title} to={path}>
                <div className="feature-icon">
                  <Icon size={26} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="spotlight-section" aria-labelledby="home-vf3-details-title">
        <div className="spotlight-inner">
          <div className="spotlight-copy">
            <div className="badge">Thông tin mẫu xe</div>
            <h2 className="section-title" id="home-vf3-details-title">VinFast VF 3 — lựa chọn cho hành trình hằng ngày</h2>
            <p className="section-subtitle">
              Từ chợ đầu ngõ đến văn phòng, từ chuyến đi chợ cuối tuần đến hành trình
              khám phá ngoại ô, VF3 luôn sẵn sàng cùng bạn.
            </p>
            <div className="spec-list">
              {specs.map(({ icon: Icon, label, value }) => (
                <div className="spec-item" key={label}>
                  <span className="spec-icon">
                    <Icon size={20} />
                  </span>
                  <div>
                    <span className="spec-label">{label}</span>
                    <strong>{value}</strong>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/vf3" className="btn btn-outline">
              Xem chi tiết VF3
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="spotlight-visual">
            <img
              className="spotlight-car home-vf3-white"
              src="/vf3/vf3-trang.webp"
              alt="Ngoại thất xe điện VinFast VF 3 màu trắng"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="home-offer-section" aria-labelledby="home-offer-title">
        <div className="home-offer-inner">
          <div>
            <span className="badge">Giá & chương trình</span>
            <h2 id="home-offer-title">Cân nhắc chi phí trước khi quyết định</h2>
            <p>Tham khảo thông tin giá và ưu đãi đang được tổng hợp. Mức áp dụng có thể thay đổi theo thời điểm và điều kiện của chương trình.</p>
          </div>
          <Link to="/uu-dai" className="btn btn-primary">
            Xem giá & ưu đãi <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="network-section" aria-labelledby="home-charging-title">
        <div className="network-inner">
          <div className="network-copy">
            <div className="badge">Sạc & sử dụng</div>
            <h2 className="section-title" id="home-charging-title">Chủ động tìm hiểu cách sạc xe điện</h2>
            <p>
              Tìm hiểu thông tin sạc xe điện và cách tra cứu điểm sạc theo tuyến đường
              bạn thường di chuyển.
            </p>
            <Link to="/tram-sac" className="btn btn-white">
              Tìm trạm sạc gần nhất
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="network-visual" aria-hidden="true">
            <div className="network-grid" />
            <span className="network-pin pin-one"><MapPin size={16} /></span>
            <span className="network-pin pin-two"><Zap size={16} /></span>
            <span className="network-pin pin-three"><MapPin size={16} /></span>
            <div className="network-card">
              <Zap size={18} />
              <div>
                <strong>VinFast Charging</strong>
                <span>Sẵn sàng trên toàn quốc</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="news-section" aria-labelledby="home-guides-title">
        <div className="news-inner">
          <div className="news-header">
            <div>
              <div className="badge">Kinh nghiệm & kiến thức</div>
              <h2 className="section-title" id="home-guides-title">Tìm hiểu thêm về xe điện và VinFast VF 3</h2>
            </div>
            <Link to="/kinh-nghiem" className="btn btn-outline">
              Xem tất cả
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="news-grid">
            {articles.slice(0, 3).map((article, index) => {
              const Icon = newsIcons[index] ?? Sparkles;
              return (
                <article className="news-card" key={article.slug}>
                  <div className="news-card-img">
                    <Icon size={38} strokeWidth={1.5} />
                  </div>
                  <div className="news-card-body">
                    <div className="news-card-category">{article.category}</div>
                    <h3>{article.title}</h3>
                    <p>{article.description}</p>
                    <Link to={`/bai-viet/${article.slug}`} className="news-card-link">
                      Đọc tiếp
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-faq-section" aria-labelledby="home-faq-title">
        <div className="home-faq-inner">
          <span className="badge">Giải đáp nhanh</span>
          <h2 className="section-title" id="home-faq-title">Câu hỏi thường gặp về VinFast VF 3</h2>
          <div className="home-faq-list">
            <details>
              <summary><CircleHelp size={19} /> Tôi nên xem thông tin nào trước khi chọn VF 3?</summary>
              <p>Bạn có thể bắt đầu từ thông số, trang bị, màu xe, giá tham khảo và điều kiện sử dụng. Hãy đối chiếu thông tin với nhu cầu đi lại và xác nhận dữ liệu mới nhất với tư vấn viên.</p>
            </details>
            <details>
              <summary><CircleHelp size={19} /> Xem giá và ưu đãi VinFast VF 3 ở đâu?</summary>
              <p>Truy cập <Link to="/uu-dai">trang giá và ưu đãi</Link> để xem thông tin đang được tổng hợp. Chương trình và điều kiện áp dụng có thể thay đổi theo thời điểm.</p>
            </details>
            <details>
              <summary><CircleHelp size={19} /> Tôi có thể tìm hiểu cách sạc và trạm sạc thế nào?</summary>
              <p>Xem <Link to="/tram-sac">hướng dẫn và thông tin trạm sạc</Link>, sau đó kiểm tra trạng thái và điều kiện sử dụng trước chuyến đi.</p>
            </details>
            <details>
              <summary><CircleHelp size={19} /> Làm sao để nhận tư vấn hoặc gửi yêu cầu bảo dưỡng?</summary>
              <p>Bạn có thể <Link to="/dang-ky-tu-van">đăng ký tư vấn</Link> hoặc gửi yêu cầu tại trang <Link to="/bao-duong">bảo dưỡng VF 3</Link>.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="home-final-cta-wrap" aria-labelledby="home-final-cta-title">
        <div className="offers-final-cta home-final-cta">
          <div>
            <span className="offers-eyebrow">Bước tiếp theo</span>
            <h2 id="home-final-cta-title">Bạn cần tư vấn về VinFast VF 3?</h2>
            <p>Gửi nhu cầu của bạn để được liên hệ trao đổi về thông số, giá tham khảo, ưu đãi và lịch trải nghiệm.</p>
          </div>
          <Link to="/dang-ky-tu-van" className="offers-button offers-button-primary">
            Đăng ký tư vấn <ArrowRight size={16} />
          </Link>
        </div>
      </section>

    </>
  );
}

export default Home;
