import React, { useState } from 'react';
import api from '../api/axios.js';
import { useAuth } from '../../context/useAuth.js';
import toast from 'react-hot-toast';

const CreatingArticle = () => {
  const [category, setCategory] = useState('');
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { authUser, token } = useAuth();
  console.log(authUser);

  const Categories = [
    'Technology','Health & Wellness','Business','Education','Entertainment',
    'Sports','Science','Travel','Food & Cooking','Personal Development'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!category || !topic || !content) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await api.post(
        "/api/articles/create",
        {
          title: topic,
          content,
          category,
          tags: []
        },
        {
          headers: {  Authorization: token }
        }
        
      );
      console.log("Response from backend:", response.data);

      if (response.data.success) {
        toast.success('Article published successfully!');
        setCategory('');
        setTopic('');
        setContent('');
      }
    } catch (error) {
      console.error("Article submission error:", error);
      toast.error(error.response?.data?.message || 'Failed to publish article');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white py-8 px-4">
      <div className="max-w-4xl mx-auto bg-gray-900 rounded-xl shadow-md p-6 md:p-8">
        <h1 className="text-3xl font-bold mb-2">Create New Article</h1>
        <p className="text-gray-300 mb-6">Share your knowledge and insights with our community</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category */}
          <div>
            <label className="block mb-2 font-medium">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-2 rounded-lg bg-gray-800 text-white"
            >
              <option value="">Select Category</option>
              {Categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Topic */}
          <div>
            <label className="block mb-2 font-medium">Title / Topic</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-2 rounded-lg bg-gray-800 text-white"
              placeholder="Enter article title"
            />
          </div>

          {/* Content */}
          <div>
            <label className="block mb-2 font-medium">Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-2 rounded-lg bg-gray-800 text-white h-40"
              placeholder="Write your article here..."
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex justify-between items-center pt-4">
            <button
              type="button"
              onClick={() => { setCategory(''); setTopic(''); setContent(''); }}
              className="px-5 py-2 border border-gray-600 rounded-lg hover:bg-gray-700"
            >
              Clear All
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-2 rounded-lg font-medium ${
                isSubmitting ? 'bg-gray-600' : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              {isSubmitting ? 'Publishing...' : 'Publish Article'}
            </button>
          </div>
        </form>

        {/* Live Preview */}
        
      </div>
    </div>
  );
};

export default CreatingArticle;
