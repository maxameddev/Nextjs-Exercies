export const dynamic = "force-dynamic";
export default async function Products() {
  let products: { id: number; title: string }[];
  try {
    const response = await fetch("https://dummyjson.com/products", {
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error();
    products = (await response.json()).products.slice(0, 5);
  } catch {
    return <p role="alert">Products are unavailable. Refresh to try again.</p>;
  }
  return (
    <>
      <h1>Products</h1>
      <ol>
        {products.map((product) => (
          <li key={product.id}>{product.title}</li>
        ))}
      </ol>
    </>
  );
}
