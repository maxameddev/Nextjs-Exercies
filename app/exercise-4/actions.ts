"use server";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { todos, priorities } from "./database";
type Result = { error?: string; message?: string };
const path = "/exercise-4";
export async function search(_: Result, data: FormData): Promise<Result> {
  const q = String(data.get("q") ?? "").trim();
  const status = String(data.get("status"));
  if (q.length > 100 || !["all", "complete", "incomplete"].includes(status))
    return { error: "Invalid filter or search longer than 100 characters." };
  redirect(path + "?" + new URLSearchParams({ q, status }));
}
export async function mutate(_: Result, data: FormData): Promise<Result> {
  const operation = data.get("operation");
  const ids = data.getAll("id").map(String);
  if (
    operation !== "add" &&
    (!ids.length || ids.some((id) => !/^[a-f0-9]{24}$/i.test(id)))
  )
    return { error: "Select valid tasks first." };
  const filter = { _id: { $in: ids.map((id) => new ObjectId(id)) } };
  const updatedAt = new Date();
  let message: string;
  try {
    if (operation === "add" || operation === "edit") {
      const title = String(data.get("title") ?? "").trim();
      const priority = priorities.find((p) => p === data.get("priority"));
      if (!title || title.length > 160 || !priority)
        return {
          error: "Enter a title of 1–160 characters and choose a priority.",
        };
      if (operation === "add") {
        await todos().insertOne({
          title,
          priority,
          completed: false,
          createdAt: updatedAt,
          updatedAt,
        });
        message = "Task added.";
      } else {
        if (ids.length !== 1) return { error: "Edit one task at a time." };
        const result = await todos().updateOne(filter, {
          $set: { title, priority, updatedAt },
        });
        if (!result.matchedCount) return { error: "Task no longer exists." };
        message = "Task saved.";
      }
    } else if (operation === "delete") {
      const result = await todos().deleteMany(filter);
      message = "Deleted: " + result.deletedCount;
    } else if (operation === "complete" || operation === "incomplete") {
      const result = await todos().updateMany(filter, {
        $set: { completed: operation === "complete", updatedAt },
      });
      message = "Updated: " + result.matchedCount;
    } else return { error: "Unknown operation." };
  } catch {
    return { error: "Could not save changes. Check the MongoDB connection." };
  }
  revalidatePath(path);
  return { message };
}
