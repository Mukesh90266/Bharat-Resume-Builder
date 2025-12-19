import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { publicAPI } from '../services/api';
import { 
  MapPin, Phone, Calendar, Star, Award, 
  Briefcase, GraduationCap, Loader2, AlertCircle 
} from 'lucide-react';

function PublicProfilePage() {
  const { publicId } = useParams();
  const [resume, setResume] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPublicResume();
  }, [publicId]);

  const loadPublicResume = async () => {
    try {
      const response = await publicAPI.getByPublicId(publicId);
      if (response.success) {
        setResume(response.resume);
      }
    } catch (error) {
      console.error('Error loading public resume:', error);
      setError('Resume not found or no longer available');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary-600 mx-auto mb-4" />
          <p className="text-lg text-gray-600">Loading resume...</p>
        </div>
      </div>
    );
  }

  if (error || !resume) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-red-800 mb-2">Resume Not Found</h2>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile-friendly header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center">
            {resume.personalDetails.photo && (
              <img
                src={resume.personalDetails.photo}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover border-4 border-white mx-auto mb-4"
              />
            )}
            <h1 className="text-3xl font-bold mb-2">
              {resume.personalDetails.name}
            </h1>
            <div className="flex flex-wrap justify-center gap-4 text-primary-100 mb-4">
              {resume.personalDetails.city && (
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {resume.personalDetails.city}
                </div>
              )}
              {resume.personalDetails.phone && (
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  {resume.personalDetails.phone}
                </div>
              )}
              {resume.personalDetails.age && (
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {resume.personalDetails.age} years old
                </div>
              )}
            </div>
            {resume.skillScore && (
              <div className="flex items-center justify-center gap-2">
                <Star className="h-5 w-5 text-yellow-300" />
                <span className="text-lg font-medium">
                  Skill Score: {resume.skillScore}/10
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Languages */}
          {resume.personalDetails.languageSpoken?.length > 0 && (
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-600" />
                Languages
              </h2>
              <div className="flex flex-wrap gap-2">
                {resume.personalDetails.languageSpoken.map((lang, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Experience */}
          {resume.experience?.length > 0 && (
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary-600" />
                Work Experience
              </h2>
              <div className="space-y-4">
                {resume.experience.map((exp, index) => (
                  <div key={index} className="border-l-4 border-l-primary-500 pl-4 py-2">
                    <h3 className="text-lg font-semibold text-gray-900">{exp.jobTitle}</h3>
                    <p className="text-primary-600 font-medium text-lg">{exp.employer}</p>
                    <p className="text-gray-600">{exp.duration}</p>
                    {exp.description && (
                      <p className="text-gray-700 mt-2">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {resume.education?.length > 0 && (
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-success-600" />
                Education
              </h2>
              <div className="space-y-4">
                {resume.education.map((edu, index) => (
                  <div key={index} className="border-l-4 border-l-success-500 pl-4 py-2">
                    <h3 className="text-lg font-semibold text-gray-900">{edu.level}</h3>
                    <p className="text-success-600 font-medium text-lg">{edu.institution}</p>
                    <div className="text-gray-600">
                      {edu.year && <span>Year: {edu.year}</span>}
                      {edu.year && edu.percentage && <span> | </span>}
                      {edu.percentage && <span>Grade: {edu.percentage}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {resume.skills?.length > 0 && (
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Award className="h-5 w-5 text-warning-600" />
                Skills & Abilities
              </h2>
              <div className="flex flex-wrap gap-3">
                {resume.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="bg-primary-100 text-primary-800 px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Expected Salary */}
          {resume.expectedSalary && (
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Expected Salary</h2>
              <p className="text-lg font-medium text-gray-700">{resume.expectedSalary}</p>
            </div>
          )}

          {/* Footer */}
          <div className="text-center py-8">
            <div className="bg-primary-50 rounded-lg p-6">
              <p className="text-gray-600 mb-4">
                This resume was created using
              </p>
              <h3 className="text-2xl font-bold text-primary-600 mb-2">
                Bharat Resume Builder
              </h3>
              <p className="text-gray-600">
                Create your professional resume with voice input and AI assistance
              </p>
              <a
                href="/"
                className="inline-block mt-4 btn-primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                Create Your Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PublicProfilePage;