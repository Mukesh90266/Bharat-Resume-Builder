import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { resumeAPI } from '../services/api';
import StepIndicator from '../components/StepIndicator';
import { 
  Download, Share2, Edit, History, MessageSquare, 
  Star, MapPin, Phone, Calendar, Loader2, AlertCircle 
} from 'lucide-react';
import jsPDF from 'jspdf';

function PreviewPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentResume, dispatch } = useResume();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');

  useEffect(() => {
    console.log('🔍 PreviewPage useEffect - ID:', id, 'Current Resume:', currentResume);
    if (id && !currentResume) {
      console.log('📞 Loading resume for ID:', id);
      loadResume();
    }
    if (currentResume?.qrCodeUrl) {
      setQrCodeUrl(currentResume.qrCodeUrl);
    }
  }, [id, currentResume]);

  const loadResume = async () => {
    console.log('📡 Loading resume with ID:', id);
    setIsLoading(true);
    try {
      const response = await resumeAPI.getById(id);
      console.log('📥 Resume API Response:', response);
      if (response.success) {
        console.log('✅ Resume loaded successfully:', response.resume);
        dispatch({ type: 'SET_CURRENT_RESUME', payload: response.resume });
        setQrCodeUrl(response.resume.qrCodeUrl);
      } else {
        console.error('❌ API returned success: false', response);
        setError(response.message || 'Failed to load resume');
      }
    } catch (error) {
      console.error('❌ Error loading resume:', error);
      setError('Failed to load resume');
    } finally {
      setIsLoading(false);
    }
  };

  const generatePDF = () => {
    if (!currentResume) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const margin = 20;
    let yPosition = margin;

    // Helper function to add text with word wrap
    const addText = (text, x, y, maxWidth, fontSize = 12) => {
      if (!text) return y;
      doc.setFontSize(fontSize);
      const lines = doc.splitTextToSize(text.toString(), maxWidth);
      doc.text(lines, x, y);
      return y + (lines.length * (fontSize * 0.5));
    };

    // Header with name
    doc.setFontSize(28);
    doc.setFont('helvetica', 'bold');
    const name = currentResume.personalDetails?.name || 'Resume';
    doc.text(name, margin, yPosition);
    yPosition += 20;

    // Contact Info (without emojis)
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    
    if (currentResume.personalDetails?.city) {
      doc.text(`Location: ${currentResume.personalDetails.city}`, margin, yPosition);
      yPosition += 8;
    }
    
    if (currentResume.personalDetails?.phone) {
      doc.text(`Phone: ${currentResume.personalDetails.phone}`, margin, yPosition);
      yPosition += 8;
    }
    
    if (currentResume.personalDetails?.age) {
      doc.text(`Age: ${currentResume.personalDetails.age} years old`, margin, yPosition);
      yPosition += 8;
    }
    
    yPosition += 10;

    // Skill Score
    if (currentResume.skillScore) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(`Skill Score: ${currentResume.skillScore}/10`, margin, yPosition);
      yPosition += 15;
    }

    // Languages
    if (currentResume.personalDetails?.languageSpoken?.length > 0) {
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('LANGUAGES', margin, yPosition);
      yPosition += 10;
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      const languages = currentResume.personalDetails.languageSpoken.join(', ');
      yPosition = addText(languages, margin, yPosition, pageWidth - 2 * margin);
      yPosition += 15;
    }

    // Experience
    if (currentResume.experience?.length > 0) {
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('WORK EXPERIENCE', margin, yPosition);
      yPosition += 10;

      currentResume.experience.forEach((exp) => {
        if (exp.jobTitle && exp.employer) {
          doc.setFontSize(14);
          doc.setFont('helvetica', 'bold');
          doc.text(`${exp.jobTitle}`, margin, yPosition);
          yPosition += 8;
          
          doc.setFontSize(12);
          doc.setFont('helvetica', 'normal');
          doc.text(`Company: ${exp.employer}`, margin, yPosition);
          yPosition += 6;
          
          if (exp.duration) {
            doc.text(`Duration: ${exp.duration}`, margin, yPosition);
            yPosition += 6;
          }
          
          if (exp.description) {
            yPosition = addText(`Description: ${exp.description}`, margin, yPosition, pageWidth - 2 * margin);
          }
          yPosition += 10;
        }
      });
    }

    // Education
    if (currentResume.education?.length > 0) {
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('EDUCATION', margin, yPosition);
      yPosition += 10;

      currentResume.education.forEach((edu) => {
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(`${edu.level}`, margin, yPosition);
        yPosition += 8;
        
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text(`Institution: ${edu.institution}`, margin, yPosition);
        yPosition += 6;
        
        if (edu.year) {
          doc.text(`Year: ${edu.year}`, margin, yPosition);
          yPosition += 6;
        }
        
        if (edu.percentage) {
          doc.text(`Grade: ${edu.percentage}`, margin, yPosition);
          yPosition += 6;
        }
        yPosition += 8;
      });
    }

    // Skills
    if (currentResume.skills?.length > 0) {
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('SKILLS', margin, yPosition);
      yPosition += 10;
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      const skillsText = currentResume.skills.join(', ');
      yPosition = addText(skillsText, margin, yPosition, pageWidth - 2 * margin);
      yPosition += 15;
    }

    // Expected Salary
    if (currentResume.expectedSalary) {
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('EXPECTED SALARY', margin, yPosition);
      yPosition += 10;
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text(currentResume.expectedSalary, margin, yPosition);
      yPosition += 15;
    }

    // Footer
    yPosition += 20;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'italic');
    doc.text('Generated by Bharat Resume Builder', margin, yPosition);

    // Save PDF
    const fileName = currentResume.personalDetails?.name 
      ? `${currentResume.personalDetails.name.replace(/[^a-zA-Z0-9]/g, '_')}_Resume.pdf`
      : 'Resume.pdf';
    doc.save(fileName);
  };

  const shareViaWhatsApp = () => {
    if (!currentResume) return;
    
    const publicUrl = `${window.location.origin}/profile/${currentResume.publicId}`;
    const message = `Check out my resume: ${publicUrl}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const copyPublicLink = () => {
    if (!currentResume) return;
    
    const publicUrl = `${window.location.origin}/profile/${currentResume.publicId}`;
    navigator.clipboard.writeText(publicUrl).then(() => {
      alert('Link copied to clipboard!');
    });
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary-600" />
          <span className="ml-2 text-lg">Loading resume...</span>
        </div>
      </div>
    );
  }

  if (error || !currentResume) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 flex items-center gap-3">
          <AlertCircle className="h-6 w-6 text-red-500 flex-shrink-0" />
          <div>
            <h3 className="text-lg font-medium text-red-800">Error Loading Resume</h3>
            <p className="text-red-700">{error || 'Resume not found'}</p>
          </div>
        </div>
      </div>
    );
  }

  // Debug: Log current resume data
  console.log('🎯 PreviewPage Render - Current Resume:', currentResume);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <StepIndicator currentStep={2} />
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-4">
          Resume Preview
        </h1>
        <p className="text-lg text-gray-600 text-center">
          Review your resume and download or share it
        </p>
      </div>

      {/* Debug Info */}
      {process.env.NODE_ENV === 'development' && (
        <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h4 className="font-medium text-yellow-800 mb-2">🐛 Debug Info:</h4>
          <p className="text-yellow-700 text-sm">Resume ID: {id}</p>
          <p className="text-yellow-700 text-sm">Current Resume: {currentResume ? 'Loaded' : 'Not Loaded'}</p>
          {currentResume && (
            <div className="text-yellow-700 text-sm">
              <p>Name: {currentResume.personalDetails?.name || 'Not found'}</p>
              <p>Skills: {currentResume.skills?.length || 0} skills</p>
              <p>Experience: {currentResume.experience?.length || 0} experiences</p>
            </div>
          )}
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Resume Preview */}
        <div className="lg:col-span-2">
          <div className="card bg-white shadow-xl">
            {/* Header */}
            <div className="border-b border-gray-200 pb-6 mb-6">
              <div className="flex items-start gap-6">
                {currentResume.personalDetails.photo && (
                  <img
                    src={currentResume.personalDetails.photo}
                    alt="Profile"
                    className="w-24 h-24 rounded-full object-cover border-4 border-primary-100"
                  />
                )}
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {currentResume.personalDetails.name}
                  </h1>
                  <div className="flex flex-wrap gap-4 text-gray-600">
                    {currentResume.personalDetails.city && (
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {currentResume.personalDetails.city}
                      </div>
                    )}
                    {currentResume.personalDetails.phone && (
                      <div className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        {currentResume.personalDetails.phone}
                      </div>
                    )}
                    {currentResume.personalDetails.age && (
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {currentResume.personalDetails.age} years old
                      </div>
                    )}
                  </div>
                  {currentResume.skillScore && (
                    <div className="flex items-center gap-2 mt-3">
                      <Star className="h-5 w-5 text-yellow-500" />
                      <span className="font-medium text-gray-900">
                        Skill Score: {currentResume.skillScore}/10
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Languages */}
            {currentResume.personalDetails.languageSpoken?.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Languages</h2>
                <div className="flex flex-wrap gap-2">
                  {currentResume.personalDetails.languageSpoken.map((lang, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Experience */}
            {currentResume.experience?.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Work Experience</h2>
                <div className="space-y-4">
                  {currentResume.experience.map((exp, index) => (
                    <div key={index} className="border-l-4 border-l-primary-500 pl-4">
                      <h3 className="font-semibold text-gray-900">{exp.jobTitle}</h3>
                      <p className="text-primary-600 font-medium">{exp.employer}</p>
                      <p className="text-gray-600 text-sm">{exp.duration}</p>
                      {exp.description && (
                        <p className="text-gray-700 mt-2">{exp.description}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {currentResume.education?.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Education</h2>
                <div className="space-y-3">
                  {currentResume.education.map((edu, index) => (
                    <div key={index} className="border-l-4 border-l-success-500 pl-4">
                      <h3 className="font-semibold text-gray-900">{edu.level}</h3>
                      <p className="text-success-600 font-medium">{edu.institution}</p>
                      <div className="text-gray-600 text-sm">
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
            {currentResume.skills?.length > 0 && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {currentResume.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Expected Salary */}
            {currentResume.expectedSalary && (
              <div className="mb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Expected Salary</h2>
                <p className="text-gray-700 font-medium">{currentResume.expectedSalary}</p>
              </div>
            )}
          </div>
        </div>

        {/* Actions Sidebar */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            {/* Download & Share */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Download & Share</h3>
              <div className="space-y-3">
                <button
                  onClick={generatePDF}
                  className="btn-primary w-full"
                >
                  <Download className="h-5 w-5" />
                  Download PDF
                </button>
                
                <button
                  onClick={shareViaWhatsApp}
                  className="btn-success w-full"
                >
                  <Share2 className="h-5 w-5" />
                  Share via WhatsApp
                </button>
                
                <button
                  onClick={copyPublicLink}
                  className="btn-secondary w-full"
                >
                  <Share2 className="h-5 w-5" />
                  Copy Public Link
                </button>
              </div>
            </div>

            {/* QR Code */}
            {qrCodeUrl && (
              <div className="card text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">QR Code</h3>
                <img
                  src={qrCodeUrl}
                  alt="QR Code"
                  className="w-32 h-32 mx-auto mb-4 border border-gray-200 rounded-lg"
                />
                <p className="text-sm text-gray-600">
                  Scan to view resume online
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Actions</h3>
              <div className="space-y-3">
                <Link
                  to={`/versions/${currentResume._id}`}
                  className="btn-secondary w-full"
                >
                  <History className="h-5 w-5" />
                  View Versions
                </Link>
                
                <Link
                  to={`/comments/${currentResume._id}`}
                  className="btn-secondary w-full"
                >
                  <MessageSquare className="h-5 w-5" />
                  Add Comments
                </Link>
                
                <button
                  onClick={() => navigate('/form-builder')}
                  className="btn-secondary w-full"
                >
                  <Edit className="h-5 w-5" />
                  Create New Version
                </button>
              </div>
            </div>

            {/* Resume Info */}
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Resume Info</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div>Version: {currentResume.version}</div>
                <div>Created: {new Date(currentResume.createdAt).toLocaleDateString()}</div>
                <div>Input Method: {currentResume.inputMethod}</div>
                {currentResume.comments?.length > 0 && (
                  <div>Comments: {currentResume.comments.length}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PreviewPage;