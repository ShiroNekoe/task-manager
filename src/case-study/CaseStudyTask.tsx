import { useMemo, useState } from "react";
import { useTasks } from "./useTasks";
import type { Task } from "./taskTypes";

export default function CaseStudyTasks() {
  const { visibleTasks, filter, setFilter, addTask, toggleTask, removeTask } =
    useTasks();

  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("medium");

  const canSubmit = useMemo(() => title.trim().length >= 3, [title]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    addTask(title, priority);
    setTitle("");
    setPriority("medium");
  }

  return (
  <div className="min-h-screen bg-gray-100 flex justify-center p-6">
    <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-lg">
      <h1 className="text-2xl font-bold mb-4">Task Manager</h1>

      <form onSubmit={onSubmit} className="flex gap-2 mb-4">
        <input
          className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder=""
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select
          className="border rounded-lg px-2"
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as Task["priority"])
          }
        >
          <option value="low"> low</option>
          <option value="medium"> medium</option>
          <option value="high">high</option>
        </select>
        <button
          type="submit"
          disabled={!canSubmit}
          className={`px-4 py-2 rounded-lg text-white font-semibold transition ${
            canSubmit
              ? "bg-blue-500 hover:bg-blue-600"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Tambah
        </button>
      </form>

      <div className="flex gap-2 mb-4">
        {(["all", "active", "done"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            disabled={filter === f}
            className={`px-3 py-1 rounded-lg capitalize ${
              filter === f
                ? "bg-black text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        {visibleTasks.map((t) => (
          <div
            key={t.id}
            className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTask(t.id)}
                className="w-4 h-4"
              />
              <span
                className={`${
                  t.done ? "line-through text-gray-400" : "text-black"
                }`}
              >
                {t.title}
              </span>
            </div>
            <span
          className={`text-xs font-bold px-2 py-1 rounded-lg ${
            t.priority === "high"
              ? "bg-red-200 text-red-700"
              : t.priority === "medium"
              ? "bg-yellow-200 text-yellow-700"
              : "bg-green-200 text-green-700"
          }`}
        >
          {t.priority}
        </span>
            <button
              onClick={() => removeTask(t.id)}
              className="text-red-500 hover:text-red-700 font-semibold"
            >
              Hapus
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

}
