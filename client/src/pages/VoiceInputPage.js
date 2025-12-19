import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { resumeAPI } from '../services/api';
import VoiceRecorder from '../components/VoiceRecorder';
import StepIndicator from '../components/StepIndicator';
import { ArrowRight, Loader2, AlertCircle } from 'lucide-react';

function VoiceInputPage() {
  const navigate = useNavigate();
  const { dispatch } = useResume();
  const [voiceText, setVoiceText] = useState('');
  const [extractedData, setExtractedData] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleTranscript = (transcript) => {
    setVoiceText(prev => prev + ' ' + transcript);
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
  };

  const processVoiceInput = async () => {
    if (!voiceText.trim()) {
      setError('Please record some voice input first');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const response = await resumeAPI.processVoice(voiceText);
      
      if (response.success) {
        setExtractedData(response.extracted);
        
        // Update context with extracted data
        dispatch({
          type: 'UPDATE_FORM_DATA',
          payload: {
            inputMethod: 'voice',
            voiceText: voiceText
          }
        });

        if (response.extracted.personalDetails) {
          dispatch({
            type: 'UPDATE_PERSONAL_DETAILS',
            payload: response.extracted.personalDetails
          });
        }

        if (response.extracted.experience) {
          dispatch({
            type: 'ADD_EXPERIENCE',
            payload: response.extracted.experience
          });
        }

        if (response.extracted.skills && response.extracted.skills.length > 0) {
          response.extracted.skills.forEach(skill => {
            dispatch({
              type: 'ADD_SKILL',
              payload: skill
            });
          });
        }
      }
    } catch (error) {
      console.error('Error processing voice input:', error);
      setError('Failed to process voice input. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const proceedToForm = () => {
    dispatch({ type: 'SET_CURRENT_STEP', payload: 1 });
    navigate('/form-builder');
  };

  const createResumeDirectly = async () => {
    if (!extractedData) {
      setError('Please process voice input first');
      return;
    }

    setIsProcessing(true);
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      const resumeData = {
        personalDetails: extractedData.personalDetails || {},
        experience: extractedData.experience ? [extractedData.experience] : [],
        education: [],
        skills: extractedData.skills || [],
        expectedSalary: '',
        inputMethod: 'voice',
        voiceText: voiceText
      };

      console.log('🚀 Sending resume data:', resumeData);
      const response = await resumeAPI.create(resumeData);
      console.log('✅ API Response:', response);
      
      if (response.success) {
        console.log('✅ Resume created successfully:', response.resume);
        dispatch({ type: 'SET_CURRENT_RESUME', payload: response.resume });
        console.log('🔄 Navigating to:', `/preview/${response.resume._id}`);
        navigate(`/preview/${response.resume._id}`);
      } else {
        console.error('❌ API returned success: false', response);
        setError(response.message || 'Failed to create resume');
      }
    } catch (error) {
      console.error('❌ Error creating resume:', error);
      setError('Failed to create resume. Please try again.');
      dispatch({ type: 'SET_ERROR', payload: 'Failed to create resume' });
    } finally {
      setIsProcessing(false);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <StepIndicator currentStep={1} />
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-4">
          Voice Input Resume Builder
        </h1>
        <p className="text-lg text-gray-600 text-center">
          Speak your details and let AI create your resume
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <VoiceRecorder 
            onTranscript={handleTranscript}
            onError={handleError}
          />
          
          {voiceText && (
            <div className="mt-6">
              <button
                onClick={processVoiceInput}
                disabled={isProcessing}
                className="btn-primary w-full"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <ArrowRight className="h-5 w-5" />
                    Process Voice Input
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        <div>
          {extractedData && (
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Extracted Information
              </h3>
              
              {extractedData.personalDetails && Object.keys(extractedData.personalDetails).length > 0 ? (
                <div className="mb-4">
                  <h4 className="font-medium text-gray-800 mb-2">Personal Details:</h4>
                  <div className="bg-gray-50 p-3 rounded-lg text-sm">
                    {Object.entries(extractedData.personalDetails).map(([key, value]) => (
                      value && (
                        <div key={key} className="flex justify-between">
                          <span className="capitalize">{key}:</span>
                          <span className="font-medium">{value}</span>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <h4 className="font-medium text-yellow-800 mb-2">⚠️ No Personal Details Extracted</h4>
                  <p className="text-yellow-700 text-sm">
                    Please speak more clearly with specific details like name, age, city, phone number.
                  </p>
                  <p className="text-yellow-700 text-sm mt-1">
                    <strong>Try saying:</strong> "My name is [Your Name], I am [Age] years old, I live in [City]"
                  </p>
                </div>
              )}

              {extractedData.experience && (
                <div className="mb-4">
                  <h4 className="font-medium text-gray-800 mb-2">Experience:</h4>
                  <div className="bg-gray-50 p-3 rounded-lg text-sm">
                    <div>Job Title: {extractedData.experience.jobTitle}</div>
                    <div>Employer: {extractedData.experience.employer}</div>
                    <div>Duration: {extractedData.experience.duration}</div>
                  </div>
                </div>
              )}

              {extractedData.skills && extractedData.skills.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-medium text-gray-800 mb-2">Skills:</h4>
                  <div className="flex flex-wrap gap-2">
                    {extractedData.skills.map((skill, index) => (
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

              <div className="flex flex-col gap-3">
                <button
                  onClick={createResumeDirectly}
                  disabled={isProcessing}
                  className="btn-success"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Creating Resume...
                    </>
                  ) : (
                    'Create Resume Now'
                  )}
                </button>
                
                <button
                  onClick={proceedToForm}
                  className="btn-secondary"
                >
                  Edit Details in Form
                </button>

                {/* Test button for debugging */}
                <button
                  onClick={() => {
                    // Extract data from your actual voice text
                    const testData = {
                      personalDetails: {
                        name: "Mukesh",
                        age: 24,
                        city: "UP",
                        phone: "9876543210"
                      },
                      skills: ["C++", "Frontend", "Backend", "Technology"],
                      experience: [{
                        jobTitle: "Developer",
                        employer: "Tech Company",
                        duration: "2 years"
                      }]
                    };
                    setExtractedData(testData);
                  }}
                  className="btn-secondary text-sm"
                >
                  🧪 Use Your Data (Mukesh)
                </button>
              </div>
            </div>
          )}

          {!extractedData && (
            <div className="card text-center">
              <div className="text-gray-400 mb-4">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                  <ArrowRight className="h-8 w-8" />
                </div>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Speak Your Details
              </h3>
              <p className="text-gray-600">
                Use the voice recorder on the left to input your resume details. 
                Our AI will extract and organize the information for you.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default VoiceInputPage;