const express = require('express');
const Resume = require('../models/Resume');
const tempStorage = require('../utils/tempStorage');

const router = express.Router();

// Get public resume by public ID
router.get('/:publicId', async (req, res) => {
  try {
    const resume = tempStorage.getResumeByPublicId(req.params.publicId);
    
    if (!resume) {
      return res.status(404).json({ 
        success: false, 
        message: 'Resume not found' 
      });
    }
    
    // Return only necessary public information
    const publicResume = {
      personalDetails: resume.personalDetails,
      experience: resume.experience,
      education: resume.education,
      skills: resume.skills,
      expectedSalary: resume.expectedSalary,
      skillScore: resume.skillScore,
      createdAt: resume.createdAt,
      version: resume.version
    };
    
    res.json({ 
      success: true, 
      resume: publicResume 
    });
  } catch (error) {
    console.error('Error fetching public resume:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching resume', 
      error: error.message 
    });
  }
});

module.exports = router;