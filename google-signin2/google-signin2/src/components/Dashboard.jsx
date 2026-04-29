export default function Dashboard() {
  return (
    <div style={{ padding: 20 }}>
      <h1>✅ Google Cookies Injected Successfully</h1>
      <pre>{document.cookie}</pre>
      <a href="/">Sign out</a>
    </div>
  );
}