import Link from "next/link";
const links = [
  ["Notifications", "notifications"],
  ["User profile", "users/Sahal"],
  ["Blog index", "blog"],
  ["One blog segment", "blog/news"],
  ["Nested blog segments", "blog/news/today"],
  ["User JSON", "api/users/Sahal"],
];
export default function Page() {
  return (
    <>
      <h1>Routing</h1>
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
