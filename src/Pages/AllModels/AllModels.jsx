import { useLoaderData } from "react-router";
import { ModelCard } from "../../components/ModelCard";
import { useEffect, useState } from "react";

const AllModels = () => {
  const data = useLoaderData();
  const [models, setModels] = useState(data);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");

  // 🔍 Debounced search effect
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchText.trim() === "") {
        // if input empty → show original data
        setModels(data);
        return;
      }

      setLoading(true);
      fetch(`https://3d-model-server.vercel.app/search?search=${searchText}`)
        .then((res) => res.json())
        .then((result) => {
          setModels(result);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }, 400); // 400ms debounce delay

    return () => clearTimeout(delayDebounce);
  }, [searchText, data]);

  return (
    <div>
      <div className="text-2xl text-center font-bold">All Models</div>
      <p className="text-center mb-10">Explore 3D models.</p>

      {/* 🔍 Search Input */}
      <div className="mt-5 mb-10 flex gap-2 justify-center">
        <label className="input rounded-full flex items-center gap-2 w-full max-w-md border border-gray-300 px-3">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            name="search"
            type="search"
            placeholder="Search models..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)} // 👈 live update
            className="flex-1 outline-none"
          />
        </label>
        {loading && <span className="text-gray-500 mt-2">Searching...</span>}
      </div>

      {/* 🔄 Show models or message */}
      <div className="grid grid-cols-3 lg:grid-cols-4 gap-3">
        {!loading && models.length === 0 ? (
          <div className="col-span-full text-center text-gray-500 font-medium">
            No result found 😔
          </div>
        ) : (
          models.map((model) => <ModelCard key={model._id} model={model} />)
        )}
      </div>
    </div>
  );
};

export default AllModels;
