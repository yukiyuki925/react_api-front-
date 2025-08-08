import { useRef } from "react";
import { useNavigate } from "react-router-dom";

const createTask = async (title, description) => {
  const res = await fetch(`http://localhost/api/tasks`, {
    method: "POST",
    body: JSON.stringify({ title, description }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  return res.json();
};

const CreatePage = () => {
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTask(titleRef.current?.value, descriptionRef.current?.value);
    navigate("/");
  };
  return (
    <>
      <div className="mx-auto max-w-xl mt-9">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              タイトル
            </label>
            <input
              ref={titleRef}
              id="example1"
              className="block w-full rounded-md border border-black shadow-sm focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 py-1"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              概要
            </label>
            <input
              ref={descriptionRef}
              id="example2"
              className="block w-full rounded-md border border-black shadow-sm focus:border-blue-400 focus:ring focus:ring-blue-200 focus:ring-opacity-50 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500 py-1"
            />
          </div>
          <button className="rounded-lg border border-blue-500 bg-blue-500 px-5 py-2.5 text-center text-sm font-medium text-white shadow-sm transition-all hover:border-blue-700 hover:bg-blue-700 focus:ring focus:ring-blue-200 disabled:cursor-not-allowed disabled:border-blue-300 disabled:bg-blue-300">
            作成
          </button>
        </form>
      </div>
    </>
  );
};

export default CreatePage;
