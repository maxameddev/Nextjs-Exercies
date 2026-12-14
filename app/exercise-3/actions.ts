"use server";
export async function email(_: string, data: FormData) {
  const value = String(data.get("email") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+$/.test(value)) return "Enter a valid email.";
  console.log("Submitted email:", value);
  return "Thanks for submitting!";
}
export async function password(_: string, data: FormData) {
  const value = data.get("password");
  return typeof value === "string" && value.length >= 6
    ? "Password accepted."
    : "Use at least six characters.";
}
export async function greet(_: string, data: FormData) {
  const first = String(data.get("firstName") ?? "").trim();
  const last = String(data.get("lastName") ?? "").trim();
  return first && last ? `Hello, ${first} ${last}!` : "Enter both names.";
}
