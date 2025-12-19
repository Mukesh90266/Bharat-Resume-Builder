// Basic AI/ML utilities for skill extraction and scoring

const commonSkills = [
  // Technical Skills
  'javascript', 'python', 'java', 'html', 'css', 'react', 'node.js', 'mongodb', 'sql',
  'excel', 'powerpoint', 'word', 'computer', 'typing', 'data entry', 'c++', 'c',
  'frontend', 'backend', 'full stack', 'web development', 'mobile development',
  
  // Soft Skills
  'communication', 'teamwork', 'leadership', 'problem solving', 'time management',
  'customer service', 'sales', 'marketing', 'negotiation', 'presentation',
  
  // Trade Skills
  'driving', 'cooking', 'cleaning', 'maintenance', 'repair', 'construction',
  'welding', 'plumbing', 'electrical', 'painting', 'carpentry',
  
  // Language Skills
  'english', 'hindi', 'tamil', 'telugu', 'bengali', 'marathi', 'gujarati',
  'kannada', 'malayalam', 'punjabi', 'urdu',
  
  // Hinglish variations
  'फ्रंट एंड', 'बैक एंड', 'टेक्नोलॉजी', 'प्रोग्रामिंग'
];

/**
 * Extract skills from text using rule-based approach
 * @param {string} text - Input text from voice or form
 * @returns {Array} - Array of extracted skills
 */
function extractSkillsFromText(text) {
  if (!text) return [];
  
  const lowerText = text.toLowerCase();
  const extractedSkills = [];
  
  // Check for each common skill in the text
  commonSkills.forEach(skill => {
    if (lowerText.includes(skill.toLowerCase())) {
      extractedSkills.push(skill);
    }
  });
  
  // Remove duplicates
  return [...new Set(extractedSkills)];
}

/**
 * Extract experience details from voice text
 * @param {string} text - Voice input text
 * @returns {Object} - Structured experience data
 */
function extractExperienceFromText(text) {
  if (!text) return null;
  
  const lowerText = text.toLowerCase();
  
  // Simple patterns to extract job information
  const jobTitlePatterns = [
    /worked as (.*?) at/i,
    /job title (.*?) at/i,
    /position (.*?) at/i,
    /i am (.*?) at/i,
    /i work as (.*?) at/i,
    /working (?:as |a )?(.*?) (?:in|at)/i,
    /वर्किंग (?:ए |अ )?(.*?) (?:इन|में)/i
  ];
  
  const companyPatterns = [
    /at (.*?) for/i,
    /company (.*?) for/i,
    /employer (.*?) for/i
  ];
  
  const durationPatterns = [
    /for (\d+) years?/i,
    /(\d+) years? experience/i,
    /since (\d{4})/i
  ];
  
  let jobTitle = '';
  let employer = '';
  let duration = '';
  
  // Extract job title
  for (const pattern of jobTitlePatterns) {
    const match = text.match(pattern);
    if (match) {
      jobTitle = match[1].trim();
      break;
    }
  }
  
  // Extract employer
  for (const pattern of companyPatterns) {
    const match = text.match(pattern);
    if (match) {
      employer = match[1].trim();
      break;
    }
  }
  
  // Extract duration
  for (const pattern of durationPatterns) {
    const match = text.match(pattern);
    if (match) {
      duration = match[1] + (match[1].includes('year') ? '' : ' years');
      break;
    }
  }
  
  if (jobTitle || employer || duration) {
    return {
      jobTitle: jobTitle || 'Not specified',
      employer: employer || 'Not specified',
      duration: duration || 'Not specified'
    };
  }
  
  return null;
}

/**
 * Extract personal details from voice text
 * @param {string} text - Voice input text
 * @returns {Object} - Structured personal data
 */
function extractPersonalDetailsFromText(text) {
  if (!text) return {};
  
  const details = {};
  
  // Extract name
  const namePatterns = [
    /my name is (.*?)(?:\.|,|$)/i,
    /i am (.*?)(?:\.|,|$)/i,
    /name (.*?)(?:\.|,|$)/i,
    // Hindi patterns
    /मेरा नाम (.*?)(?:\.|,|है|$)/i,
    /मैं (.*?)(?:\.|,|हूं|हूँ|$)/i,
    /नाम (.*?)(?:\.|,|है|$)/i,
    // Hinglish patterns
    /माय नेम इस (.*?)(?:\s|$)/i,
    /नेम इस (.*?)(?:\s|$)/i
  ];
  
  for (const pattern of namePatterns) {
    const match = text.match(pattern);
    if (match) {
      details.name = match[1].trim();
      break;
    }
  }
  
  // Extract age
  const ageMatch = text.match(/(\d{2}) years? old/i) || 
                   text.match(/age (\d{2})/i) ||
                   text.match(/(\d{2}) साल/i) ||
                   text.match(/उम्र (\d{2})/i) ||
                   text.match(/(\d{2}) ईयर ओल्ड/i) ||
                   text.match(/आई एम (\d{2})/i);
  if (ageMatch) {
    details.age = parseInt(ageMatch[1]);
  }
  
  // Extract city
  const cityPatterns = [
    /from (.*?)(?:\.|,|$)/i,
    /live in (.*?)(?:\.|,|$)/i,
    /city (.*?)(?:\.|,|$)/i,
    // Hindi patterns
    /से (.*?)(?:\.|,|हूं|हूँ|$)/i,
    /में रहता (.*?)(?:\.|,|हूं|हूँ|$)/i,
    /शहर (.*?)(?:\.|,|है|$)/i
  ];
  
  for (const pattern of cityPatterns) {
    const match = text.match(pattern);
    if (match) {
      details.city = match[1].trim();
      break;
    }
  }
  
  // Extract phone
  const phoneMatch = text.match(/(\d{10})/);
  if (phoneMatch) {
    details.phone = phoneMatch[1];
  }
  
  return details;
}

/**
 * Calculate trust/skill score based on resume data
 * @param {Object} resumeData - Complete resume data
 * @returns {number} - Score from 1-10
 */
function calculateSkillScore(resumeData) {
  let score = 1;
  
  // Experience scoring (max 4 points)
  if (resumeData.experience && resumeData.experience.length > 0) {
    score += Math.min(resumeData.experience.length * 1.5, 4);
  }
  
  // Skills scoring (max 3 points)
  if (resumeData.skills && resumeData.skills.length > 0) {
    score += Math.min(resumeData.skills.length * 0.3, 3);
  }
  
  // Education scoring (max 2 points)
  if (resumeData.education && resumeData.education.length > 0) {
    const hasHigherEd = resumeData.education.some(edu => 
      ['Graduate', 'Post Graduate'].includes(edu.level)
    );
    score += hasHigherEd ? 2 : 1;
  }
  
  // Photo bonus (0.5 points)
  if (resumeData.personalDetails && resumeData.personalDetails.photo) {
    score += 0.5;
  }
  
  return Math.min(Math.round(score), 10);
}

module.exports = {
  extractSkillsFromText,
  extractExperienceFromText,
  extractPersonalDetailsFromText,
  calculateSkillScore,
  commonSkills
};