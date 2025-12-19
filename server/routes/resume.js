const express = require('express');
const multer = require('multer');
const path = require('path');
const QRCode = require('qrcode');
const { v4: uuidv4 } = require('uuid');
const Resume = require('../models/Resume');
const tempStorage = require('../utils/tempStorage');
const { 
  extractSkillsFromText, 
  extractExperienceFromText, 
  extractPersonalDetailsFromText,
  calculateSkillScore 
} = require('../utils/aiUtils');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Create new resume
router.post('/create', upload.single('photo'), async (req, res) => {
  try {
    const resumeData = JSON.parse(req.body.resumeData || '{}');
    
    // Generate unique public ID
    const publicId = uuidv4();
    
    // Process photo upload
    if (req.file) {
      resumeData.personalDetails = resumeData.personalDetails || {};
      resumeData.personalDetails.photo = `/uploads/${req.file.filename}`;
    }
    
    // AI/ML Processing
    if (resumeData.voiceText) {
      // Extract skills from voice input
      const extractedSkills = extractSkillsFromText(resumeData.voiceText);
      resumeData.extractedSkills = extractedSkills;
      
      // Merge extracted skills with manual skills
      const allSkills = [...(resumeData.skills || []), ...extractedSkills];
      resumeData.skills = [...new Set(allSkills)];
      
      // Extract experience if not provided
      if (!resumeData.experience || resumeData.experience.length === 0) {
        const extractedExp = extractExperienceFromText(resumeData.voiceText);
        if (extractedExp) {
          resumeData.experience = [extractedExp];
        }
      }
      
      // Extract personal details if missing
      const extractedPersonal = extractPersonalDetailsFromText(resumeData.voiceText);
      resumeData.personalDetails = {
        ...extractedPersonal,
        ...resumeData.personalDetails
      };
      
      resumeData.inputMethod = 'voice';
    }
    
    // Calculate skill score
    resumeData.skillScore = calculateSkillScore(resumeData);
    
    // Set public ID
    resumeData.publicId = publicId;
    
    // Generate QR code
    const publicUrl = `${process.env.BASE_URL}/profile/${publicId}`;
    const qrCodeDataUrl = await QRCode.toDataURL(publicUrl);
    resumeData.qrCodeUrl = qrCodeDataUrl;
    
    // Use temporary storage instead of MongoDB
    const resume = tempStorage.createResume(resumeData);
    
    console.log('✅ Resume created successfully (temp storage):', resume._id);
    
    res.status(201).json({
      success: true,
      resume,
      publicUrl,
      qrCode: qrCodeDataUrl
    });
  } catch (error) {
    console.error('Error creating resume:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error creating resume', 
      error: error.message 
    });
  }
});

// Update existing resume (creates new version)
router.put('/update/:id', upload.single('photo'), async (req, res) => {
  try {
    const originalResume = tempStorage.getResumeById(req.params.id);
    if (!originalResume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }
    
    const updateData = JSON.parse(req.body.resumeData || '{}');
    
    // Process photo upload
    if (req.file) {
      updateData.personalDetails = updateData.personalDetails || {};
      updateData.personalDetails.photo = `/uploads/${req.file.filename}`;
    }
    
    // Generate new public ID
    updateData.publicId = uuidv4();
    updateData.skillScore = calculateSkillScore(updateData);
    
    // Generate new QR code
    const publicUrl = `${process.env.BASE_URL}/profile/${updateData.publicId}`;
    const qrCodeDataUrl = await QRCode.toDataURL(publicUrl);
    updateData.qrCodeUrl = qrCodeDataUrl;
    
    // Create new version using temp storage
    const newVersion = tempStorage.updateResume(req.params.id, updateData);
    
    res.json({
      success: true,
      resume: newVersion,
      publicUrl,
      qrCode: qrCodeDataUrl
    });
  } catch (error) {
    console.error('Error updating resume:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error updating resume', 
      error: error.message 
    });
  }
});

// Get resume by ID
router.get('/:id', async (req, res) => {
  try {
    const resume = tempStorage.getResumeById(req.params.id);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }
    
    res.json({ success: true, resume });
  } catch (error) {
    console.error('Error fetching resume:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching resume', 
      error: error.message 
    });
  }
});

// Get all versions of a resume
router.get('/:id/versions', async (req, res) => {
  try {
    const versions = tempStorage.getVersions(req.params.id);
    if (versions.length === 0) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }
    
    res.json({ success: true, versions });
  } catch (error) {
    console.error('Error fetching resume versions:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching resume versions', 
      error: error.message 
    });
  }
});

// Add comment to resume
router.post('/:id/comments', async (req, res) => {
  try {
    const { text } = req.body;
    
    if (!text) {
      return res.status(400).json({ success: false, message: 'Comment text is required' });
    }
    
    const resume = tempStorage.addComment(req.params.id, text);
    if (!resume) {
      return res.status(404).json({ success: false, message: 'Resume not found' });
    }
    
    res.json({ success: true, resume });
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error adding comment', 
      error: error.message 
    });
  }
});

// Process voice input and extract information
router.post('/process-voice', async (req, res) => {
  try {
    const { voiceText } = req.body;
    
    if (!voiceText) {
      return res.status(400).json({ success: false, message: 'Voice text is required' });
    }
    
    // Extract information using AI utils
    const extractedSkills = extractSkillsFromText(voiceText);
    const extractedExperience = extractExperienceFromText(voiceText);
    const extractedPersonal = extractPersonalDetailsFromText(voiceText);
    
    res.json({
      success: true,
      extracted: {
        skills: extractedSkills,
        experience: extractedExperience,
        personalDetails: extractedPersonal
      }
    });
  } catch (error) {
    console.error('Error processing voice input:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error processing voice input', 
      error: error.message 
    });
  }
});

module.exports = router;