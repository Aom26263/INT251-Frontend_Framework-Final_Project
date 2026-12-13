import { isRouteErrorResponse, Link, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError();

  let title = "เกิดข้อผิดพลาด";
  let message = "ลองรีเฟรชหน้านี้ หรือกลับไปหน้างานทั้งหมด";

  if (isRouteErrorResponse(error)) {
    title = `${error.status} ${error.status === 404 ? "ไม่พบงานนี้" : "คำขอไม่ถูกต้อง"}`;
  } else if (error instanceof TypeError) {
    message = "เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ ตรวจสอบว่าเปิด json-server แล้ว (npm run server)";
  }

  return (
    <div className="app-main">
      <div className="detail-page">
        <div className="task-detail">
          <h1 className="task-detail__title">{title}</h1>
          <p className="task-detail__empty">{message}</p>
          <footer className="task-detail__actions">
            <Link to="/tasks" className="btn btn--primary">
              ← กลับไปหน้างานทั้งหมด
            </Link>
          </footer>
        </div>
      </div>
    </div>
  );
}
