import { useParams, Link } from "react-router-dom";
import { articles } from "../data/articles";
import fullArticles from "../data/fullArticles.json";
import "../styles/pages.css";

function ArticleDetail() {
  const { slug } = useParams();

  const article = articles.find(
    (item) => item.slug === slug
  );
  const fullArticle = fullArticles[slug];

  if (!article) {
    return (
      <div className="page-container">
        <h1>Không tìm thấy bài viết</h1>
        <Link to="/">Quay về trang chủ</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <article>
        <span>{article.category}</span>

        <h1>{article.title}</h1>

        <p className="article-lead">{article.description}</p>

        {fullArticle ? (
          <div
            className="full-article-content"
            dangerouslySetInnerHTML={{ __html: fullArticle.html }}
          />
        ) : article.sections ? (
          <div className="article-detail-sections">
            {article.sections.map((section) => (
              <section className="article-detail-section" key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.points && (
                  <ul>
                    {section.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
        ) : (
          article.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))
        )}

        <div className="article-keywords">
          Từ khóa: {article.keywords.join(" · ")}
        </div>

        <Link to="/kinh-nghiem">
          ← Quay lại kinh nghiệm sử dụng
        </Link>
      </article>
    </div>
  );
}

export default ArticleDetail;
