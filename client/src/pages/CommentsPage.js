import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { resumeAPI } from '../services/api';
import { 
  MessageSquare, Plus, Calendar, ArrowLeft, 
  Loader2, AlertCircle, Send 
} from 'lucide-react';

function CommentsPage() {
  const { id } = useParams();
  const [resume, setResume] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadResume();
  }, [id]);

  const loadResume = async () => {
    try {
      const response = await resumeAPI.getById(id);
      if (response.success) {
        setResume(response.resume);
      }
    } catch (error) {
      console.error('Error loading resume:', error);
      setError('Failed to load resume');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) {
      setError('Please enter a comment');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const response = await resumeAPI.addComment(id, newComment.trim());
      if (response.success) {
        setResume(response.resume);
        setNewComment('');
      }
    } catch (error) {
      console.error('Error adding comment:', error);
      setError('Failed to add comment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const suggestedComments = [
    "Add salary expectation",
    "Fix spelling errors",
    "Add photo proof",
    "Include more work details",
    "Add certification details",
    "Update contact information",
    "Add language proficiency levels",
    "Include project details"
  ];

  const addSuggestedComment = (comment) => {
    setNewComment(comment);
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
          <span className="ml-2 text-lg">Loading comments...</span>
        </div>
      </div>
    );
  }

  if (error && !resume) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center gap-3">
          <AlertCircle className="h-6 w-6 text-red-500 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-medium text-red-800">Error Loading Resume</h3>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <Link
          to={`/preview/${id}`}
          className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 mb-4"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Resume
        </Link>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4 flex items-center gap-3">
          <MessageSquare className="h-8 w-8 text-primary-600" />
          Comments & Notes
        </h1>
        <p className="text-lg text-gray-600">
          Add notes and feedback for resume improvements
        </p>
        
        {resume && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-medium text-gray-900">
              Resume: {resume.personalDetails?.name || 'Unnamed Resume'}
            </h3>
            <p className="text-sm text-gray-600">
              Version {resume.version} • Created {new Date(resume.createdAt).toLocaleDateString()}
            </p>
          </div>
        )}
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Add Comment Form */}
        <div className="lg:col-span-2">
          <div className="card mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Add New Comment
            </h2>
            
            <form onSubmit={handleAddComment}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Comment or Note
                </label>
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="input-field"
                  rows="4"
                  placeholder="Enter your comment, suggestion, or note here..."
                  disabled={isSubmitting}
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting || !newComment.trim()}
                className="btn-primary"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Adding Comment...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Add Comment
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Comments List */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <MessageSquare className="h-5 w-5" />
              All Comments ({resume?.comments?.length || 0})
            </h2>

            {resume?.comments?.length > 0 ? (
              <div className="space-y-4">
                {resume.comments
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .map((comment, index) => (
                    <div key={index} className="card border-l-4 border-l-primary-500">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="h-4 w-4" />
                          {new Date(comment.createdAt).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </div>
                        <span className="bg-primary-100 text-primary-800 px-2 py-1 rounded-full text-xs">
                          #{resume.comments.length - index}
                        </span>
                      </div>
                      <p className="text-gray-800 leading-relaxed">{comment.text}</p>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <MessageSquare className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-900 mb-2">No Comments Yet</h3>
                <p className="text-gray-600">
                  Be the first to add a comment or note to this resume.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  to={`/preview/${id}`}
                  className="btn-secondary w-full text-sm"
                >
                  View Resume
                </Link>
                <Link
                  to={`/versions/${id}`}
                  className="btn-secondary w-full text-sm"
                >
                  Version History
                </Link>
              </div>
            </div>

            {/* Suggested Comments */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Suggested Comments
              </h3>
              <div className="space-y-2">
                {suggestedComments.map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => addSuggestedComment(suggestion)}
                    className="w-full text-left p-3 text-sm bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    disabled={isSubmitting}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>

            {/* Comment Guidelines */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Comment Guidelines
              </h3>
              <div className="text-sm text-gray-600 space-y-2">
                <p>• Be specific about improvements needed</p>
                <p>• Mention missing information</p>
                <p>• Suggest formatting changes</p>
                <p>• Note spelling or grammar errors</p>
                <p>• Recommend additional skills or experience</p>
              </div>
            </div>

            {/* Stats */}
            {resume && (
              <div className="card">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Resume Stats</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Version:</span>
                    <span className="font-medium">{resume.version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Comments:</span>
                    <span className="font-medium">{resume.comments?.length || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Input Method:</span>
                    <span className="font-medium capitalize">{resume.inputMethod}</span>
                  </div>
                  {resume.skillScore && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Skill Score:</span>
                      <span className="font-medium">{resume.skillScore}/10</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommentsPage;