import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Input,
  Tag,
  Select,
  Button,
  Switch,
  Pagination,
  Tooltip,
  Spin,
} from "antd";
import { Search, Flame, TrendingUp, Star, Clock } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const { Option } = Select;

export default function Problems() {
  const navigate = useNavigate();
    const API_URL = import.meta.env.VITE_API_URL;

  const [problems, setProblems] = useState([]);
  const [filteredProblems, setFilteredProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchText, setSearchText] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("latest");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const [viewDark, setViewDark] = useState(true);

  const categories = useMemo(
    () => ["All", "Array", "String", "Math", "DP", "Hash", "Greedy", "Graph"],
    []
  );

  

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        const res = await axios.get(`${API_URL}/api/problems`);
        const arr = Array.isArray(res.data.problems) ? res.data.problems : [];

        const normalized = arr.map((p) => ({
          _id: p._id,
          title: p.title || "Untitled",
          description: p.description || "",
          difficulty: p.difficulty?.toLowerCase() || "easy",
          tags: p.tags || [],
          createdAt: p.createdAt || Date.now(),
          solvedCount: p.solvedCount || 0,
          ...p,
        }));

        setProblems(normalized);
        setFilteredProblems(normalized);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => applyFilters(), 200);
    return () => clearTimeout(timer);
  }, [searchText, difficulty, category, sortBy, problems]);

  const applyFilters = useCallback(() => {
    let arr = [...problems];

    if (difficulty !== "all") arr = arr.filter((p) => p.difficulty === difficulty);

    if (category !== "all") arr = arr.filter((p) => p.tags.includes(category));

    if (searchText.trim()) {
      const q = searchText.toLowerCase();
      arr = arr.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (sortBy === "latest")
      arr.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    else if (sortBy === "difficulty") {
      const map = { easy: 0, medium: 1, hard: 2 };
      arr.sort((a, b) => map[a.difficulty] - map[b.difficulty]);
    } else if (sortBy === "most_solved")
      arr.sort((a, b) => (b.solvedCount || 0) - (a.solvedCount || 0));

    setFilteredProblems(arr);
    setPage(1);
  }, [problems, difficulty, category, searchText, sortBy]);

  const diffColor = (d) =>
    d === "easy" ? "#4ADE80" : d === "medium" ? "#F59E0B" : "#EF4444";

  const shown = filteredProblems.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div
      className={`min-h-screen transition duration-300 ${
        viewDark
          ? "bg-[#0b0b10] text-gray-200"
          : "bg-white text-gray-900"
      }`}
    >
      {/* ---- TOP BAR ---- */}
      <div
        className={`px-6 py-4 flex items-center justify-between sticky top-0 z-20 border-b ${
          viewDark
            ? "bg-[#0f0f16]/80 border-[#20202a] backdrop-blur-xl"
            : "bg-white"
        }`}
      >
        <div className="flex items-center gap-3">
          {/* Search Input */}
          <div
            className={`flex items-center gap-2 px-3 py-2 rounded-xl transition ${
              viewDark
                ? "bg-[#15151f] border border-[#262634]"
                : "bg-gray-100"
            }`}
          >
            <Search size={18} className="text-gray-400" />
            <Input
              placeholder="Search problems..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              bordered={false}
              style={{ width: 220 }}
              className={`${viewDark && "bg-transparent text-gray-200"}`}
            />
          </div>

          {/* Filters */}
          <Select value={difficulty} onChange={setDifficulty} className="!w-32">
            <Option value="all">All</Option>
            <Option value="easy">Easy</Option>
            <Option value="medium">Medium</Option>
            <Option value="hard">Hard</Option>
          </Select>

          <Select value={category} onChange={setCategory} className="!w-40">
            <Option value="all">All Categories</Option>
            {categories.map((c) => (
              <Option key={c} value={c === "All" ? "all" : c}>
                {c}
              </Option>
            ))}
          </Select>

          <Select value={sortBy} onChange={setSortBy} className="!w-40">
            <Option value="latest">Latest</Option>
            <Option value="most_solved">Most Solved</Option>
            <Option value="difficulty">Difficulty</Option>
          </Select>
        </div>

        <Tooltip title="Dark / Light Mode">
          <Switch checked={viewDark} onChange={setViewDark} />
        </Tooltip>
      </div>

      {/* ---- Highlight Row ---- */}
      <div className="max-w-6xl mx-auto px-6 mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[ 
          { icon: <Flame size={30} />, text: "Trending" },
          { icon: <TrendingUp size={30} />, text: "Most Solved" },
          { icon: <Clock size={30} />, text: "Recently Added" },
          { icon: <Star size={30} />, text: "Recommended" },
        ].map((box, i) => (
          <div
            key={i}
            className={`p-5 rounded-xl cursor-pointer border transition group ${
              viewDark
                ? "bg-[#141421] border-[#22222f] hover:border-purple-500/70"
                : "bg-white border-gray-200 hover:border-purple-500"
            }`}
          >
            <div className="text-purple-400 group-hover:scale-110 transition">
              {box.icon}
            </div>
            <h3 className="mt-3 text-lg font-semibold">{box.text}</h3>
            <p className="text-gray-400 text-xs">Explore curated problems</p>
          </div>
        ))}
      </div>

      {/* ---- Problem List ---- */}
      <div className="max-w-5xl mx-auto mt-6">
        {loading ? (
          <div className="flex justify-center py-20">
            <Spin size="large" />
          </div>
        ) : shown.length > 0 ? (
          <>
            <div
              className={`divide-y ${
                viewDark ? "divide-[#1b1c22]" : "divide-gray-200"
              }`}
            >
              {shown.map((p) => (
                <div
                  key={p._id}
                  className={`flex items-center justify-between px-5 py-4 cursor-pointer rounded-lg transition ${
                    viewDark
                      ? "hover:bg-[#141421]"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <div onClick={() => navigate(`/problems/${p._id}`)}>
                    <h2 className="text-lg font-semibold">{p.title}</h2>
                    <div className="flex gap-2 mt-1">
                      {p.tags.slice(0, 3).map((t) => (
                        <Tag
                          key={t}
                          color="purple"
                          className="px-2 py-1 rounded-lg text-xs"
                        >
                          {t}
                        </Tag>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <Tag color={diffColor(p.difficulty)} className="font-semibold">
                      {p.difficulty.toUpperCase()}
                    </Tag>
                    <Button
                      type="primary"
                      style={{
                        background: "linear-gradient(to right, #7c3aed, #b026ff)",
                        border: "none",
                      }}
                      onClick={() => navigate(`/problems/${p._id}`)}
                    >
                      Solve
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end mt-6 pb-10 px-4">
              <Pagination
                current={page}
                total={filteredProblems.length}
                pageSize={pageSize}
                onChange={(pNum, pSize) => {
                  setPage(pNum);
                  setPageSize(pSize);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                showSizeChanger
                pageSizeOptions={[10, 20, 30, 50]}
              />
            </div>
          </>
        ) : (
          <div className="text-center py-20 text-gray-500">No problems found.</div>
        )}
      </div>
    </div>
  );
}
