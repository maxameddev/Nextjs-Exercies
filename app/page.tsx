import Link from "next/link";
const exercises = [
  ["Routing", "Dynamic paths, route groups and a JSON endpoint", 4],
  [
    "Rendering and Components",
    "Server and client components, time and streaming",
    5,
  ],
  [
    "Forms and Server Actions",
    "Submit an email, validate a password and greet a visitor",
    3,
  ],
  [
    "Advanced Todo Application",
    "Manage priorities, search tasks and edit in bulk",
    5,
  ],
] as const;
export default function Home() {
  return (
    <>
      <h1>Next.js exercises</h1>
      <div className="grid">
        {exercises.map(([title, description, count], i) => (
          <Link className="card" href={"/exercise-" + (i + 1)} key={title}>
            <small>
              Exercise 0{i + 1} · {count} tasks
            </small>
            <h2>{title} ↗</h2>
            <p>{description}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
