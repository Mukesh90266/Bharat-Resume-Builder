import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { resumeAPI } from '../services/api';
import { 
  History, Eye, Calendar, User, Mic, FileText, 
  Star, Loader2, AlertCircle, ArrowLeft 
} from 'lucide-react';

function VersionHistoryPage() {
  const { id } = useParams();
  const [versions, setVersions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadVersions();
  }, [id]);

  const loadVersions = async () => {
    try {
      const response = await resumeAPI.getVersions(id);
      if (response.success) {
        setVersions(response.versions);
      }
    } catch (error) {
      console.error('Error loading versions:', error);
      setError('Failed to load resume versions');
    } finally {
      setIsLoading(false);
    }
  };

  const getInputMethodIcon = (method) => {
    switch (method) {
      case 'voice':
        return <Mic className="h-4 w-4 text-blue-600" />;
      case 'form':
        return <FileText className="h-4 w-4 text-green-600" />;
      case 'mixed':
        return <User className="h-4 w-4 text-purple-600" />;
      default:
        return <FileText className="h-4 w-4 text-gray-600" />;
    }
  };

  const getInputMethodLabel = (method) => {
    switch (method) {
      case 'voice':
        return 'Voice Input';
      case 'form':
        return 'Form Input';
      case 'mixed':
        return 'Mixed Input';
      default:
        return 'Unknown';
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
          <span className="ml-2 text-lg">Loading versions...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center gap-3">
          <AlertCircle className="h-6 w-6 text-red-500 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-medium text-red-800">Error Loading Versions</h3>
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
          <History className="h-8 w-8 text-primary-600" />
          Version History
        </h1>
        <p className="text-lg text-gray-600">
          View all versions of your resume and track changes over time
        </p>
      </div>

      {versions.length === 0 ? (
        <div className="text-center py-12">
          <History className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">No Versions Found</h3>
          <p className="text-gray-600">This resume doesn't have any versions yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {versions.map((version, index) => (
            <div key={version._id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                      index === 0 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {index === 0 ? 'Latest' : `Version ${version.version}`}
                    </div>
                    
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      {getInputMethodIcon(version.inputMethod)}
                      {getInputMethodLabel(version.inputMethod)}
                    </div>
                    
                    {version.skillScore && (
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Star className="h-4 w-4 text-yellow-500" />
                        {version.skillScore}/10
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {version.personalDetails?.name || 'Unnamed Resume'}
                  </h3>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-medium text-gray-700 mb-1">Personal Details</h4>
                      <div className="text-sm text-gray-600">
                        {version.personalDetails?.city && (
                          <div>📍 {version.personalDetails.city}</div>
                        )}
                        {version.personalDetails?.phone && (
                          <div>📞 {version.personalDetails.phone}</div>
                        )}
                        {version.personalDetails?.age && (
                          <div>👤 {version.personalDetails.age} years old</div>
                        )}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium text-gray-700 mb-1">Summary</h4>
                      <div className="text-sm text-gray-600">
                        <div>💼 {version.experience?.length || 0} work experiences</div>
                        <div>🎓 {version.education?.length || 0} education entries</div>
                        <div>⚡ {version.skills?.length || 0} skills</div>
                        {version.comments?.length > 0 && (
                          <div>💬 {version.comments.length} comments</div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Created: {new Date(version.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                    
                    {version.updatedAt !== version.createdAt && (
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        Updated: {new Date(version.updatedAt).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    )}
                  </div>

                  {/* Skills Preview */}
                  {version.skills?.length > 0 && (
                    <div className="mt-3">
                      <h4 className="font-medium text-gray-700 mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-1">
                        {version.skills.slice(0, 5).map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="bg-primary-100 text-primary-800 px-2 py-1 rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                        {version.skills.length > 5 && (
                          <span className="text-xs text-gray-500 px-2 py-1">
                            +{version.skills.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <Link
                    to={`/preview/${version._id}`}
                    className="btn-primary text-sm px-4 py-2"
                  >
                    <Eye className="h-4 w-4" />
                    View
                  </Link>
                  
                  <Link
                    to={`/comments/${version._id}`}
                    className="btn-secondary text-sm px-4 py-2"
                  >
                    💬 Comments
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Stats */}
      {versions.length > 0 && (
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">
              {versions.length}
            </div>
            <div className="text-gray-600">Total Versions</div>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl font-bold text-success-600 mb-2">
              {versions.filter(v => v.inputMethod === 'voice').length}
            </div>
            <div className="text-gray-600">Voice Input</div>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl font-bold text-warning-600 mb-2">
              {versions.reduce((total, v) => total + (v.comments?.length || 0), 0)}
            </div>
            <div className="text-gray-600">Total Comments</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default VersionHistoryPage;