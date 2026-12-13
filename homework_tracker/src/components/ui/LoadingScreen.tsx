export default function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-screen__spinner" />
      <p>กำลังโหลดงาน...</p>
    </div>
  );
}
