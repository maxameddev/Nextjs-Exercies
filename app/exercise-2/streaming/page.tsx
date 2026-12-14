import { Suspense } from "react";
export const dynamic = "force-dynamic";
async function SlowComponent() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return <p>Content loaded after three seconds.</p>;
}
export default function Streaming() {
  return (
    <>
      <h1>Streaming</h1>
      <Suspense fallback="Loading...">
        <SlowComponent />
      </Suspense>
    </>
  );
}
