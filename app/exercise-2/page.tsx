import Link from "next/link";
const links = [
  ["Products", "products"],
  ["Client counter", "exercise-2/counter"],
  ["Server time", "exercise-2/time"],
  ["About Us", "exercise-2/about"],
  ["Streaming", "exercise-2/streaming"],
];
export default function Page() {
  return (
    <>
      <h1>Rendering and Components</h1>
      {links.map(([label, path]) => (
        <Link
          className="card row"
          key={path}
          href={"/" + path}
          prefetch={false}
        >
          {label}
          <code>/{path}</code>
        </Link>
      ))}
    </>
  );
}
