'use client';

import { useState } from 'react';
import { BookOpen, Star, Clock, Award, Filter, Target } from 'lucide-react';

interface Course {
  id: number;
  title: string;
  provider: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  rating: number;
  students: string;
  price: string;
  description: string;
  skills: string[];
  image: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: 'Complete Web Development Bootcamp',
    provider: 'Udemy',
    category: 'Web Development',
    level: 'Beginner',
    duration: '65 hours',
    rating: 4.7,
    students: '850K',
    price: 'Free',
    description: 'Learn full-stack web development from scratch with HTML, CSS, JavaScript, React, Node.js, and more.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],
    image: '🌐',
  },
  {
    id: 2,
    title: 'Machine Learning Specialization',
    provider: 'Coursera',
    category: 'AI/ML',
    level: 'Intermediate',
    duration: '3 months',
    rating: 4.9,
    students: '500K',
    price: 'Free',
    description: 'Master machine learning fundamentals with hands-on projects. Taught by Andrew Ng.',
    skills: ['Python', 'TensorFlow', 'Machine Learning', 'Deep Learning'],
    image: '🤖',
  },
  {
    id: 3,
    title: 'React - The Complete Guide',
    provider: 'Udemy',
    category: 'Frontend',
    level: 'Intermediate',
    duration: '48 hours',
    rating: 4.6,
    students: '600K',
    price: 'Free',
    description: 'Dive deep into React.js including Hooks, Redux, Next.js, and React Router.',
    skills: ['React', 'Redux', 'Next.js', 'TypeScript'],
    image: '⚛️',
  },
  {
    id: 4,
    title: 'Data Science Career Track',
    provider: 'DataCamp',
    category: 'Data Science',
    level: 'Beginner',
    duration: '88 hours',
    rating: 4.5,
    students: '250K',
    price: 'Free Trial',
    description: 'Learn Python, statistics, machine learning, and data visualization for data science.',
    skills: ['Python', 'Pandas', 'NumPy', 'SQL', 'Matplotlib'],
    image: '📊',
  },
  {
    id: 5,
    title: 'AWS Certified Solutions Architect',
    provider: 'A Cloud Guru',
    category: 'Cloud',
    level: 'Intermediate',
    duration: '30 hours',
    rating: 4.8,
    students: '300K',
    price: 'Free Trial',
    description: 'Prepare for AWS certification and learn cloud architecture best practices.',
    skills: ['AWS', 'Cloud Architecture', 'EC2', 'S3', 'Lambda'],
    image: '☁️',
  },
  {
    id: 6,
    title: 'Python for Everybody',
    provider: 'Coursera',
    category: 'Programming',
    level: 'Beginner',
    duration: '8 months',
    rating: 4.8,
    students: '1M+',
    price: 'Free',
    description: 'Learn Python programming from scratch with practical applications.',
    skills: ['Python', 'Data Structures', 'Web Scraping', 'Databases'],
    image: '🐍',
  },
  {
    id: 7,
    title: 'DevOps Engineering',
    provider: 'Pluralsight',
    category: 'DevOps',
    level: 'Advanced',
    duration: '40 hours',
    rating: 4.6,
    students: '180K',
    price: 'Free Trial',
    description: 'Master CI/CD, containerization, Kubernetes, and infrastructure as code.',
    skills: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'CI/CD'],
    image: '⚙️',
  },
  {
    id: 8,
    title: 'UI/UX Design Specialization',
    provider: 'Coursera',
    category: 'Design',
    level: 'Beginner',
    duration: '6 months',
    rating: 4.7,
    students: '400K',
    price: 'Free',
    description: 'Learn user experience design, prototyping, and user research methodologies.',
    skills: ['Figma', 'User Research', 'Prototyping', 'UI Design'],
    image: '🎨',
  },
  {
    id: 9,
    title: 'Blockchain Fundamentals',
    provider: 'edX',
    category: 'Blockchain',
    level: 'Intermediate',
    duration: '12 weeks',
    rating: 4.4,
    students: '150K',
    price: 'Free',
    description: 'Understand blockchain technology, smart contracts, and decentralized applications.',
    skills: ['Blockchain', 'Solidity', 'Smart Contracts', 'Web3'],
    image: '⛓️',
  },
  {
    id: 10,
    title: 'Mobile App Development',
    provider: 'Udacity',
    category: 'Mobile',
    level: 'Intermediate',
    duration: '4 months',
    rating: 4.5,
    students: '200K',
    price: 'Free Trial',
    description: 'Build native mobile apps for iOS and Android using React Native.',
    skills: ['React Native', 'iOS', 'Android', 'Mobile UI'],
    image: '📱',
  },
  {
    id: 11,
    title: 'Cybersecurity Fundamentals',
    provider: 'Coursera',
    category: 'Security',
    level: 'Beginner',
    duration: '5 months',
    rating: 4.6,
    students: '220K',
    price: 'Free',
    description: 'Learn network security, cryptography, and ethical hacking basics.',
    skills: ['Network Security', 'Cryptography', 'Ethical Hacking', 'Firewalls'],
    image: '🔒',
  },
  {
    id: 12,
    title: 'Advanced TypeScript',
    provider: 'Frontend Masters',
    category: 'Programming',
    level: 'Advanced',
    duration: '20 hours',
    rating: 4.8,
    students: '90K',
    price: 'Free Trial',
    description: 'Deep dive into TypeScript generics, type guards, and advanced patterns.',
    skills: ['TypeScript', 'Generics', 'Type Systems', 'Advanced Patterns'],
    image: '📘',
  },
];

export default function CourseRecommendations() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['all', ...Array.from(new Set(courses.map(c => c.category)))];
  const levels = ['all', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesLevel && matchesSearch;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Intermediate':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Advanced':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-4">
          <BookOpen className="h-8 w-8 text-blue-600" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Personalized Course Recommendations</h2>
            <p className="text-gray-600 dark:text-gray-300">Curated learning paths tailored to your career goals</p>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Search</label>
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Level</label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            >
              {levels.map(level => (
                <option key={level} value={level}>
                  {level === 'all' ? 'All Levels' : level}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-2 mt-4 text-sm text-gray-600 dark:text-gray-400">
          <Target className="h-4 w-4" />
          <span>Showing {filteredCourses.length} personalized courses based on your profile</span>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div key={course.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 h-32 flex items-center justify-center text-6xl">
              {course.image}
            </div>
            <div className="p-5">
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getLevelColor(course.level)}`}>
                  {course.level}
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-400">{course.provider}</span>
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{course.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">{course.description}</p>

              <div className="flex items-center justify-between mb-3 text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="ml-1 text-gray-900 dark:text-white">{course.rating}</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mb-4 text-sm text-gray-600 dark:text-gray-400">
                <span>{course.students} students</span>
                <span className="font-bold text-green-600 dark:text-green-400">{course.price}</span>
              </div>

              <div className="flex flex-wrap gap-1 mb-4">
                {course.skills.slice(0, 3).map((skill, idx) => (
                  <span key={idx} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs">
                    {skill}
                  </span>
                ))}
                {course.skills.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs">
                    +{course.skills.length - 3} more
                  </span>
                )}
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition flex items-center justify-center">
                <Award className="h-4 w-4 mr-2" />
                Enroll Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-12 text-center">
          <Filter className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No courses found</h3>
          <p className="text-gray-600 dark:text-gray-300">
            Try adjusting your filters or search terms
          </p>
        </div>
      )}
    </div>
  );
}
