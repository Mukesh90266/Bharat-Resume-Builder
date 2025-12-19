import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResume } from '../context/ResumeContext';
import { resumeAPI } from '../services/api';
import StepIndicator from '../components/StepIndicator';
import { 
  User, Briefcase, GraduationCap, Award, 
  Plus, Trash2, Upload, ArrowRight, Loader2, AlertCircle 
} from 'lucide-react';

function FormBuilderPage() {
  const navigate = useNavigate();
  const { formData, dispatch } = useResume();
  const [currentSection, setCurrentSection] = useState('personal');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [newSkill, setNewSkill] = useState('');

  const sections = [
    { id: 'personal', title: 'Personal Details', icon: User },
    { id: 'experience', title: 'Experience', icon: Briefcase },
    { id: 'education', title: 'Education', icon: GraduationCap },
    { id: 'skills', title: 'Skills', icon: Award },
  ];

  const handlePersonalDetailsChange = (field, value) => {
    dispatch({
      type: 'UPDATE_PERSONAL_DETAILS',
      payload: { [field]: value }
    });
  };

  const handleLanguageChange = (languages) => {
    dispatch({
      type: 'UPDATE_PERSONAL_DETAILS',
      payload: { languageSpoken: languages }
    });
  };

  const addExperience = () => {
    dispatch({
      type: 'ADD_EXPERIENCE',
      payload: {
        jobTitle: '',
        employer: '',
        duration: '',
        description: ''
      }
    });
  };

  const updateExperience = (index, field, value) => {
    dispatch({
      type: 'UPDATE_EXPERIENCE',
      payload: { [field]: value },
      index
    });
  };

  const removeExperience = (index) => {
    dispatch({
      type: 'REMOVE_EXPERIENCE',
      index
    });
  };

  const addEducation = () => {
    dispatch({
      type: 'ADD_EDUCATION',
      payload: {
        level: 'Class 10',
        institution: '',
        year: '',
        percentage: ''
      }
    });
  };

  const updateEducation = (index, field, value) => {
    dispatch({
      type: 'UPDATE_EDUCATION',
      payload: { [field]: value },
      index
    });
  };

  const removeEducation = (index) => {
    dispatch({
      type: 'REMOVE_EDUCATION',
      index
    });
  };

  const addSkill = (skill) => {
    if (skill.trim() && !formData.skills.includes(skill.trim())) {
      dispatch({
        type: 'ADD_SKILL',
        payload: skill.trim()
      });
    }
  };

  const removeSkill = (index) => {
    dispatch({
      type: 'REMOVE_SKILL',
      index
    });
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        dispatch({
          type: 'UPDATE_PERSONAL_DETAILS',
          payload: { photo: e.target.result }
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    // Basic validation
    if (!formData.personalDetails.name || !formData.personalDetails.phone) {
      setError('Please fill in at least name and phone number');
      return;
    }

    setIsSubmitting(true);
    setError('');
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      console.log('🚀 Sending form data:', formData);
      const response = await resumeAPI.create(formData, photoFile);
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
      setIsSubmitting(false);
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const renderPersonalDetails = () => (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            value={formData.personalDetails.name}
            onChange={(e) => handlePersonalDetailsChange('name', e.target.value)}
            className="input-field"
            placeholder="Enter your full name"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age *
          </label>
          <input
            type="number"
            value={formData.personalDetails.age}
            onChange={(e) => handlePersonalDetailsChange('age', parseInt(e.target.value))}
            className="input-field"
            placeholder="Enter your age"
            min="16"
            max="70"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            City *
          </label>
          <input
            type="text"
            value={formData.personalDetails.city}
            onChange={(e) => handlePersonalDetailsChange('city', e.target.value)}
            className="input-field"
            placeholder="Enter your city"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            value={formData.personalDetails.phone}
            onChange={(e) => handlePersonalDetailsChange('phone', e.target.value)}
            className="input-field"
            placeholder="Enter your phone number"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Languages Spoken
        </label>
        <input
          type="text"
          onChange={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              const languages = e.target.value.split(',').map(lang => lang.trim()).filter(Boolean);
              handleLanguageChange([...formData.personalDetails.languageSpoken, ...languages]);
              e.target.value = '';
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ',') {
              e.preventDefault();
              const languages = e.target.value.split(',').map(lang => lang.trim()).filter(Boolean);
              handleLanguageChange([...formData.personalDetails.languageSpoken, ...languages]);
              e.target.value = '';
            }
          }}
          className="input-field"
          placeholder="Type languages and press Enter (e.g., Hindi, English)"
        />
        <div className="flex flex-wrap gap-2 mt-2">
          {formData.personalDetails.languageSpoken.map((lang, index) => (
            <span
              key={index}
              className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
            >
              {lang}
              <button
                onClick={() => {
                  const newLanguages = formData.personalDetails.languageSpoken.filter((_, i) => i !== index);
                  handleLanguageChange(newLanguages);
                }}
                className="text-primary-600 hover:text-primary-800"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Photo (Optional)
        </label>
        <div className="flex items-center gap-4">
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
            id="photo-upload"
          />
          <label
            htmlFor="photo-upload"
            className="btn-secondary cursor-pointer"
          >
            <Upload className="h-5 w-5" />
            Upload Photo
          </label>
          {formData.personalDetails.photo && (
            <img
              src={formData.personalDetails.photo}
              alt="Preview"
              className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
            />
          )}
        </div>
      </div>
    </div>
  );

  const renderExperience = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">Work Experience</h3>
        <button onClick={addExperience} className="btn-primary">
          <Plus className="h-5 w-5" />
          Add Experience
        </button>
      </div>

      {formData.experience.map((exp, index) => (
        <div key={index} className="card border-l-4 border-l-primary-500">
          <div className="flex justify-between items-start mb-4">
            <h4 className="font-medium text-gray-900">Experience #{index + 1}</h4>
            <button
              onClick={() => removeExperience(index)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Job Title
              </label>
              <input
                type="text"
                value={exp.jobTitle}
                onChange={(e) => updateExperience(index, 'jobTitle', e.target.value)}
                className="input-field"
                placeholder="e.g., Software Developer"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Company/Employer
              </label>
              <input
                type="text"
                value={exp.employer}
                onChange={(e) => updateExperience(index, 'employer', e.target.value)}
                className="input-field"
                placeholder="e.g., ABC Company"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Duration
            </label>
            <input
              type="text"
              value={exp.duration}
              onChange={(e) => updateExperience(index, 'duration', e.target.value)}
              className="input-field"
              placeholder="e.g., 2 years, Jan 2020 - Dec 2022"
            />
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description (Optional)
            </label>
            <textarea
              value={exp.description}
              onChange={(e) => updateExperience(index, 'description', e.target.value)}
              className="input-field"
              rows="3"
              placeholder="Brief description of your role and responsibilities"
            />
          </div>
        </div>
      ))}

      {formData.experience.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Briefcase className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No work experience added yet. Click "Add Experience" to get started.</p>
        </div>
      )}
    </div>
  );

  const renderEducation = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">Education</h3>
        <button onClick={addEducation} className="btn-primary">
          <Plus className="h-5 w-5" />
          Add Education
        </button>
      </div>

      {formData.education.map((edu, index) => (
        <div key={index} className="card border-l-4 border-l-success-500">
          <div className="flex justify-between items-start mb-4">
            <h4 className="font-medium text-gray-900">Education #{index + 1}</h4>
            <button
              onClick={() => removeEducation(index)}
              className="text-red-500 hover:text-red-700"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Education Level
              </label>
              <select
                value={edu.level}
                onChange={(e) => updateEducation(index, 'level', e.target.value)}
                className="input-field"
              >
                <option value="Class 10">Class 10</option>
                <option value="Class 12">Class 12</option>
                <option value="Graduate">Graduate</option>
                <option value="Post Graduate">Post Graduate</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Institution/School
              </label>
              <input
                type="text"
                value={edu.institution}
                onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                className="input-field"
                placeholder="e.g., ABC School/College"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Year of Completion
              </label>
              <input
                type="text"
                value={edu.year}
                onChange={(e) => updateEducation(index, 'year', e.target.value)}
                className="input-field"
                placeholder="e.g., 2020"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Percentage/Grade (Optional)
              </label>
              <input
                type="text"
                value={edu.percentage}
                onChange={(e) => updateEducation(index, 'percentage', e.target.value)}
                className="input-field"
                placeholder="e.g., 85%, A Grade"
              />
            </div>
          </div>
        </div>
      ))}

      {formData.education.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <GraduationCap className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No education added yet. Click "Add Education" to get started.</p>
        </div>
      )}
    </div>
  );

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      addSkill(newSkill);
      setNewSkill('');
    }
  };

  const renderSkills = () => {

    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Skills & Abilities</h3>
          
          <div className="flex gap-2 mb-4">
            <input
              type="text"
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSkill();
                }
              }}
              className="input-field flex-1"
              placeholder="Type a skill and press Enter"
            />
            <button onClick={handleAddSkill} className="btn-primary">
              <Plus className="h-5 w-5" />
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {formData.skills.map((skill, index) => (
              <span
                key={index}
                className="bg-primary-100 text-primary-800 px-3 py-2 rounded-full text-sm flex items-center gap-2"
              >
                {skill}
                <button
                  onClick={() => removeSkill(index)}
                  className="text-primary-600 hover:text-primary-800"
                >
                  ×
                </button>
              </span>
            ))}
          </div>

          {formData.skills.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Award className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>No skills added yet. Add your skills to showcase your abilities.</p>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Expected Salary (Optional)
          </label>
          <input
            type="text"
            value={formData.expectedSalary}
            onChange={(e) => dispatch({
              type: 'UPDATE_FORM_DATA',
              payload: { expectedSalary: e.target.value }
            })}
            className="input-field"
            placeholder="e.g., ₹25,000 per month, ₹3,00,000 per year"
          />
        </div>
      </div>
    );
  };

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'personal':
        return renderPersonalDetails();
      case 'experience':
        return renderExperience();
      case 'education':
        return renderEducation();
      case 'skills':
        return renderSkills();
      default:
        return renderPersonalDetails();
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <StepIndicator currentStep={1} />
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 text-center mb-4">
          Build Your Resume
        </h1>
        <p className="text-lg text-gray-600 text-center">
          Fill in your details to create a professional resume
        </p>
      </div>

      {error && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
          <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
          <p className="text-red-700">{error}</p>
        </div>
      )}

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Section Navigation */}
        <div className="lg:col-span-1">
          <div className="card sticky top-8">
            <h3 className="font-medium text-gray-900 mb-4">Sections</h3>
            <nav className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setCurrentSection(section.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      currentSection === section.id
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {section.title}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Form Content */}
        <div className="lg:col-span-3">
          <div className="card">
            {renderCurrentSection()}
          </div>

          <div className="mt-8 flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="btn-success text-lg px-8 py-4"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Creating Resume...
                </>
              ) : (
                <>
                  <ArrowRight className="h-5 w-5" />
                  Create Resume
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FormBuilderPage;