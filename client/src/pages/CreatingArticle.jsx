import React, { useState } from 'react';

const CreatingArticle = () => {
  const [category, setCategory] = useState('');
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = [
    'Technology',
    'Health & Wellness',
    'Business',
    'Education',
    'Entertainment',
    'Sports',
    'Science',
    'Travel',
    'Food & Cooking',
    'Personal Development'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!category || !topic || !content) {
      alert('Please fill in all fields');
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Article submitted:', { category, topic, content });
      alert('Article submitted successfully!');
      setCategory('');
      setTopic('');
      setContent('');
      setIsSubmitting(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md p-6 md:p-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Create New Article</h1>
        <p className="text-gray-600 mb-6">Share your knowledge and insights with our community</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Category Selection */}
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Category *
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          
          {/* Topic Input */}
          <div>
            <label htmlFor="topic" className="block text-sm font-medium text-gray-700 mb-2">
              Article Topic/Title *
            </label>
            <input
              type="text"
              id="topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Enter a compelling title for your article"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          
          {/* Article Content */}
          <div>
            <label htmlFor="content" className="block text-sm font-medium text-gray-700 mb-2">
              Article Content *
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={12}
              placeholder="Write your article here... You can use markdown formatting for better presentation."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
              required
            />
          </div>
          
          {/* Word Count */}
          <div className="text-sm text-gray-500">
            Word count: {content.split(/\s+/).filter(Boolean).length}
          </div>
          
          {/* Formatting Tips */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-medium text-blue-800 mb-2">Formatting Tips</h3>
            <ul className="text-sm text-blue-700 list-disc list-inside space-y-1">
              <li>Use <strong>**bold**</strong> for important concepts</li>
              <li>Use <em>*italics*</em> for emphasis</li>
              <li>Create lists with dashes (-) or numbers (1., 2., etc.)</li>
              <li>Add headings with ## symbols</li>
            </ul>
          </div>
          
          {/* Submit Button */}
          <div className="flex justify-between items-center pt-4">
            <button
              type="button"
              onClick={() => {
                setCategory('');
                setTopic('');
                setContent('');
              }}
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