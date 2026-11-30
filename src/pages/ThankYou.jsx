import { useLocation } from "react-router-dom";
import "../styles/pages.css";

function ThankYou() {
  const { state, search } = useLocation();
  const queryType = new URLSearchParams(search).get("type");
  const formType = state?.formType ?? queryType;
  const submitted = formType === "consultation" || formType === "maintenance";
  const mainSiteUrl = import.meta.env.VITE_MAIN_SITE_URL?.trim() || window.location.origin;
  const mainSite = new URL(mainSiteUrl);
  const homeUrl = new URL("/", mainSite).href;
  const nextUrl = new URL(submitted ? "/uu-dai" : "/dang-ky-tu-van", mainSite).href;

  return (
    <div className="page-container">
      <div className="thankyou-wrapper">
        <div className="thankyou-icon">{submitted ? "✓" : "i"}</div>
        <h1>{submitted ? "Đã gửi yêu cầu thành công" : "Chưa có yêu cầu mới"}</h1>
        <p>
          {submitted
            ? formType === "maintenance"
              ? "Yêu cầu bảo dưỡng đã được nơi tiếp nhận ghi nhận. Lịch hẹn sẽ được xác nhận sau khi liên hệ với bạn."
              : "Yêu cầu tư vấn VF 3 đã được nơi tiếp nhận ghi nhận. Đơn vị phụ trách sẽ liên hệ theo thông tin bạn đã gửi."
            : "Trang cảm ơn chỉ xác nhận sau khi biểu mẫu gửi dữ liệu thành công. Hãy gửi yêu cầu tư vấn nếu bạn cần được liên hệ."}
        </p>
        <div className="thankyou-actions">
          <a href={homeUrl} className="btn btn-primary">
            Về trang chủ
          </a>
          <a href={nextUrl} className="btn btn-outline">
            {submitted ? "Xem ưu đãi" : "Đăng ký tư vấn"}
          </a>
        </div>
      </div>
    </div>
  );
}

export default ThankYou;
