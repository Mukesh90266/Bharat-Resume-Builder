// Temporary in-memory storage for development
// This will be replaced by MongoDB in production

let resumes = [];
let resumeCounter = 1;

const tempStorage = {
  // Create resume
  createResume: (resumeData) => {
    const resume = {
      _id: `temp_${resumeCounter++}`,
      ...resumeData,
      createdAt: new Date(),
      updatedAt: new Date(),
      version: 1,
      comments: []
    };
    resumes.push(resume);
    console.log('📝 Resume data stored:', JSON.stringify(resume, null, 2));
    return resume;
  },

  // Get resume by ID
  getResumeById: (id) => {
    return resumes.find(resume => resume._id === id);
  },

  // Get resume by public ID
  getResumeByPublicId: (publicId) => {
    return resumes.find(resume => resume.publicId === publicId);
  },

  // Update resume (create new version)
  updateResume: (id, updateData) => {
    const originalResume = resumes.find(resume => resume._id === id);
    if (!originalResume) return null;

    const newResume = {
      _id: `temp_${resumeCounter++}`,
      ...updateData,
      version: originalResume.version + 1,
      parentResumeId: originalResume._id,
      createdAt: new Date(),
      updatedAt: new Date(),
      comments: []
    };
    resumes.push(newResume);
    return newResume;
  },

  // Get all versions
  getVersions: (id) => {
    const originalResume = resumes.find(resume => resume._id === id);
    if (!originalResume) return [];

    return resumes.filter(resume => 
      resume._id === id || resume.parentResumeId === id
    ).sort((a, b) => b.version - a.version);
  },

  // Add comment
  addComment: (id, commentText) => {
    const resume = resumes.find(resume => resume._id === id);
    if (!resume) return null;

    resume.comments.push({
      text: commentText,
      createdAt: new Date()
    });
    resume.updatedAt = new Date();
    return resume;
  },

  // Get all resumes (for debugging)
  getAllResumes: () => {
    return resumes;
  },

  // Clear all data (for testing)
  clearAll: () => {
    resumes = [];
    resumeCounter = 1;
  }
};

module.exports = tempStorage;