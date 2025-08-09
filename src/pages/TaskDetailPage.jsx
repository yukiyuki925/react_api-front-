import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const editTask = async (title, description, id) => {
  const res = await fetch(`http://localhost/api/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify({ title, description }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
};

const deleteTask = async (id) => {
  await fetch(`http://localhost/api/tasks/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });
  return true;
};

export default function TaskDetailPage() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTask = async () => {
      const res = await fetch(`http://localhost/api/tasks/${id}`);
      const data = await res.json();
      setTask(data);
    };
    fetchTask();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await editTask(task.title, task.description, task.id);
    navigate("/");
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    await deleteTask(task.id);
    navigate("/");
  };

  if (!task) return <p>読み込み中...</p>;

  return (
    <>
      <div className="mx-auto max-w-xl mt-9">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              タイトル
            </label>
            <input
              value={task.title}
              onChange={(e) => setTask({ ...task, title: e.target.value })}
              className="block w-full rounded-md border border-black shadow-sm focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 py-1 px-1"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              概要
            </label>
            <input
              value={task.description}
              onChange={(e) =>
                setTask({ ...task, description: e.target.value })
              }
              className="block w-full rounded-md border border-black shadow-sm focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 py-1 px-1"
            />
          </div>
          <button className="rounded-lg border border-blue-500 bg-blue-500 px-5 py-2.5 text-center text-sm font-medium text-white shadow-sm transition-all hover:border-blue-700 hover:bg-blue-700 focus:ring focus:ring-blue-200 disabled:cursor-not-allowed disabled:border-blue-300 disabled:bg-blue-300">
            編集
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="ml-3 rounded-lg border border-red-500 bg-red-500 px-5 py-2.5 text-center text-sm font-medium text-white shadow-sm transition-all hover:border-red-700 hover:bg-red-700 focus:ring focus:ring-blue-200 disabled:cursor-not-allowed disabled:border-blue-300 disabled:bg-blue-300"
          >
            削除
          </button>
        </form>
      </div>
    </>
  );
}
