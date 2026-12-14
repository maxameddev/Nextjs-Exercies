export default async function User({ params }: PageProps<"/users/[username]">) {
  return <h1>Welcome, {(await params).username}</h1>;
}
