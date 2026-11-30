import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { navigation } from "../../data/navigation";
import { articles } from "../../data/articles";
import chargingStations from "../../data/chargingStations.json";
import vinfastLogo from "../../assets/vinfast-logo.jpg";

import "../../styles/header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);
  const headerRef = useRef(null);
  const navigate = useNavigate();

  const searchIndex = useMemo(() => {
    const pages = navigation.map((item) => ({
      title: item.title,
      description: {
        "/": "Trang chủ, xe điện VinFast VF 3",
        "/vf3": "Giá, phiên bản, màu sắc, thông số kỹ thuật VinFast VF 3",
        "/tram-sac": "Tìm kiếm địa chỉ và trạm sạc VinFast theo tỉnh thành",
        "/kinh-nghiem": "Kinh nghiệm sử dụng xe điện, sạc pin, hành trình",
        "/bao-duong": "Bảo dưỡng, sửa chữa và chăm sóc xe VinFast",
        "/uu-dai": "Ưu đãi VF 3, giảm giá, miễn phí sạc, trả góp",
      }[item.path] ?? "",
      path: item.path,
      type: "Trang",
    }));
    const articleResults = articles.map((article) => ({
      title: article.title,
      description: article.description,
      content: [
        article.category,
        ...(article.keywords ?? []),
        ...(Array.isArray(article.content) ? article.content : [article.content ?? ""]),
        ...(article.sections ?? []).flatMap((section) => [
          section.heading ?? "",
          ...(section.paragraphs ?? []),
          ...(section.points ?? []),
        ]),
      ].join(" "),
      path: `/bai-viet/${article.slug}`,
      type: "Bài viết",
    }));
    const stationResults = chargingStations.map((station) => ({
      title: station.name,
      description: `${station.address} · ${station.power}`,
      content: `${station.city} ${station.type}`,
      path: "/tram-sac",
      type: "Trạm sạc",
    }));

    return [...pages, ...articleResults, ...stationResults];
  }, []);

  const results = useMemo(() => {
    const query = normalizeSearchText(searchQuery.trim());
    if (!query) return [];
    const words = query.split(/\s+/).filter(Boolean);

    return searchIndex
      .map((item) => {
        const title = normalizeSearchText(item.title);
        const content = normalizeSearchText(`${item.description} ${item.content ?? ""}`);
        const searchableText = `${title} ${content}`;
        if (!words.every((word) => searchableText.includes(word))) return null;
        const score = (title.includes(query) ? 3 : 0) + words.filter((word) => title.includes(word)).length;
        return { ...item, score };
      })
      .filter(Boolean)
      .sort((first, second) => second.score - first.score)
      .slice(0, 8);
  }, [searchIndex, searchQuery]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (searchOpen && !headerRef.current?.contains(event.target)) setSearchOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [searchOpen]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    if (!results[0]) return;
    navigate(results[0].path);
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-container">
        <Link to="/" className="brand" aria-label="VinFast GO - Trang chủ" onClick={() => setSearchOpen(false)}>
          <img src={vinfastLogo} alt="VinFast" className="brand-logo" />
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-tagline">Nhỏ gọn mỗi ngày</span>
        </Link>

        <nav
          id="primary-navigation"
          className={`main-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Điều hướng chính"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen(false);
              }}
            >
              {item.title}
            </NavLink>
          ))}
          <Link
            to="/dang-ky-tu-van"
            className="btn btn-primary mobile-cta"
            onClick={() => {
              setMenuOpen(false);
              setSearchOpen(false);
            }}
          >
            Đăng ký tư vấn
          </Link>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-icon"
            aria-label={searchOpen ? "Đóng tìm kiếm" : "Mở tìm kiếm"}
            aria-expanded={searchOpen}
            aria-controls="site-search-panel"
            onClick={() => setSearchOpen((open) => !open)}
          >
            {searchOpen ? <X size={19} /> : <Search size={19} />}
          </button>
          <Link to="/dang-ky-tu-van" className="btn btn-primary header-cta" onClick={() => setSearchOpen(false)}>
            Đăng ký tư vấn
            <ArrowUpRight size={16} />
          </Link>
          <button
            type="button"
            className="mobile-menu"
            aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {searchOpen && (
        <div className="header-search-panel" id="site-search-panel">
          <form className="header-search-form" onSubmit={handleSearchSubmit} role="search">
            <Search size={19} aria-hidden="true" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") setSearchOpen(false);
              }}
              placeholder="Tìm xe, bài viết, trạm sạc..."
              aria-label="Nhập từ khóa tìm kiếm"
              aria-controls="site-search-results"
            />
            <button type="submit" disabled={!results.length}>Tìm</button>
          </form>
          <div className="header-search-results" id="site-search-results" aria-live="polite">
            {!searchQuery.trim() ? (
              <p className="header-search-hint">Thử tìm: VF 3, sạc pin, bảo dưỡng hoặc tên tỉnh thành</p>
            ) : results.length ? (
              <>
                <p className="header-search-count">Kết quả phù hợp</p>
                {results.map((item) => (
                  <Link className="header-search-result" to={item.path} key={`${item.type}-${item.title}`} onClick={() => setSearchOpen(false)}>
                    <span className="header-search-result-type">{item.type}</span>
                    <span className="header-search-result-copy"><strong>{item.title}</strong><small>{item.description}</small></span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                ))}
              </>
            ) : (
              <p className="header-search-hint">Chưa tìm thấy nội dung phù hợp. Thử từ khóa ngắn hơn nhé.</p>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

function normalizeSearchText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "d")
    .toLocaleLowerCase("vi");
}

export default Header;
