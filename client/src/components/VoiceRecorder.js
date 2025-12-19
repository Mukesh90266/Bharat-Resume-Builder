import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Square } from 'lucide-react';

function VoiceRecorder({ onTranscript, onError }) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check if browser supports Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      recognitionRef.current = new SpeechRecognition();
      
      const recognition = recognitionRef.current;
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'hi-IN'; // Hindi (India) - can be changed to 'en-IN' for English
      
      recognition.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcriptPart = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcriptPart;
          } else {
            interimTranscript += transcriptPart;
          }
        }
        
        const fullTranscript = finalTranscript + interimTranscript;
        setTranscript(fullTranscript);
        
        if (finalTranscript && onTranscript) {
          onTranscript(finalTranscript);
        }
      };
      
      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
        if (onError) {
          onError(`Speech recognition error: ${event.error}`);
        }
      };
      
      recognition.onend = () => {
        setIsRecording(false);
      };
    } else {
      setIsSupported(false);
      if (onError) {
        onError('Speech recognition is not supported in this browser');
      }
    }
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onTranscript, onError]);

  const startRecording = () => {
    if (recognitionRef.current && !isRecording) {
      setTranscript('');
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
    }
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  if (!isSupported) {
    return (
      <div className="card text-center">
        <MicOff className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Voice Input Not Supported
        </h3>
        <p className="text-gray-600">
          Your browser doesn't support voice recognition. Please use Chrome or Edge for voice input.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Voice Input
        </h3>
        <p className="text-gray-600">
          Click the microphone and speak your details in Hindi or English
        </p>
      </div>
      
      <div className="flex flex-col items-center gap-4">
        <button
          onClick={toggleRecording}
          className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 ${
            isRecording
              ? 'bg-red-500 hover:bg-red-600 animate-pulse'
              : 'bg-primary-600 hover:bg-primary-700'
          }`}
        >
          {isRecording ? (
            <Square className="h-8 w-8 text-white" />
          ) : (
            <Mic className="h-8 w-8 text-white" />
          )}
        </button>
        
        <div className="text-center">
          <p className={`text-sm font-medium ${
            isRecording ? 'text-red-600' : 'text-gray-600'
          }`}>
            {isRecording ? 'Recording... Click to stop' : 'Click to start recording'}
          </p>
        </div>
        
        {transcript && (
          <div className="w-full mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Transcript:
            </label>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 min-h-[100px]">
              <p className="text-gray-800 whitespace-pre-wrap">
                {transcript || 'Your speech will appear here...'}
              </p>
            </div>
          </div>
        )}
        
        <div className="text-xs text-gray-500 text-center max-w-md">
          <p>
            💡 <strong>Example:</strong> "My name is Raj Kumar, I am 25 years old, I live in Mumbai, 
            my phone is 9876543210. I work as software developer at TCS for 2 years. 
            I know JavaScript, React, Node.js"
          </p>
          <p className="mt-2">
            🗣️ <strong>In Hindi:</strong> "मेरा नाम राज कुमार है, मैं 25 साल का हूं, मैं मुंबई में रहता हूं, 
            मेरा फोन 9876543210 है। मैं TCS में सॉफ्टवेयर डेवलपर का काम करता हूं।"
          </p>
        </div>
      </div>
    </div>
  );
}

export default VoiceRecorder;