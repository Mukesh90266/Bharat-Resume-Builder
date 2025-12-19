# भारत Resume Builder

A full-stack MERN application designed to help blue, grey, and white-collar workers in India easily create professional resumes using multi-modal inputs including voice recognition and traditional forms.

## 🚀 Features

### Core Functionality
- **Multi-Modal Input**: Voice input (Hindi/English) and traditional form-based input
- **AI-Powered**: Automatic skill extraction and scoring from voice/text input
- **PDF Generation**: Professional A4 format resume PDFs
- **QR Code Sharing**: Generate QR codes for easy resume sharing via WhatsApp
- **Version Control**: Track and manage multiple resume versions
- **Comments System**: Add notes and feedback for resume improvements
- **Public Profiles**: Mobile-friendly web profiles with unique URLs

### Technical Features
- **Voice Recognition**: Browser-based Web Speech API support
- **Responsive Design**: Mobile-first design with large fonts and icons
- **Multi-language Support**: Hindi and English interface elements
- **Real-time Processing**: Instant AI processing of voice input
- **Cloud Storage**: Image upload support for profile photos

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **jsPDF** - PDF generation
- **Lucide React** - Modern icon library
- **Web Speech API** - Browser voice recognition

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Multer** - File upload handling
- **QRCode** - QR code generation
- **UUID** - Unique ID generation

### AI/ML Features
- Rule-based skill extraction from text/voice
- Experience parsing from natural language
- Automatic skill scoring algorithm
- Personal details extraction from voice input

## 📁 Project Structure

```
bharat-resume-builder/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React context
│   │   ├── services/      # API services
│   │   └── App.js
│   ├── package.json
│   └── tailwind.config.js
├── server/                # Node.js backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── utils/            # Utility functions
│   ├── uploads/          # File uploads
│   ├── index.js
│   └── package.json
├── package.json          # Root package.json
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Modern web browser with microphone access

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd bharat-resume-builder
```

2. **Install dependencies**
```bash
# Install root dependencies
npm install

# Install server dependencies
npm run install-server

# Install client dependencies
npm run install-client
```

3. **Setup MongoDB**
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in server/.env
```

4. **Configure environment variables**
```bash
# Create server/.env file
PORT=5000
MONGODB_URI=mongodb://localhost:27017
NODE_ENV=development
BASE_URL=http://localhost:3000
```

5. **Start the application**
```bash
# Development mode (runs both client and server)
npm run dev

# Or run separately
npm run server  # Backend on port 5000
npm run client  # Frontend on port 3000
```

6. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📱 Usage Guide

### Creating a Resume

#### Method 1: Voice Input
1. Click "Start with Voice Input" on homepage
2. Allow microphone permissions
3. Click the microphone button and speak your details
4. Example: "My name is Raj Kumar, I am 28 years old, I live in Mumbai, my phone number is 9876543210, I work as a software developer at TCS for 3 years"
5. Review extracted information
6. Create resume or edit in form

#### Method 2: Form Input
1. Click "Use Form Builder" on homepage
2. Fill in personal details, experience, education, and skills
3. Upload optional profile photo
4. Review and create resume

### Features Walkthrough

#### Resume Preview & Download
- View formatted resume preview
- Download professional PDF
- Generate QR code for sharing
- Copy public profile link

#### Version Management
- Create new versions when updating
- View version history
- Compare different versions
- Track changes over time

#### Comments & Notes
- Add improvement suggestions
- Track feedback and changes needed
- Use suggested comments for common improvements

## 🔧 API Endpoints

### Resume Management
```
POST   /api/resume/create           # Create new resume
PUT    /api/resume/update/:id       # Update resume (creates new version)
GET    /api/resume/:id              # Get resume by ID
GET    /api/resume/:id/versions     # Get all versions
POST   /api/resume/:id/comments     # Add comment
POST   /api/resume/process-voice    # Process voice input
```

### Public Access
```
GET    /api/public/:publicId        # Get public resume
```

### Health Check
```
GET    /api/health                  # Server health check
```

## 🎯 Data Schema

### Resume Model
```javascript
{
  personalDetails: {
    name: String,
    age: Number,
    city: String,
    phone: String,
    languageSpoken: [String],
    photo: String
  },
  experience: [{
    jobTitle: String,
    employer: String,
    duration: String,
    description: String
  }],
  education: [{
    level: String, // 'Class 10', 'Class 12', 'Graduate', etc.
    institution: String,
    year: String,
    percentage: String
  }],
  skills: [String],
  expectedSalary: String,
  skillScore: Number, // 1-10 AI-generated score
  version: Number,
  publicId: String, // UUID for public access
  qrCodeUrl: String,
  inputMethod: String, // 'voice', 'form', 'mixed'
  comments: [{
    text: String,
    createdAt: Date
  }]
}
```

## 🤖 AI/ML Features

### Skill Extraction
- Extracts skills from voice/text input using keyword matching
- Supports technical, soft, and trade skills
- Multi-language support (Hindi/English)

### Experience Parsing
- Parses job titles, companies, and durations from natural language
- Handles various date formats and expressions
- Extracts role descriptions

### Skill Scoring Algorithm
- Calculates 1-10 skill score based on:
  - Number of work experiences (max 4 points)
  - Number of skills (max 3 points)
  - Education level (max 2 points)
  - Profile completeness (0.5 points)

### Personal Details Extraction
- Extracts name, age, city, phone from voice input
- Handles various speaking patterns and formats
- Multi-language name recognition

## 🌐 Deployment

### Local Development
```bash
npm run dev
```

### Production Build
```bash
# Build client
cd client && npm run build

# Start production server
cd server && npm start
```

### Environment Variables (Production)
```bash
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bharat-resume-builder
NODE_ENV=production
BASE_URL=https://your-domain.com
```

## 📱 Browser Support

### Voice Input Requirements
- Chrome 25+ (recommended)
- Edge 79+
- Safari 14.1+
- Firefox (limited support)

### General Compatibility
- All modern browsers
- Mobile responsive design
- Progressive Web App ready

## 🎨 UI/UX Features

### Accessibility
- Large fonts for low literacy users
- Icon-based navigation
- High contrast colors
- Screen reader friendly
- Keyboard navigation support

### Multi-language Support
- Hindi/English interface
- Devanagari font support
- Cultural context awareness
- Local formatting (dates, numbers)

## 🔒 Security Features

- Input validation and sanitization
- File upload restrictions (images only, 5MB limit)
- MongoDB injection prevention
- CORS configuration
- Environment variable protection

## 🧪 Testing

### Manual Testing Checklist
- [ ] Voice input works in supported browsers
- [ ] Form validation prevents invalid submissions
- [ ] PDF generation includes all resume data
- [ ] QR codes link to correct public profiles
- [ ] Version history tracks changes correctly
- [ ] Comments system works properly
- [ ] Mobile responsiveness on various devices
- [ ] File upload handles images correctly

### Test Data
Sample voice input for testing:
```
"My name is Priya Sharma, I am 25 years old, I live in Delhi, my phone number is 9876543210. I work as a teacher at ABC School for 2 years. I know Hindi, English, and computer skills."
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Web Speech API for voice recognition
- TailwindCSS for styling framework
- MongoDB for database solution
- React community for excellent documentation
- Indian job seekers who inspired this project

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Check the documentation
- Review the troubleshooting guide below

## 🔧 Troubleshooting

### Common Issues

#### Voice Input Not Working
- Ensure microphone permissions are granted
- Use Chrome or Edge browser
- Check microphone hardware
- Verify HTTPS connection (required for microphone access)

#### MongoDB Connection Issues
- Verify MongoDB is running
- Check connection string in .env
- Ensure network connectivity
- Verify database permissions

#### PDF Generation Problems
- Check browser compatibility
- Verify resume data completeness
- Clear browser cache
- Try different browser

#### File Upload Issues
- Check file size (max 5MB)
- Verify file type (images only)
- Ensure uploads directory exists
- Check server permissions

---

**Made with ❤️ for Indian job seekers**
