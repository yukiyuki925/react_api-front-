import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ROUTES } from "../const";

const getTask = async () => {
  const res = await fetch("http://localhost/api/tasks");
  const json = await res.json();
  return json;
};

export default function HomePage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await getTask();
        setTasks(data);
      } catch (error) {
        console.error("データ取得失敗:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  if (loading) return <p>読み込み中...</p>;

  return (
    <div className="py-6 sm:py-8 lg:py-12">
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        <Link to={ROUTES.CREATE} className="cursor-pointer hover:text-blue-500">
          タスクを作成する
        </Link>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-5">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex flex-col items-start gap-4 p-4 border rounded-lg shadow hover:shadow-lg transition"
            >
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-400">作成日</span>
                <span className="text-sm text-gray-400">{task.created_at}</span>
              </div>

              <h3 className="text-lg font-bold text-gray-800">
                <Link
                  to={`/tasks/${task.id}`}
                  className="transition duration-100 hover:text-indigo-500 active:text-indigo-600"
                >
                  {task.title}
                </Link>
              </h3>

              <p>{task.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
