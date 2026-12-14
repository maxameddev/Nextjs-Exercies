"use client";
import { useActionState, useEffect, useState } from "react";
import { mutate, search } from "./actions";
import type { Todo } from "./database";
type Row = Todo & { id: string };
function PrioritySelect({ value = "medium" }: { value?: Todo["priority"] }) {
  return (
    <select aria-label="Priority" name="priority" defaultValue={value}>
      <option value="high">High</option>
      <option value="medium">Medium</option>
      <option value="low">Low</option>
    </select>
  );
}
function Feedback({
  result,
  pending,
}: {
  result: { error?: string; message?: string };
  pending: boolean;
}) {
  return (
    <output role={result.error ? "alert" : "status"}>
      {pending ? "Working…" : result.error || result.message}
    </output>
  );
}
function relative(date: Date, now: number) {
  const seconds = Math.floor((now - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  const [size, unit] =
    seconds >= 86400
      ? [86400, "day"]
      : seconds >= 3600
        ? [3600, "hour"]
        : [60, "minute"];
  const count = Math.floor(seconds / Number(size));
  return count + " " + unit + (count === 1 ? "" : "s") + " ago";
}
function Task({ task, now }: { task: Row; now: number }) {
  const [result, action, pending] = useActionState(mutate, {});
  return (
    <form className="card" action={action}>
      <div className="row">
        <input
          type="checkbox"
          name="id"
          value={task.id}
          form="bulk"
          aria-label={"Select " + task.title}
        />
        <small>{task.completed ? "Complete" : "Incomplete"}</small>
        <time dateTime={task.createdAt.toISOString()}>
          Created {relative(task.createdAt, now)} · Updated{" "}
          {relative(task.updatedAt, now)}
        </time>
      </div>
      <input type="hidden" name="id" value={task.id} />
      <div className="row" key={task.updatedAt.toISOString()}>
        <input
          aria-label="Task title"
          name="title"
          defaultValue={task.title}
          maxLength={160}
        />
        <PrioritySelect value={task.priority} />
        <button disabled={pending} name="operation" value="edit">
          Save
        </button>
        <button
          disabled={pending}
          name="operation"
          value={task.completed ? "incomplete" : "complete"}
        >
          {task.completed ? "Reopen" : "Complete"}
        </button>
        <button
          disabled={pending}
          name="operation"
          value="delete"
          className="danger"
        >
          Delete
        </button>
      </div>
      <Feedback result={result} pending={pending} />
    </form>
  );
}
export default function Board({
  rows,
  q,
  status,
  unavailable,
}: {
  rows: Row[];
  q: string;
  status: string;
  unavailable: boolean;
}) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);
  const [addResult, add, adding] = useActionState(mutate, {});
  const [filterResult, filter, searching] = useActionState(search, {});
  const [bulkResult, bulk, busy] = useActionState(mutate, {});
  return (
    <>
      <form className="card" action={add}>
        <div className="row">
          <input
            name="title"
            placeholder="New task"
            aria-label="New task"
            maxLength={160}
            required
          />
          <PrioritySelect />
          <button disabled={adding || unavailable} name="operation" value="add">
            Add task
          </button>
        </div>
        <Feedback result={addResult} pending={adding} />
      </form>
      <form className="card" action={filter} key={JSON.stringify([q, status])}>
        <div className="row">
          <input
            name="q"
            aria-label="Search"
            placeholder="Search tasks"
            defaultValue={q}
            maxLength={100}
          />
          <select name="status" aria-label="Status" defaultValue={status}>
            <option value="all">All tasks</option>
            <option value="complete">Complete</option>
            <option value="incomplete">Incomplete</option>
          </select>
          <button disabled={searching}>Search</button>
          <a href="/exercise-4">Reset</a>
        </div>
        <Feedback result={filterResult} pending={searching} />
      </form>
      <form id="bulk" className="card" action={bulk}>
        <div className="row">
          <strong>Selected tasks</strong>
          {["complete", "incomplete", "delete"].map((op) => (
            <button
              className={op === "delete" ? "danger" : ""}
              key={op}
              name="operation"
              value={op}
              disabled={!rows.length || busy}
            >
              {op === "delete" ? "Delete selected" : "Mark " + op}
            </button>
          ))}
        </div>
        <Feedback result={bulkResult} pending={busy} />
      </form>
      {!unavailable && !rows.length && <p>No tasks found.</p>}
      {rows.map((task) => (
        <Task key={task.id} task={task} now={now} />
      ))}
    </>
  );
}
