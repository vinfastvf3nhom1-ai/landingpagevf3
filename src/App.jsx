import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

import Home from "./pages/Home";
import VF3 from "./pages/VF3";
import Charging from "./pages/Charging";
import Experience from "./pages/Experience";
import Maintenance from "./pages/Maintenance";
import Offers from "./pages/Offers";
import Consultation from "./pages/Consultation";
import ArticleDetail from "./pages/ArticleDetail";
import ThankYou from "./pages/ThankYou";
import NotFound from "./pages/NotFound";
import { articles } from "./data/articles";

const seo = {
  "/": {
    title: "VinFast VF 3: Thông số, giá & tư vấn xe điện | VinFast GO",
    description:
      "Tìm hiểu xe điện VinFast VF 3: thiết kế, thông số, màu sắc, cách sạc và chi phí sử dụng. Xem ưu đãi, bảo dưỡng và đăng ký nhận tư vấn.",
  },
  "/vf3": {
    title: "VinFast VF3 | Nhỏ gọn mỗi ngày - VinFast GO",
    description:
      "Tìm hiểu VinFast VF3: màu sắc, thông số kỹ thuật, thiết kế ngoại thất và nội thất. Cập nhật giá tham khảo và ưu đãi.",
  },
  "/tram-sac": {
    title: "Trạm sạc và hạ tầng | VinFast GO",
    description:
      "Tìm kiếm trạm sạc VinFast gần bạn và cập nhật thông tin hạ tầng sạc xe điện trên toàn quốc.",
  },
  "/kinh-nghiem": {
    title: "Kinh nghiệm sử dụng xe điện | VinFast GO",
    description:
      "Tổng hợp kinh nghiệm sử dụng xe điện, lưu ý khi sạc và cách chăm sóc, bảo quản xe VinFast hiệu quả.",
  },
  "/bao-duong": {
    title: "Bảo dưỡng và sửa chữa | VinFast GO",
    description:
      "Đăng ký lịch bảo dưỡng VinFast VF3, tìm hiểu các dịch vụ kiểm tra hệ thống điện, lốp, phanh và điều hòa.",
  },
  "/uu-dai": {
    title: "Chương trình ưu đãi | VinFast GO",
    description:
      "Cập nhật chương trình ưu đãi và quyền lợi khách hàng VinFast. Đăng ký nhận thông tin ưu đãi mới nhất.",
  },
  "/dang-ky-tu-van": {
    title: "Đăng ký tư vấn VinFast VF 3 | VinFast GO",
    description:
      "Đăng ký để nhận tư vấn về phiên bản, màu xe, giá tham khảo, ưu đãi và lịch lái thử VinFast VF 3.",
  },
  "/cam-on": {
    title: "Cảm ơn bạn đã đăng ký | VinFast GO",
    description:
      "Thông tin đăng ký của bạn đã được ghi nhận. Nhân viên VinFast sẽ sớm liên hệ để tư vấn chi tiết.",
    robots: "noindex, nofollow",
  },
  "/bai-viet": {
    title: "Bài viết xe điện | VinFast GO",
    description:
      "Kiến thức và kinh nghiệm hữu ích về xe điện, sạc xe và chăm sóc xe VinFast.",
  },
  "*": {
    title: "Trang không tồn tại | VinFast GO",
    description: "Trang bạn truy cập không tồn tại. Quay về trang chủ VinFast GO.",
    robots: "noindex, nofollow",
  },
};

function getSeo(pathname) {
  if (pathname.startsWith("/bai-viet/")) {
    const slug = pathname.replace("/bai-viet/", "");
    const article = articles.find((item) => item.slug === slug);

    return article
      ? {
          title: `${article.title} | VinFast GO`,
          description: article.description,
        }
      : seo["/bai-viet"];
  }

  return seo[pathname] ?? seo["*"];
}

function App() {
  const { pathname } = useLocation();
  const configuredThankYouUrl = import.meta.env.VITE_THANK_YOU_URL?.trim();
  const isThankYouHost = (() => {
    if (!configuredThankYouUrl) return false;
    try {
      return new URL(configuredThankYouUrl).origin === window.location.origin;
    } catch {
      return false;
    }
  })();

  useEffect(() => {
    const page = isThankYouHost ? seo["/cam-on"] : getSeo(pathname);

    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", page.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", page.description);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute("content", page.title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute("content", page.description);
    document.querySelector('meta[name="robots"]')?.setAttribute("content", page.robots ?? "index, follow");
    const socialImage = new URL("/og-image.png", window.location.origin).href;
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", socialImage);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute("content", socialImage);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute("content", window.location.href);

    window.scrollTo(0, 0);
  }, [isThankYouHost, pathname]);

  return (
    <>
      {!isThankYouHost && <Header />}

      <main>
        <Routes>
          {isThankYouHost ? (
            <Route path="*" element={<ThankYou />} />
          ) : (
            <>
          <Route path="/" element={<Home />} />
          <Route path="/vf3" element={<VF3 />} />
          <Route path="/tram-sac" element={<Charging />} />
          <Route path="/kinh-nghiem" element={<Experience />} />
          <Route path="/bao-duong" element={<Maintenance />} />
          <Route path="/uu-dai" element={<Offers />} />
          <Route path="/dang-ky-tu-van" element={<Consultation />} />
          <Route path="/bai-viet/:slug" element={<ArticleDetail />} />
          <Route path="/cam-on" element={<ThankYou />} />
          <Route path="*" element={<NotFound />} />
            </>
          )}
        </Routes>
      </main>

      {!isThankYouHost && <Footer />}
    </>
  );
}

export default App;
