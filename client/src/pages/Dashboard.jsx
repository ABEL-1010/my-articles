import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import axios from "axios";
import Header from "../component/Header";
import {
  HomeIcon,
  PlusCircleIcon,
  ChartBarIcon,
  ArrowLeftOnRectangleIcon,
  PencilIcon,
  TrashIcon,
  ShareIcon,
} from "@heroicons/react/24/outline";

import companyLogo from "../assets/react.svg"; // replace with your logo path

const Dashboard = () => {
  const navigate = useNavigate();
  const { authUser, logout, token } = useAuth();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  // Fetch user's articles
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/articles/user",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (response.data.success) {
          setArticles(response.data.articles);
        }
      } catch (error) {
        console.error("Error fetching articles:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [token]);

  const handleEdit = (id) => {
    navigate(`/edit-article/${id}`);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this article?")) return;

    try {
      const response = await axios.delete(
        `http://localhost:5000/api/articles/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.data.success) {
        setArticles((prev) => prev.filter((article) => article._id !== id));
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const handleShare = (id) => {
    const articleUrl = `${window.location.origin}/article/${id}`;
    navigator.clipboard.writeText(articleUrl);
    alert("Article URL copied to clipboard!");
  };

  return (
    <div className="h-screen bg-black flex flex-col">
      {/* ✅ Header fixed at very top, spanning full width */}
      <div className="fixed top-0 left-0 right-0 z-30 bg-black text-white">
        <Header />
      </div>
  
      <div className="flex flex-1 pt-16"> {/* pt-16 = header height */}
        {/* Sidebar */}
        <aside className="w-64 bg-gray-900 fixed top-16 bottom-0 shadow-md flex flex-col justify-between z-20">
          <div>
            {/* Profile */}
            <div className="p-6 border-b flex flex-col items-center">
              <img
                src={companyLogo}
                alt="Company Logo"
                className="h-16 w-16 object-contain mb-4"
              />
              <h2 className="text-xl font-bold text-white">{authUser?.fullName}</h2>
              <p className="text-sm text-white">{authUser?.email}</p>
            </div>
  
            {/* Navigation */}
            <nav className="mt-6">
              <button
                onClick={() => navigate("/dashboard")}
                className="flex items-center w-full px-6 py-3 text-white hover:bg-gray-700"
              >
                <HomeIcon className="h-5 w-5 mr-2" />
                Dashboard
              </button>
              <button
                onClick={() => navigate("/CreateArticle")}
                className="flex items-center w-full px-6 py-3 text-white hover:bg-gray-700"
              >
                <PlusCircleIcon className="h-5 w-5 mr-2" />
                Create Article
              </button>
              <button
                onClick={() => navigate("/analytics")}
                className="flex items-center w-full px-6 py-3 text-white hover:bg-gray-700"
              >
                <ChartBarIcon className="h-5 w-5 mr-2" />
                Analytics
              </button>
            </nav>
          </div>
  
          {/* Logout */}
          <div className="p-6">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              <ArrowLeftOnRectangleIcon className="h-5 w-5 mr-2" />
              Logout
            </button>
          </div>
        </aside>
  
        {/* Main Content */}
        <div className="flex-1 ml-64 p-8 overflow-y-auto bg-black text-white">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl text-green-500">
              Welcome,{" "}
              <span className="underline decoration-green-500 decoration-4 underline-offset-4">
                {authUser?.fullName}
              </span>
            </h1>
          </div>
  
          {/* User Articles */}
          <div className="mt-8">
            <h2 className="text-2xl mb-4">Your Articles</h2>
            {loading ? (
              <p>Loading articles...</p>
            ) : articles.length === 0 ? (
              <p>You have not published any articles yet.</p>
            ) : (
              <div className="space-y-2">
                {articles.map((article) => (
                  <div
                    key={article._id}
                    className="flex items-center justify-between bg-gray-800 p-3 rounded"
                  >
                    <span className="truncate">{article.title}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(article._id)}
                        className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700 flex items-center gap-1"
                      >
                        <PencilIcon className="h-4 w-4" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(article._id)}
                        className="bg-red-600 px-3 py-1 rounded hover:bg-red-700 flex items-center gap-1"
                      >
                        <TrashIcon className="h-4 w-4" /> Delete
                      </button>
                      <button
                        onClick={() => handleShare(article._id)}
                        className="bg-green-600 px-3 py-1 rounded hover:bg-green-700 flex items-center gap-1"
                      >
                        <ShareIcon className="h-4 w-4" /> Share
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
  

export default Dashboard;
