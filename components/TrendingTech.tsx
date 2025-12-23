'use client';

import { TrendingUp, ArrowUp, ArrowDown, Minus, ExternalLink } from 'lucide-react';

interface Trend {
  id: number;
  name: string;
  category: string;
  popularity: number;
  change: number;
  description: string;
  resources: { title: string; url: string }[];
  demandLevel: 'High' | 'Medium' | 'Growing';
}

const trendingTech: Trend[] = [
  {
    id: 1,
    name: 'Artificial Intelligence & Machine Learning',
    category: 'AI/ML',
    popularity: 95,
    change: 12,
    description: 'AI continues to dominate with GPT models, computer vision, and generative AI transforming industries.',
    resources: [
      { title: 'Fast.ai - Practical Deep Learning', url: 'https://fast.ai' },
      { title: 'OpenAI Documentation', url: 'https://platform.openai.com/docs' },
      { title: 'Hugging Face Courses', url: 'https://huggingface.co/learn' },
    ],
    demandLevel: 'High',
  },
  {
    id: 2,
    name: 'Next.js & React',
    category: 'Frontend',
    popularity: 92,
    change: 8,
    description: 'Next.js 14 with App Router and Server Components is revolutionizing web development.',
    resources: [
      { title: 'Next.js Official Docs', url: 'https://nextjs.org/docs' },
      { title: 'React Documentation', url: 'https://react.dev' },
      { title: 'Vercel Learn', url: 'https://vercel.com/learn' },
    ],
    demandLevel: 'High',
  },
  {
    id: 3,
    name: 'TypeScript',
    category: 'Programming Language',
    popularity: 89,
    change: 5,
    description: 'TypeScript has become the standard for type-safe JavaScript development.',
    resources: [
      { title: 'TypeScript Handbook', url: 'https://www.typescriptlang.org/docs/' },
      { title: 'Total TypeScript', url: 'https://www.totaltypescript.com' },
      { title: 'Type Challenges', url: 'https://github.com/type-challenges/type-challenges' },
    ],
    demandLevel: 'High',
  },
  {
    id: 4,
    name: 'Kubernetes & Docker',
    category: 'DevOps',
    popularity: 87,
    change: 3,
    description: 'Container orchestration remains essential for modern cloud-native applications.',
    resources: [
      { title: 'Kubernetes Documentation', url: 'https://kubernetes.io/docs/' },
      { title: 'Docker Getting Started', url: 'https://docs.docker.com/get-started/' },
      { title: 'CNCF Training', url: 'https://www.cncf.io/training/' },
    ],
    demandLevel: 'High',
  },
  {
    id: 5,
    name: 'Rust',
    category: 'Programming Language',
    popularity: 78,
    change: 15,
    description: 'Rust is gaining massive traction for systems programming and WebAssembly.',
    resources: [
      { title: 'The Rust Book', url: 'https://doc.rust-lang.org/book/' },
      { title: 'Rustlings Exercises', url: 'https://github.com/rust-lang/rustlings' },
      { title: 'Rust by Example', url: 'https://doc.rust-lang.org/rust-by-example/' },
    ],
    demandLevel: 'Growing',
  },
  {
    id: 6,
    name: 'GraphQL',
    category: 'API',
    popularity: 75,
    change: 2,
    description: 'GraphQL provides efficient data fetching for modern applications.',
    resources: [
      { title: 'GraphQL Official Docs', url: 'https://graphql.org/learn/' },
      { title: 'Apollo GraphQL', url: 'https://www.apollographql.com/docs/' },
      { title: 'How to GraphQL', url: 'https://www.howtographql.com' },
    ],
    demandLevel: 'Medium',
  },
  {
    id: 7,
    name: 'Tailwind CSS',
    category: 'CSS Framework',
    popularity: 88,
    change: 10,
    description: 'Utility-first CSS framework that has transformed how developers style applications.',
    resources: [
      { title: 'Tailwind Documentation', url: 'https://tailwindcss.com/docs' },
      { title: 'Tailwind UI', url: 'https://tailwindui.com' },
      { title: 'Headless UI', url: 'https://headlessui.com' },
    ],
    demandLevel: 'High',
  },
  {
    id: 8,
    name: 'Blockchain & Web3',
    category: 'Emerging Tech',
    popularity: 72,
    change: -5,
    description: 'Decentralized applications and smart contracts continue to evolve.',
    resources: [
      { title: 'Ethereum Documentation', url: 'https://ethereum.org/en/developers/docs/' },
      { title: 'Solidity Docs', url: 'https://docs.soliditylang.org' },
      { title: 'Web3 University', url: 'https://www.web3.university' },
    ],
    demandLevel: 'Medium',
  },
  {
    id: 9,
    name: 'Serverless & Edge Computing',
    category: 'Cloud',
    popularity: 85,
    change: 7,
    description: 'Edge functions and serverless architecture enable global, low-latency applications.',
    resources: [
      { title: 'Vercel Edge Functions', url: 'https://vercel.com/docs/functions' },
      { title: 'AWS Lambda Docs', url: 'https://docs.aws.amazon.com/lambda/' },
      { title: 'Cloudflare Workers', url: 'https://workers.cloudflare.com' },
    ],
    demandLevel: 'Growing',
  },
  {
    id: 10,
    name: 'Python Data Science',
    category: 'Data Science',
    popularity: 91,
    change: 4,
    description: 'Python remains dominant for data analysis, ML, and scientific computing.',
    resources: [
      { title: 'Python Data Science Handbook', url: 'https://jakevdp.github.io/PythonDataScienceHandbook/' },
      { title: 'Kaggle Courses', url: 'https://www.kaggle.com/learn' },
      { title: 'Pandas Documentation', url: 'https://pandas.pydata.org/docs/' },
    ],
    demandLevel: 'High',
  },
];

export default function TrendingTech() {
  const getChangeIcon = (change: number) => {
    if (change > 0) return <ArrowUp className="h-4 w-4 text-green-500" />;
    if (change < 0) return <ArrowDown className="h-4 w-4 text-red-500" />;
    return <Minus className="h-4 w-4 text-gray-500" />;
  };

  const getDemandColor = (level: string) => {
    switch (level) {
      case 'High':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Growing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default:
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex items-center space-x-3 mb-4">
          <TrendingUp className="h-8 w-8 text-blue-600" />
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Trending Technologies</h2>
            <p className="text-gray-600 dark:text-gray-300">Stay ahead with the latest tech trends and in-demand skills</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 p-4 rounded-lg">
            <p className="text-sm text-blue-600 dark:text-blue-300 font-medium">Most In-Demand</p>
            <p className="text-2xl font-bold text-blue-900 dark:text-white mt-1">AI/ML & React</p>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 p-4 rounded-lg">
            <p className="text-sm text-green-600 dark:text-green-300 font-medium">Fastest Growing</p>
            <p className="text-2xl font-bold text-green-900 dark:text-white mt-1">Rust & AI</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 p-4 rounded-lg">
            <p className="text-sm text-purple-600 dark:text-purple-300 font-medium">Categories</p>
            <p className="text-2xl font-bold text-purple-900 dark:text-white mt-1">10+ Areas</p>
          </div>
        </div>
      </div>

      {/* Trending Technologies List */}
      <div className="grid grid-cols-1 gap-4">
        {trendingTech.map((tech, index) => (
          <div key={tech.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-4 flex-1">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-lg flex items-center justify-center text-xl font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{tech.name}</h3>
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-sm">
                      {tech.category}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getDemandColor(tech.demandLevel)}`}>
                      {tech.demandLevel} Demand
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-3">{tech.description}</p>

                  {/* Popularity Bar */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Popularity Score</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-gray-900 dark:text-white">{tech.popularity}%</span>
                        <div className="flex items-center">
                          {getChangeIcon(tech.change)}
                          <span className={`text-sm ml-1 ${
                            tech.change > 0 ? 'text-green-600' : tech.change < 0 ? 'text-red-600' : 'text-gray-600'
                          }`}>
                            {Math.abs(tech.change)}%
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all"
                        style={{ width: `${tech.popularity}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Resources */}
                  <div>
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Learning Resources:</p>
                    <div className="flex flex-wrap gap-2">
                      {tech.resources.map((resource, idx) => (
                        <a
                          key={idx}
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-3 py-1 bg-blue-50 dark:bg-blue-900 text-blue-700 dark:text-blue-200 rounded-lg text-sm hover:bg-blue-100 dark:hover:bg-blue-800 transition"
                        >
                          {resource.title}
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
