export default async function Blog({ params }: PageProps<"/blog/[[...slug]]">) {
  return <h1>You visited: /{(await params).slug?.join("/")}</h1>;
}
