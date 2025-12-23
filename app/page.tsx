'use client';

import { useState } from 'react';
import { Briefcase, BookOpen, TrendingUp, FileText, MessageSquare, Target, Users, Award } from 'lucide-react';
import JobBoard from '@/components/JobBoard';
import AITutor from '@/components/AITutor';
import TrendingTech from '@/components/TrendingTech';
import ResumeBuilder from '@/components/ResumeBuilder';
import CourseRecommendations from '@/components/CourseRecommendations';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'jobs' | 'courses' | 'trends' | 'resume' | 'tutor'>('jobs');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-lg">
                <Target className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">CareerPath</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Your Journey to Success</p>
              </div>
            </div>
            <nav className="hidden md:flex space-x-1">
              <button
                onClick={() => setActiveTab('jobs')}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition ${
                  activeTab === 'jobs'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Briefcase className="h-5 w-5" />
                <span>Jobs</span>
              </button>
              <button
                onClick={() => setActiveTab('courses')}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition ${
                  activeTab === 'courses'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <BookOpen className="h-5 w-5" />
                <span>Courses</span>
              </button>
              <button
                onClick={() => setActiveTab('trends')}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition ${
                  activeTab === 'trends'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <TrendingUp className="h-5 w-5" />
                <span>Trends</span>
              </button>
              <button
                onClick={() => setActiveTab('resume')}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition ${
                  activeTab === 'resume'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <FileText className="h-5 w-5" />
                <span>Resume</span>
              </button>
              <button
                onClick={() => setActiveTab('tutor')}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition ${
                  activeTab === 'tutor'
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <MessageSquare className="h-5 w-5" />
                <span>AI Tutor</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      <div className="md:hidden bg-white dark:bg-gray-800 shadow-md sticky top-16 z-40">
        <div className="flex overflow-x-auto px-4 py-2 space-x-2">
          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 whitespace-nowrap transition ${
              activeTab === 'jobs'
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700'
            }`}
          >
            <Briefcase className="h-4 w-4" />
            <span>Jobs</span>
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 whitespace-nowrap transition ${
              activeTab === 'courses'
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Courses</span>
          </button>
          <button
            onClick={() => setActiveTab('trends')}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 whitespace-nowrap transition ${
              activeTab === 'trends'
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700'
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            <span>Trends</span>
          </button>
          <button
            onClick={() => setActiveTab('resume')}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 whitespace-nowrap transition ${
              activeTab === 'resume'
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700'
            }`}
          >
            <FileText className="h-4 w-4" />
            <span>Resume</span>
          </button>
          <button
            onClick={() => setActiveTab('tutor')}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 whitespace-nowrap transition ${
              activeTab === 'tutor'
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700'
            }`}
          >
            <MessageSquare className="h-4 w-4" />
            <span>AI Tutor</span>
          </button>
        </div>
      </div>

      {/* Hero Section */}
      {activeTab === 'jobs' && (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-4xl font-bold mb-4">Launch Your Dream Career</h2>
              <p className="text-xl text-blue-100 mb-8">
                Discover opportunities with detailed roadmaps, personalized learning, and AI-powered guidance
              </p>
              <div className="flex flex-wrap justify-center gap-8 mt-8">
                <div className="flex items-center space-x-2">
                  <Users className="h-6 w-6" />
                  <span>10,000+ Students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Briefcase className="h-6 w-6" />
                  <span>5,000+ Jobs</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-6 w-6" />
                  <span>95% Success Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'jobs' && <JobBoard />}
        {activeTab === 'courses' && <CourseRecommendations />}
        {activeTab === 'trends' && <TrendingTech />}
        {activeTab === 'resume' && <ResumeBuilder />}
        {activeTab === 'tutor' && <AITutor />}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p>&copy; 2024 CareerPath. Empowering students to excel in their professional journeys.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
