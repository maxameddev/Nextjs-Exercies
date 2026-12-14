import { findTodos } from "./database";
import Board from "./Board";
export default async function Page({ searchParams }: PageProps<"/exercise-4">) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.slice(0, 100) : "";
  const status =
    params.status === "complete" || params.status === "incomplete"
      ? params.status
      : "all";
  let rows: Awaited<ReturnType<typeof findTodos>> = [];
  let error = "";
  if (!process.env.MONGODB_URI)
    error =
      "Set MONGODB_URI in .env.local and restart the server to enable tasks.";
  else
    try {
      rows = await findTodos(q, status);
    } catch {
      error = "Unable to load tasks. Check the MongoDB connection.";
    }
  return (
    <>
      <h1>Advanced Todo Application</h1>
      {error && <p role="alert">{error}</p>}
      <Board rows={rows} q={q} status={status} unavailable={!!error} />
    </>
  );
}
