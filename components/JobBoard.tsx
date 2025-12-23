'use client';

import { useState } from 'react';
import { MapPin, DollarSign, Clock, Briefcase, ChevronRight, Search, Filter } from 'lucide-react';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  description: string;
  skills: string[];
  roadmap: {
    phase: string;
    description: string;
    duration: string;
  }[];
}

const sampleJobs: Job[] = [
  {
    id: 1,
    title: 'Frontend Developer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$80k - $120k',
    posted: '2 days ago',
    description: 'Build amazing user experiences with React and modern web technologies.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js'],
    roadmap: [
      { phase: 'Month 1-2', description: 'Learn core React fundamentals and hooks', duration: '2 months' },
      { phase: 'Month 3-4', description: 'Master TypeScript and component architecture', duration: '2 months' },
      { phase: 'Month 5-6', description: 'Build portfolio projects and practice coding challenges', duration: '2 months' },
      { phase: 'Month 7', description: 'Apply to positions and prepare for interviews', duration: '1 month' },
    ],
  },
  {
    id: 2,
    title: 'Full Stack Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    type: 'Full-time',
    salary: '$90k - $140k',
    posted: '5 days ago',
    description: 'Join our team to build scalable web applications from end to end.',
    skills: ['Node.js', 'React', 'MongoDB', 'AWS'],
    roadmap: [
      { phase: 'Month 1-3', description: 'Master frontend with React and backend with Node.js', duration: '3 months' },
      { phase: 'Month 4-5', description: 'Learn database design and API development', duration: '2 months' },
      { phase: 'Month 6-7', description: 'Study cloud services and deployment', duration: '2 months' },
      { phase: 'Month 8', description: 'Build full-stack projects and apply', duration: '1 month' },
    ],
  },
  {
    id: 3,
    title: 'Data Scientist',
    company: 'AI Solutions',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$100k - $150k',
    posted: '1 week ago',
    description: 'Analyze data and build ML models to drive business insights.',
    skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow'],
    roadmap: [
      { phase: 'Month 1-2', description: 'Learn Python programming and data structures', duration: '2 months' },
      { phase: 'Month 3-4', description: 'Study statistics and data analysis', duration: '2 months' },
      { phase: 'Month 5-7', description: 'Master machine learning algorithms and tools', duration: '3 months' },
      { phase: 'Month 8-9', description: 'Build portfolio projects and apply', duration: '2 months' },
    ],
  },
  {
    id: 4,
    title: 'UX/UI Designer',
    company: 'DesignHub',
    location: 'Austin, TX',
    type: 'Contract',
    salary: '$70k - $100k',
    posted: '3 days ago',
    description: 'Create beautiful and intuitive user experiences for web and mobile.',
    skills: ['Figma', 'Adobe XD', 'User Research', 'Prototyping'],
    roadmap: [
      { phase: 'Month 1-2', description: 'Learn design fundamentals and tools', duration: '2 months' },
      { phase: 'Month 3-4', description: 'Study UX research and user psychology', duration: '2 months' },
      { phase: 'Month 5-6', description: 'Build portfolio with real projects', duration: '2 months' },
      { phase: 'Month 7', description: 'Network and apply to positions', duration: '1 month' },
    ],
  },
  {
    id: 5,
    title: 'DevOps Engineer',
    company: 'CloudTech',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$110k - $160k',
    posted: '4 days ago',
    description: 'Automate and optimize infrastructure for high-scale applications.',
    skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD'],
    roadmap: [
      { phase: 'Month 1-2', description: 'Learn Linux fundamentals and scripting', duration: '2 months' },
      { phase: 'Month 3-5', description: 'Master containerization and orchestration', duration: '3 months' },
      { phase: 'Month 6-7', description: 'Study cloud platforms and automation', duration: '2 months' },
      { phase: 'Month 8', description: 'Get certified and apply', duration: '1 month' },
    ],
  },
  {
    id: 6,
    title: 'Mobile Developer',
    company: 'AppMasters',
    location: 'Boston, MA',
    type: 'Full-time',
    salary: '$85k - $130k',
    posted: '1 day ago',
    description: 'Build native mobile applications for iOS and Android platforms.',
    skills: ['React Native', 'Swift', 'Kotlin', 'Mobile UI'],
    roadmap: [
      { phase: 'Month 1-3', description: 'Learn mobile development fundamentals', duration: '3 months' },
      { phase: 'Month 4-5', description: 'Master platform-specific features', duration: '2 months' },
      { phase: 'Month 6-7', description: 'Build and publish apps to stores', duration: '2 months' },
      { phase: 'Month 8', description: 'Prepare portfolio and apply', duration: '1 month' },
    ],
  },
];

export default function JobBoard() {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredJobs = sampleJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterType === 'all' || job.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Job List */}
      <div className="lg:col-span-1 space-y-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search jobs, companies, skills..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            />
          </div>
          <div className="flex items-center space-x-2 mb-4">
            <Filter className="h-5 w-5 text-gray-600 dark:text-gray-300" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All Types</option>
              <option value="full-time">Full-time</option>
              <option value="contract">Contract</option>
              <option value="remote">Remote</option>
            </select>
          </div>
        </div>

        <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              onClick={() => setSelectedJob(job)}
              className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 cursor-pointer transition hover:shadow-lg ${
                selectedJob?.id === job.id ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-1">{job.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-2">{job.company}</p>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 space-x-4 mb-2">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {job.location}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {job.posted}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{job.salary}</span>
                <span className="text-xs px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded">
                  {job.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Job Details */}
      <div className="lg:col-span-2">
        {selectedJob ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
            <div className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{selectedJob.title}</h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-4">{selectedJob.company}</p>
              <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-300 mb-4">
                <div className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  {selectedJob.location}
                </div>
                <div className="flex items-center">
                  <Briefcase className="h-5 w-5 mr-2" />
                  {selectedJob.type}
                </div>
                <div className="flex items-center">
                  <DollarSign className="h-5 w-5 mr-2" />
                  {selectedJob.salary}
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  Posted {selectedJob.posted}
                </div>
              </div>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition flex items-center">
                Apply Now
                <ChevronRight className="h-5 w-5 ml-2" />
              </button>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Description</h3>
              <p className="text-gray-600 dark:text-gray-300">{selectedJob.description}</p>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {selectedJob.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Career Roadmap</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Follow this personalized roadmap to prepare for this role:
              </p>
              <div className="space-y-4">
                {selectedJob.roadmap.map((phase, index) => (
                  <div key={index} className="flex">
                    <div className="flex flex-col items-center mr-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-600 text-white rounded-full font-bold">
                        {index + 1}
                      </div>
                      {index < selectedJob.roadmap.length - 1 && (
                        <div className="w-0.5 h-full bg-blue-300 dark:bg-blue-700 mt-2"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold text-gray-900 dark:text-white">{phase.phase}</h4>
                        <span className="text-sm text-gray-500 dark:text-gray-400">{phase.duration}</span>
                      </div>
                      <p className="text-gray-600 dark:text-gray-300">{phase.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-12 text-center">
            <Briefcase className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Select a Job</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Choose a job from the list to view details and career roadmap
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
