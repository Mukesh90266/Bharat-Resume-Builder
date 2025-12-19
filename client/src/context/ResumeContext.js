import React, { createContext, useContext, useReducer } from 'react';

const ResumeContext = createContext();

const initialState = {
  currentResume: null,
  resumeVersions: [],
  isLoading: false,
  error: null,
  currentStep: 1,
  formData: {
    personalDetails: {
      name: '',
      age: '',
      city: '',
      phone: '',
      languageSpoken: [],
      photo: null
    },
    experience: [],
    education: [],
    skills: [],
    expectedSalary: '',
    inputMethod: 'form'
  }
};

function resumeReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, isLoading: false };
    
    case 'SET_CURRENT_RESUME':
      return { ...state, currentResume: action.payload, isLoading: false };
    
    case 'SET_RESUME_VERSIONS':
      return { ...state, resumeVersions: action.payload };
    
    case 'SET_CURRENT_STEP':
      return { ...state, currentStep: action.payload };
    
    case 'UPDATE_FORM_DATA':
      return {
        ...state,
        formData: {
          ...state.formData,
          ...action.payload
        }
      };
    
    case 'UPDATE_PERSONAL_DETAILS':
      return {
        ...state,
        formData: {
          ...state.formData,
          personalDetails: {
            ...state.formData.personalDetails,
            ...action.payload
          }
        }
      };
    
    case 'ADD_EXPERIENCE':
      return {
        ...state,
        formData: {
          ...state.formData,
          experience: [...state.formData.experience, action.payload]
        }
      };
    
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        formData: {
          ...state.formData,
          experience: state.formData.experience.map((exp, index) =>
            index === action.index ? { ...exp, ...action.payload } : exp
          )
        }
      };
    
    case 'REMOVE_EXPERIENCE':
      return {
        ...state,
        formData: {
          ...state.formData,
          experience: state.formData.experience.filter((_, index) => index !== action.index)
        }
      };
    
    case 'ADD_EDUCATION':
      return {
        ...state,
        formData: {
          ...state.formData,
          education: [...state.formData.education, action.payload]
        }
      };
    
    case 'UPDATE_EDUCATION':
      return {
        ...state,
        formData: {
          ...state.formData,
          education: state.formData.education.map((edu, index) =>
            index === action.index ? { ...edu, ...action.payload } : edu
          )
        }
      };
    
    case 'REMOVE_EDUCATION':
      return {
        ...state,
        formData: {
          ...state.formData,
          education: state.formData.education.filter((_, index) => index !== action.index)
        }
      };
    
    case 'ADD_SKILL':
      return {
        ...state,
        formData: {
          ...state.formData,
          skills: [...state.formData.skills, action.payload]
        }
      };
    
    case 'REMOVE_SKILL':
      return {
        ...state,
        formData: {
          ...state.formData,
          skills: state.formData.skills.filter((_, index) => index !== action.index)
        }
      };
    
    case 'RESET_FORM':
      return {
        ...state,
        formData: initialState.formData,
        currentStep: 1
      };
    
    case 'LOAD_RESUME_DATA':
      return {
        ...state,
        formData: {
          personalDetails: action.payload.personalDetails || initialState.formData.personalDetails,
          experience: action.payload.experience || [],
          education: action.payload.education || [],
          skills: action.payload.skills || [],
          expectedSalary: action.payload.expectedSalary || '',
          inputMethod: action.payload.inputMethod || 'form'
        }
      };
    
    default:
      return state;
  }
}

export function ResumeProvider({ children }) {
  const [state, dispatch] = useReducer(resumeReducer, initialState);

  const value = {
    ...state,
    dispatch
  };

  return (
    <ResumeContext.Provider value={value}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
}