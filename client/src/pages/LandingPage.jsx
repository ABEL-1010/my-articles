import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const LandingPage = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch articles from backend
  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/articles'); // adjust backend URL if needed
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
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12 bg-gray-50">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">
          Articles that help <span className="underline decoration-yellow-500 decoration-4 underline-offset-8">Millions</span>
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto">
          Discover insightful content that empowers, educates, and inspires readers worldwide. 
          Join our community of knowledge seekers today.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <button className="bg-yellow-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition duration-300 transform hover:-translate-y-1">
            Explore Articles
          </button>
          <button
            className="border-2 border-yellow-600 text-blue-600 hover:bg-blue-50 font-semibold py-3 px-8 rounded-lg transition duration-300"
            onClick={() => navigate('/dashboard')}
          >
            Dashboard
          </button>
        </div>
      </div>

      {/* Features */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <div className="text-blue-600 text-4xl mb-4">📚</div>
          <h3 className="text-xl font-semibold mb-2">Diverse Topics</h3>
          <p>From technology to wellness, we cover what matters to you.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-md text-center">
          <div className="text-blue-600 text-4xl mb-4">✍️</div>
          <h3 className="text-xl font-semibold mb-2">Expert Writers</h3>
          <p>Learn from industry professionals and thought leaders.</p>
        </div>
      </div>

      {/* Articles Section */}
      <div className="mt-16 max-w-6xl w-full">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Latest Articles</h2>

        {loading ? (
          <p className="text-center text-gray-500">Loading articles...</p>
        ) : articles.length === 0 ? (
          <p className="text-center text-gray-500">No articles published yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map(article => (
              <div key={article._id} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
                <h3 className="text-xl font-semibold mb-2">{article.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-4">{article.content}</p>
                <p className="text-sm text-gray-500 mb-2">Category: {article.category}</p>
                <p className="text-sm text-gray-500">By: {article.writerId?.fullName || 'Unknown'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LandingPage;
