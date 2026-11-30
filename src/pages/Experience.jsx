import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BatteryCharging,
  BookOpen,
  CarFront,
  CheckCircle2,
  Search,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { articles } from "../data/articles";
import "../styles/pages.css";

const topics = [
  {
    icon: BatteryCharging,
    title: "Sạc xe chủ động",
    description: "Tìm hiểu cách chuẩn bị trước khi sạc, chọn điểm sạc và theo dõi quá trình sạc.",
    link: "/bai-viet/luu-y-khi-sac-xe-dien",
    linkLabel: "Xem hướng dẫn sạc",
  },
  {
    icon: CarFront,
    title: "Lên kế hoạch hành trình",
    description: "Kiểm tra quãng đường, điểm dừng và phương án sạc trước chuyến đi dài.",
    link: "/tram-sac",
    linkLabel: "Tìm trạm sạc",
  },
  {
    icon: Wrench,
    title: "Chăm sóc xe định kỳ",
    description: "Theo dõi lốp, phanh, đèn và lịch bảo dưỡng để xe luôn sẵn sàng sử dụng.",
    link: "/bai-viet/cach-cham-soc-xe",
    linkLabel: "Xem mẹo chăm xe",
  },
];

const quickTips = [
  {
    icon: CheckCircle2,
    title: "Trước khi khởi hành",
    description: "Kiểm tra mức pin, tuyến đường, thời tiết và vị trí các điểm dừng phù hợp.",
  },
  {
    icon: BatteryCharging,
    title: "Khi sử dụng trạm sạc",
    description: "Đỗ xe đúng khu vực, kiểm tra đầu nối và làm theo hướng dẫn hiển thị tại trạm.",
  },
  {
    icon: ShieldCheck,
    title: "Giữ xe trong tình trạng tốt",
    description: "Quan sát lốp, đèn, kính và phanh thường xuyên; đặt lịch kiểm tra nếu có dấu hiệu bất thường.",
  },
];

const faqs = [
  {
    question: "Nên chuẩn bị gì trước một chuyến đi xa bằng xe điện?",
    answer:
      "Hãy kiểm tra mức pin và quãng đường dự kiến, xem trước các điểm sạc trên tuyến, đồng thời dự phòng thời gian dừng sạc. Với hành trình mới, nên kiểm tra thông tin điểm sạc gần ngày khởi hành.",
  },
  {
    question: "Có thể dùng một loại cáp hoặc thiết bị sạc bất kỳ không?",
    answer:
      "Hãy sử dụng thiết bị tương thích và được nhà sản xuất khuyến nghị. Kiểm tra đầu cắm, dây dẫn trước khi dùng và ngừng sử dụng nếu thấy hư hỏng hoặc có dấu hiệu mất an toàn.",
  },
  {
    question: "Những hạng mục nào nên kiểm tra thường xuyên?",
    answer:
      "Lốp xe, phanh, đèn, cần gạt nước và các cảnh báo trên xe là những hạng mục nên được chú ý. Lịch bảo dưỡng cụ thể cần theo sách hướng dẫn của xe.",
  },
];

function Experience() {
  const [activeCategory, setActiveCategory] = useState("Tất cả");
  const [searchQuery, setSearchQuery] = useState("");
  const categories = useMemo(
    () => ["Tất cả", ...new Set(articles.map((article) => article.category))],
    []
  );
  const filteredArticles = articles.filter((article) => {
    const matchesCategory = activeCategory === "Tất cả" || article.category === activeCategory;
    const query = searchQuery.trim().toLocaleLowerCase("vi");
    const matchesQuery = !query ||
      `${article.title} ${article.description} ${article.category} ${article.keywords.join(" ")}`
        .toLocaleLowerCase("vi")
        .includes(query);

    return matchesCategory && matchesQuery;
  });

  return (
    <div className="page-container experience-page">
      <section className="experience-hero">
        <div className="experience-hero-copy">
          <span className="badge">Cẩm nang xe điện</span>
          <h1>Kinh nghiệm sử dụng xe điện</h1>
          <p>
            Hướng dẫn thực tế về sạc xe, chuẩn bị hành trình và chăm sóc xe điện,
            giúp bạn tự tin hơn trong quá trình sử dụng VinFast VF 3.
          </p>
          <div className="experience-hero-actions">
            <a className="btn btn-primary" href="#chu-de-huu-ich">
              Xem hướng dẫn
              <ArrowRight size={16} />
            </a>
            <a className="btn btn-outline" href="#thu-vien-bai-viet">Tìm bài viết</a>
          </div>
        </div>
        <div className="experience-hero-card" aria-hidden="true">
          <div className="experience-hero-icon"><BookOpen size={34} /></div>
          <strong>Điện hóa dễ hiểu</strong>
          <span>Từ lần sạc đầu đến những hành trình xa hơn</span>
          <div className="experience-hero-line" />
          <div className="experience-hero-pills">
            <span>Sạc xe</span><span>Hành trình</span><span>Chăm sóc</span>
          </div>
        </div>
      </section>

      <section id="chu-de-huu-ich" className="experience-topics-section">
        <div className="experience-section-heading">
          <div>
            <span className="badge">Bắt đầu từ đây</span>
            <h2>Chủ đề hữu ích</h2>
            <p>Chọn nội dung phù hợp với việc bạn đang cần làm.</p>
          </div>
        </div>
        <div className="experience-topics-grid">
          {topics.map(({ icon: Icon, title, description, link, linkLabel }) => (
            <article className="experience-topic-card" key={title}>
              <span className="experience-topic-icon"><Icon size={22} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <Link to={link}>{linkLabel}<ArrowRight size={15} /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-tips-section">
        <div className="experience-section-heading">
          <div>
            <span className="badge">Mẹo nhanh</span>
            <h2>Thói quen nhỏ, chuyến đi chủ động hơn</h2>
          </div>
        </div>
        <div className="experience-tips-grid">
          {quickTips.map(({ icon: Icon, title, description }, index) => (
            <article className="experience-tip" key={title}>
              <span className="experience-tip-number">0{index + 1}</span>
              <span className="experience-tip-icon"><Icon size={20} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="thu-vien-bai-viet" className="experience-library">
        <div className="experience-section-heading experience-library-heading">
          <div>
            <span className="badge">Thư viện kiến thức</span>
            <h2>Bài viết và hướng dẫn</h2>
            <p>Tìm nhanh theo chủ đề hoặc lọc bài viết theo chuyên mục.</p>
          </div>
          <label className="experience-search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Tìm bài viết</span>
            <input
              type="search"
              placeholder="Tìm bài viết..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
            />
          </label>
        </div>

        <div className="experience-category-list" aria-label="Lọc chuyên mục bài viết">
          {categories.map((category) => (
            <button
              className={activeCategory === category ? "experience-category is-active" : "experience-category"}
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredArticles.length ? (
          <div className="experience-articles-grid">
            {filteredArticles.map((article) => (
              <article className="experience-article-card" key={article.slug}>
                <div className="experience-article-art" aria-hidden="true">
                  <span>{article.icon}</span>
                  <small>{article.category}</small>
                </div>
                <div className="experience-article-copy">
                  <span className="experience-article-category">{article.category}</span>
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                  <Link to={`/bai-viet/${article.slug}`}>
                    Đọc hướng dẫn
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="experience-no-results">Không tìm thấy bài viết phù hợp. Hãy thử từ khóa khác.</div>
        )}
      </section>

      <section className="experience-faq-section">
        <div className="experience-faq-intro">
          <span className="badge">Giải đáp nhanh</span>
          <h2>Câu hỏi thường gặp</h2>
          <p>Thông tin tổng quan để bạn bắt đầu. Hãy ưu tiên hướng dẫn dành riêng cho mẫu xe và thiết bị đang sử dụng.</p>
        </div>
        <div className="experience-faq-list">
          {faqs.map(({ question, answer }) => (
            <details className="experience-faq-item" key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="experience-bottom-cta">
        <div>
          <span className="badge badge-light">Sẵn sàng khám phá</span>
          <h2>Tìm hiểu VF 3 và hạ tầng sạc</h2>
          <p>Xem thông tin xe hoặc tìm điểm sạc phù hợp cho hành trình tiếp theo.</p>
        </div>
        <div className="experience-bottom-actions">
          <Link to="/vf3" className="btn btn-white">Khám phá VF 3<ArrowRight size={16} /></Link>
          <Link to="/tram-sac" className="btn btn-ghost">Tìm trạm sạc</Link>
        </div>
      </section>
    </div>
  );
}

export default Experience;
