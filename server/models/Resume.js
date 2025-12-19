const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const resumeSchema = new mongoose.Schema({
  // Personal Details
  personalDetails: {
    name: { type: String, required: true },
    age: { type: Number, required: true },
    city: { type: String, required: true },
    phone: { type: String, required: true },
    languageSpoken: [{ type: String }],
    photo: { type: String } // URL to uploaded photo
  },
  
  // Experience
  experience: [{
    jobTitle: { type: String, required: true },
    employer: { type: String, required: true },
    duration: { type: String, required: true },
    description: { type: String }
  }],
  
  // Education
  education: [{
    level: { 
      type: String, 
      enum: ['Class 10', 'Class 12', 'Graduate', 'Post Graduate', 'Other'],
      required: true 
    },
    institution: { type: String, required: true },
    year: { type: String, required: true },
    percentage: { type: String }
  }],
  
  // Skills
  skills: [{ type: String }],
  
  // Expected Salary
  expectedSalary: { type: String },
  
  // AI/ML Generated Data
  skillScore: { 
    type: Number, 
    min: 1, 
    max: 10,
    default: 5 
  },
  extractedSkills: [{ type: String }], // Skills extracted from voice/text
  
  // Versioning
  version: { 
    type: Number, 
    default: 1 
  },
  parentResumeId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Resume' 
  },
  
  // Comments/Notes
  comments: [commentSchema],
  
  // QR Code and Public URL
  publicId: { 
    type: String, 
    unique: true, 
    required: true 
  },
  qrCodeUrl: { type: String },
  
  // Input Method Tracking
  inputMethod: {
    type: String,
    enum: ['form', 'voice', 'mixed'],
    default: 'form'
  },
  
  // Timestamps
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
resumeSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Generate skill score based on experience and skills
resumeSchema.methods.calculateSkillScore = function() {
  let score = 1;
  
  // Add points for experience
  const totalExperience = this.experience.length;
  score += Math.min(totalExperience * 2, 4); // Max 4 points for experience
  
  // Add points for skills
  const totalSkills = this.skills.length;
  score += Math.min(totalSkills * 0.5, 3); // Max 3 points for skills
  
  // Add points for education
  const hasHigherEducation = this.education.some(edu => 
    ['Graduate', 'Post Graduate'].includes(edu.level)
  );
  if (hasHigherEducation) score += 2;
  
  this.skillScore = Math.min(Math.round(score), 10);
  return this.skillScore;
};

module.exports = mongoose.model('Resume', resumeSchema);