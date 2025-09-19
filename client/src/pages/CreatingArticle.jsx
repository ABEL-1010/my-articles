import React, { useState } from 'react';
import { articleAPI } from '../api/article.js';
import { useAuth } from '../../context/useAuth.js';
import toast from 'react-hot-toast';

const CreatingArticle = () => {
  const [category, setCategory] = useState('');
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { authUser, token } = useAuth();
  console.log(authUser); // get logged in user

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
      const response = await articleAPI.create({
        title: topic,
        content,
        category,
        tags: [] // optional, you can add tags input later
      },
      { headers: { token } });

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
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Create New Article</h1>
        <p className="text-gray-600 mb-6">Share your knowledge and insights with our community</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category, Title, Content inputs remain unchanged */}
          {/* Submit Button */}
          <div className="flex justify-between items-center pt-4">
            <button
              type="button"
              onClick={() => { setCategory(''); setTopic(''); setContent(''); }}
              className="px-5 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
            >
              Clear All
            </button>
            
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-2 rounded-lg text-white font-medium ${
                isSubmitting ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {isSubmitting ? 'Publishing...' : 'Publish Article'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatingArticle;
