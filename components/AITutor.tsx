'use client';

import { useState } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

interface Message {
  id: number;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

const sampleResponses = [
  "That's a great question! Let me help you understand that concept...",
  "Based on your learning path, I recommend focusing on...",
  "Here's a personalized explanation tailored to your level...",
  "Let's break this down step by step...",
  "I notice you're working on [topic]. This connects well with...",
];

export default function AITutor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'ai',
      content: "Hello! I'm your AI Career Tutor. I can help you with personalized learning recommendations, explain complex concepts, guide you through your career roadmap, and answer any questions about courses or technologies. What would you like to learn today?",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        type: 'ai',
        content: generateAIResponse(inputMessage),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();

    if (input.includes('react') || input.includes('frontend')) {
      return "React is a fantastic choice for frontend development! Here's what I recommend:\n\n1. Start with the official React documentation\n2. Build small components before tackling full projects\n3. Learn hooks thoroughly - useState, useEffect, and useContext are essential\n4. Practice with real projects like a todo app, weather app, or portfolio site\n5. Explore Next.js for production-ready applications\n\nWould you like me to recommend specific courses or resources?";
    }

    if (input.includes('python') || input.includes('data')) {
      return "Python is excellent for data science and general programming! Here's a learning path:\n\n1. Master Python basics: variables, functions, and data structures\n2. Learn NumPy and Pandas for data manipulation\n3. Study Matplotlib and Seaborn for visualization\n4. Dive into machine learning with scikit-learn\n5. Explore deep learning with TensorFlow or PyTorch\n\nShould I suggest some beginner-friendly projects?";
    }

    if (input.includes('job') || input.includes('career') || input.includes('apply')) {
      return "Great question about career development! Here's my advice:\n\n1. Build a strong portfolio with 3-5 quality projects\n2. Optimize your resume with ATS-friendly keywords\n3. Network on LinkedIn and attend tech meetups\n4. Practice coding challenges on LeetCode or HackerRank\n5. Prepare for behavioral interviews with STAR method\n\nWould you like help with resume building or interview preparation?";
    }

    if (input.includes('course') || input.includes('learn') || input.includes('study')) {
      return "I can recommend personalized courses based on your goals! Here are some top options:\n\n1. **Frontend Development**: The Odin Project, freeCodeCamp\n2. **Backend Development**: Node.js courses on Udemy, FastAPI tutorials\n3. **Data Science**: Coursera's Data Science Specialization, Kaggle courses\n4. **DevOps**: AWS Certified courses, Docker Mastery\n\nWhat specific area interests you most?";
    }

    if (input.includes('resume') || input.includes('cv')) {
      return "Let me help you create an ATS-friendly resume! Key tips:\n\n1. Use a clean, simple format without graphics or tables\n2. Include keywords from the job description\n3. Quantify achievements (e.g., 'Improved performance by 40%')\n4. List technical skills prominently\n5. Keep it to 1-2 pages maximum\n\nYou can use our Resume Builder tool to create a professional resume. Would you like guidance on any specific section?";
    }

    return sampleResponses[Math.floor(Math.random() * sampleResponses.length)] +
           "\n\nI can help you with:\n• Course recommendations\n• Career guidance\n• Technical concepts\n• Resume optimization\n• Interview preparation\n\nWhat specific topic would you like to explore?";
  };

  const quickQuestions = [
    "How do I start learning web development?",
    "What skills do I need for a data science role?",
    "How can I improve my resume?",
    "What are the trending technologies in 2024?",
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
          <div className="flex items-center space-x-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">AI Career Tutor</h2>
              <p className="text-blue-100">Personalized guidance for your learning journey</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="h-[500px] overflow-y-auto p-6 space-y-4 bg-gray-50 dark:bg-gray-900">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start space-x-2 max-w-[80%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  message.type === 'ai'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-600 text-white'
                }`}>
                  {message.type === 'ai' ? <Bot className="h-5 w-5" /> : <User className="h-5 w-5" />}
                </div>
                <div>
                  <div className={`rounded-lg p-4 ${
                    message.type === 'ai'
                      ? 'bg-white dark:bg-gray-800 shadow-md'
                      : 'bg-blue-600 text-white'
                  }`}>
                    <p className={`whitespace-pre-line ${message.type === 'user' ? 'text-white' : 'text-gray-800 dark:text-gray-200'}`}>
                      {message.content}
                    </p>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 px-2">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-2 max-w-[80%]">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
                  <Bot className="h-5 w-5" />
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div className="px-6 py-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">Quick questions:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputMessage(question)}
                  className="text-left text-sm p-3 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition text-gray-700 dark:text-gray-300"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-4 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          <div className="flex space-x-2">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything about your career or learning path..."
              className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg transition flex items-center"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
