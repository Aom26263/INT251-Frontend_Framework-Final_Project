import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="detail-page">
      <div className="task-detail">
        <h1 className="task-detail__title">404 ไม่พบหน้านี้</h1>
        <p className="task-detail__empty">ลิงก์อาจผิด หรือหน้านี้ถูกลบไปแล้ว</p>
        <footer className="task-detail__actions">
          <Link to="/tasks" className="btn btn--primary">
            ← กลับไปหน้างานทั้งหมด
          </Link>
        </footer>
      </div>
    </div>
  );
}
