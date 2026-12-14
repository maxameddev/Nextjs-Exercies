export const dynamic = "force-dynamic";
export default function Time() {
  return (
    <>
      <h1>Server time</h1>
      <time>{new Date().toLocaleTimeString()}</time>
      <p>Refresh to request a new time.</p>
    </>
  );
}
