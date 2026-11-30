
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import "../styles/pages.css";

function NotFound() {
  return (
    <div className="page-container">
      <div className="notfound-wrapper">
        <div className="notfound-code">404</div>
        <h1>Trang không tồn tại</h1>
        <p>Có vẻ như đường dẫn bạn truy cập không đúng hoặc trang đã bị xóa.</p>
        <Link to="/" className="btn btn-primary">
          <Home size={17} />
          Về trang chủ
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
