import { MongoClient, type Filter } from "mongodb";
export const priorities = ["high", "medium", "low"] as const;
export type Priority = (typeof priorities)[number];
export type Todo = {
  title: string;
  priority: Priority;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
};
let client: MongoClient | undefined;
export function todos() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("Missing MongoDB connection");
  client ??= new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
  return client
    .db(process.env.MONGODB_DB || "next_practice")
    .collection<Todo>("todos");
}
export async function findTodos(query: string, status: string) {
  const filter: Filter<Todo> = {};
  if (query)
    filter.title = {
      $regex: query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      $options: "i",
    };
  if (status === "complete" || status === "incomplete")
    filter.completed = status === "complete";
  const rows = await todos().find(filter).sort({ createdAt: -1 }).toArray();
  return rows
    .sort(
      (a, b) => priorities.indexOf(a.priority) - priorities.indexOf(b.priority),
    )
    .map(({ _id, ...todo }) => ({ ...todo, id: _id.toHexString() }));
}
