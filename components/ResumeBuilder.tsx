'use client';

import { useState } from 'react';
import { FileText, Download, Eye, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
  };
  summary: string;
  experience: Array<{
    title: string;
    company: string;
    duration: string;
    description: string;
  }>;
  education: Array<{
    degree: string;
    school: string;
    year: string;
  }>;
  skills: string[];
  projects: Array<{
    name: string;
    description: string;
    technologies: string;
  }>;
}

const sampleResume: ResumeData = {
  personalInfo: {
    name: 'Jane Smith',
    email: 'jane.smith@email.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/janesmith',
    github: 'github.com/janesmith',
  },
  summary: 'Results-driven software engineer with 3+ years of experience building scalable web applications. Proficient in React, Node.js, and cloud technologies. Increased user engagement by 40% through optimized frontend performance.',
  experience: [
    {
      title: 'Frontend Developer',
      company: 'TechCorp Inc.',
      duration: '2022 - Present',
      description: '• Developed responsive web applications using React and TypeScript, improving load time by 35%\n• Collaborated with UX team to implement new features, increasing user satisfaction by 40%\n• Mentored 3 junior developers in best practices and code review processes',
    },
    {
      title: 'Junior Web Developer',
      company: 'StartupXYZ',
      duration: '2020 - 2022',
      description: '• Built RESTful APIs using Node.js and Express, handling 10,000+ daily requests\n• Implemented CI/CD pipeline reducing deployment time by 60%\n• Fixed 50+ bugs and optimized database queries, improving response time by 45%',
    },
  ],
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'State University',
      year: '2020',
    },
  ],
  skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Git', 'MongoDB', 'PostgreSQL'],
  projects: [
    {
      name: 'E-commerce Platform',
      description: 'Built a full-stack e-commerce application with payment integration and real-time inventory management',
      technologies: 'React, Node.js, MongoDB, Stripe API',
    },
    {
      name: 'Task Management App',
      description: 'Developed a collaborative task management tool with real-time updates and team collaboration features',
      technologies: 'Next.js, Firebase, Tailwind CSS',
    },
  ],
};

export default function ResumeBuilder() {
  const [resumeData, setResumeData] = useState<ResumeData>(sampleResume);
  const [activeSection, setActiveSection] = useState<string>('preview');
  const [atsScore, setAtsScore] = useState(85);

  const atsChecks = [
    { label: 'Uses standard section headings', passed: true },
    { label: 'Contains relevant keywords', passed: true },
    { label: 'Quantifies achievements', passed: true },
    { label: 'No graphics or images', passed: true },
    { label: 'Simple, clean formatting', passed: true },
    { label: 'Contact info clearly visible', passed: true },
    { label: 'Action verbs used', passed: true },
    { label: 'Appropriate length (1-2 pages)', passed: false },
  ];

  const handleDownload = () => {
    alert('Resume download functionality would generate a PDF here');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Editor Sidebar */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div className="flex items-center space-x-3 mb-6">
            <FileText className="h-6 w-6 text-blue-600" />
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Resume Builder</h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">ATS-Optimized</p>
            </div>
          </div>

          <div className="space-y-2">
            <button
              onClick={() => setActiveSection('preview')}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeSection === 'preview'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <Eye className="h-5 w-5 inline mr-2" />
              Preview
            </button>
            <button
              onClick={() => setActiveSection('ats')}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeSection === 'ats'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <CheckCircle className="h-5 w-5 inline mr-2" />
              ATS Analysis
            </button>
            <button
              onClick={() => setActiveSection('optimize')}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeSection === 'optimize'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <Sparkles className="h-5 w-5 inline mr-2" />
              AI Optimize
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={handleDownload}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-4 py-3 rounded-lg font-medium transition flex items-center justify-center"
            >
              <Download className="h-5 w-5 mr-2" />
              Download Resume
            </button>
          </div>
        </div>

        {/* ATS Score Card */}
        <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900 dark:to-blue-900 rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">ATS Score</h3>
          <div className="flex items-end space-x-2 mb-3">
            <span className="text-4xl font-bold text-green-600 dark:text-green-400">{atsScore}</span>
            <span className="text-xl text-gray-600 dark:text-gray-300 mb-1">/100</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 mb-3">
            <div
              className="bg-gradient-to-r from-green-600 to-blue-600 h-3 rounded-full transition-all"
              style={{ width: `${atsScore}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            Your resume is well-optimized for Applicant Tracking Systems
          </p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="lg:col-span-2">
        {activeSection === 'preview' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 max-w-4xl mx-auto">
            {/* Resume Preview */}
            <div className="space-y-6">
              {/* Header */}
              <div className="text-center border-b-2 border-gray-300 dark:border-gray-600 pb-4">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {resumeData.personalInfo.name}
                </h1>
                <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                  <span>{resumeData.personalInfo.email}</span>
                  <span>•</span>
                  <span>{resumeData.personalInfo.phone}</span>
                  <span>•</span>
                  <span>{resumeData.personalInfo.location}</span>
                </div>
                <div className="flex flex-wrap justify-center gap-3 text-sm text-blue-600 dark:text-blue-400 mt-1">
                  <span>{resumeData.personalInfo.linkedin}</span>
                  <span>•</span>
                  <span>{resumeData.personalInfo.github}</span>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 uppercase tracking-wide">
                  Professional Summary
                </h2>
                <p className="text-gray-700 dark:text-gray-300">{resumeData.summary}</p>
              </div>

              {/* Experience */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
                  Professional Experience
                </h2>
                <div className="space-y-4">
                  {resumeData.experience.map((exp, idx) => (
                    <div key={idx}>
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                        <span className="text-sm text-gray-600 dark:text-gray-400">{exp.duration}</span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 mb-2">{exp.company}</p>
                      <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line text-sm">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
                  Education
                </h2>
                <div className="space-y-2">
                  {resumeData.education.map((edu, idx) => (
                    <div key={idx} className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white">{edu.degree}</h3>
                        <p className="text-gray-700 dark:text-gray-300">{edu.school}</p>
                      </div>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{edu.year}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
                  Technical Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {resumeData.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
                  Projects
                </h2>
                <div className="space-y-3">
                  {resumeData.projects.map((project, idx) => (
                    <div key={idx}>
                      <h3 className="font-bold text-gray-900 dark:text-white">{project.name}</h3>
                      <p className="text-gray-700 dark:text-gray-300 text-sm mb-1">{project.description}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Technologies:</span> {project.technologies}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'ats' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">ATS Compatibility Check</h2>
            <div className="space-y-4">
              {atsChecks.map((check, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  {check.passed ? (
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="h-6 w-6 text-yellow-600 flex-shrink-0" />
                  )}
                  <span className="text-gray-900 dark:text-white">{check.label}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900 rounded-lg">
              <h3 className="text-lg font-bold text-blue-900 dark:text-blue-100 mb-3">ATS Tips</h3>
              <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
                <li>• Use standard fonts like Arial, Calibri, or Times New Roman</li>
                <li>• Include keywords from the job description</li>
                <li>• Use simple formatting without tables or graphics</li>
                <li>• Quantify achievements with numbers and percentages</li>
                <li>• Save as .docx or .pdf format</li>
                <li>• Keep to 1-2 pages maximum</li>
              </ul>
            </div>
          </div>
        )}

        {activeSection === 'optimize' && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8">
            <div className="flex items-center space-x-3 mb-6">
              <Sparkles className="h-8 w-8 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">AI-Powered Optimization</h2>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900 dark:to-indigo-900 rounded-lg">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">Suggestions</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Add more quantifiable metrics</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Include specific numbers like "increased revenue by 30%" or "managed team of 5"
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Use stronger action verbs</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Replace "worked on" with "architected", "implemented", or "optimized"
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Tailor to job description</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Match keywords from the target job posting to pass ATS filters
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Highlight relevant skills</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Prioritize skills that match your target role and industry
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition">
                Apply AI Suggestions
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
