import React from 'react';
import { Link } from 'react-router-dom';
import { Mic, FileText, Users, Zap, Download, Share2 } from 'lucide-react';

function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Bharat Resume Builder
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Easy resume creation for all workers - Blue, Grey & White Collar
            </p>
            <p className="text-lg mb-12 text-primary-200 max-w-3xl mx-auto">
              Create professional resumes using voice input or simple forms. 
              Get PDF downloads and shareable QR codes instantly!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/voice-input"
                className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4"
              >
                <Mic className="h-6 w-6" />
                Start with Voice Input
              </Link>
              
              <Link
                to="/form-builder"
                className="btn-secondary bg-primary-500 text-white hover:bg-primary-400 text-lg px-8 py-4"
              >
                <FileText className="h-6 w-6" />
                Use Form Builder
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Bharat Resume Builder?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Designed specifically for Indian workers with multilingual support and easy-to-use features
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mic className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Voice Input
              </h3>
              <p className="text-gray-600">
                Speak your details in Hindi or English. Our AI will extract and organize your information automatically.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="bg-success-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="h-8 w-8 text-success-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Simple Forms
              </h3>
              <p className="text-gray-600">
                Easy-to-use forms with big fonts and icons. Perfect for users with varying literacy levels.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="bg-warning-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="h-8 w-8 text-warning-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                PDF Download
              </h3>
              <p className="text-gray-600">
                Get professional A4 format PDF resumes ready for printing and email submissions.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Share2 className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                QR Code Sharing
              </h3>
              <p className="text-gray-600">
                Share your resume via WhatsApp using QR codes. Perfect for quick job applications.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                AI-Powered
              </h3>
              <p className="text-gray-600">
                Smart skill extraction and scoring system to highlight your strengths automatically.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                For Everyone
              </h3>
              <p className="text-gray-600">
                Suitable for blue-collar, grey-collar, and white-collar workers across all industries.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Create your resume in just 3 simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Input Your Details
              </h3>
              <p className="text-gray-600">
                Choose voice input or form filling. Speak naturally or fill simple forms with your personal details, experience, and skills.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Preview & Edit
              </h3>
              <p className="text-gray-600">
                Review your resume, make edits, and see your AI-generated skill score. Add comments and notes as needed.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Download & Share
              </h3>
              <p className="text-gray-600">
                Get your PDF resume and QR code for sharing. Share your profile link via WhatsApp or email instantly.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-primary-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Create Your Resume?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Join thousands of job seekers who have created professional resumes with our platform
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/voice-input"
              className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4"
            >
              <Mic className="h-6 w-6" />
              Start with Voice
            </Link>
            
            <Link
              to="/form-builder"
              className="btn-secondary bg-primary-500 text-white hover:bg-primary-400 text-lg px-8 py-4"
            >
              <FileText className="h-6 w-6" />
              Use Forms
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;