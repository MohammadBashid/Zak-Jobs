import { NextRequest, NextResponse } from 'next/server';

const COMPANY_PROFILES = [
  {
    name: 'Aether Labs',
    logo: '/placeholder-logo.svg',
    description:
      'Aether Labs powers custom AI products for fintech and healthcare with a culture of rapid innovation.',
    size: '500-1000 employees',
    website: 'https://aetherlabs.com',
    rating: 4.8,
    reviews: 218,
  },
  {
    name: 'Nimbus Works',
    logo: '/placeholder-logo.svg',
    description:
      'Nimbus Works builds resilient cloud platforms and automation tools used by global enterprise teams.',
    size: '250-500 employees',
    website: 'https://nimbusworks.io',
    rating: 4.6,
    reviews: 175,
  },
  {
    name: 'Pioneer Systems',
    logo: '/placeholder-logo.svg',
    description:
      'Pioneer Systems helps scale engineering teams with next-generation SaaS products and secure backend services.',
    size: '1000+ employees',
    website: 'https://pioneersystems.com',
    rating: 4.7,
    reviews: 320,
  },
  {
    name: 'Vertex Digital',
    logo: '/placeholder-logo.svg',
    description:
      'Vertex Digital creates immersive product experiences for marketplaces, mobility, and consumer brands.',
    size: '150-300 employees',
    website: 'https://vertex.digital',
    rating: 4.5,
    reviews: 142,
  },
  {
    name: 'SignalPath',
    logo: '/placeholder-logo.svg',
    description:
      'SignalPath builds analytics pipelines and AI-driven insights for digital health and logistics teams.',
    size: '300-600 employees',
    website: 'https://signalpath.ai',
    rating: 4.9,
    reviews: 198,
  },
];

const JOB_TEMPLATES = [
  {
    title: 'Senior React Engineer',
    category: 'Senior',
    jobType: 'Full-time',
    experienceLevel: 'Senior',
    location: 'San Francisco, CA',
    salaryMin: 140000,
    salaryMax: 180000,
    skills: ['React', 'TypeScript', 'GraphQL', 'Storybook', 'Tailwind CSS', 'Design Systems'],
    requirements: ['5+ years React', 'Component-driven development', 'Cross-team collaboration', 'Web performance'],
    benefits: ['Comprehensive health care', '401(k) matching', 'Flexible PTO', 'Learning stipend', 'Wellness reimbursement'],
    perks: ['Weekly innovation sprints', 'Remote-first team', 'Home office stipend', 'Industry conference budget'],
    growthPath: ['Tech Lead', 'Staff Engineer', 'Director of Engineering'],
    certifications: ['React Professional', 'AWS Certified Developer'],
    description:
      'Join our product team to lead React architecture, build modern experiences, and coach junior engineers.',
    trending: true,
    remotePercentage: 80,
    analytics: {
      applicationRate: 24,
      acceptanceRate: 14,
      salaryStats: { avg: 160000, median: 158000 },
    },
  },
  {
    title: 'Machine Learning Engineer',
    category: 'Senior',
    jobType: 'Full-time',
    experienceLevel: 'Senior',
    location: 'New York, NY',
    salaryMin: 150000,
    salaryMax: 190000,
    skills: ['Python', 'TensorFlow', 'PyTorch', 'ML Ops', 'Data Modeling'],
    requirements: ['ML production experience', 'Model monitoring', 'Data pipelines', 'A/B testing'],
    benefits: ['Stock options', 'Health + dental', 'Parental leave', 'Remote allowances', 'Professional coaching'],
    perks: ['Innovation retreats', 'Monthly hackathons', 'Executive mentorship', 'Learning credits'],
    growthPath: ['Principal ML Engineer', 'AI Architect', 'Head of AI'],
    certifications: ['Google Cloud ML', 'TensorFlow Developer'],
    description:
      'Build and deploy scalable machine learning systems that drive customer personalization and automation.',
    trending: true,
    remotePercentage: 60,
    analytics: {
      applicationRate: 32,
      acceptanceRate: 11,
      salaryStats: { avg: 170000, median: 168000 },
    },
  },
  {
    title: 'Senior Go Backend Engineer',
    category: 'Senior',
    jobType: 'Full-time',
    experienceLevel: 'Senior',
    location: 'Seattle, WA',
    salaryMin: 145000,
    salaryMax: 175000,
    skills: ['Go', 'gRPC', 'Kubernetes', 'PostgreSQL', 'Distributed Systems'],
    requirements: ['Microservices', 'Cloud infrastructure', 'Monitoring', 'Performance tuning'],
    benefits: ['Commuter stipend', 'Retreats', 'Employee equity', 'Wellness benefits', 'Training budgets'],
    perks: ['Technical book budget', 'Leadership forums', 'Lunch-and-learn series', 'Flexible hours'],
    growthPath: ['Lead Backend Engineer', 'Engineering Manager', 'Director of Platform'],
    certifications: ['Kubernetes Administrator', 'Cloud Certified DevOps'],
    description:
      'Design backend services for high-scale systems and partner with product teams to launch reliable APIs.',
    trending: false,
    remotePercentage: 70,
    analytics: {
      applicationRate: 19,
      acceptanceRate: 16,
      salaryStats: { avg: 160000, median: 160000 },
    },
  },
  {
    title: 'Senior Product Manager',
    category: 'Specialized',
    jobType: 'Full-time',
    experienceLevel: 'Senior',
    location: 'Boston, MA',
    salaryMin: 135000,
    salaryMax: 170000,
    skills: ['Product Strategy', 'Roadmapping', 'User Research', 'Stakeholder Management'],
    requirements: ['5+ years product leadership', 'Data-driven decision making', 'Cross-functional planning'],
    benefits: ['Executive coaching', 'Generous PTO', 'Healthcare coverage', '401(k) plan', 'Remote equipment budget'],
    perks: ['Company offsites', 'Cross-team socials', 'Innovation awards', 'Wellness stipend'],
    growthPath: ['Group Product Manager', 'Head of Product', 'VP of Product'],
    certifications: ['Certified Scrum Product Owner'],
    description:
      'Lead a high-value product line and work closely with design, engineering, and operations teams.',
    trending: true,
    remotePercentage: 50,
    analytics: {
      applicationRate: 28,
      acceptanceRate: 13,
      salaryStats: { avg: 152500, median: 150000 },
    },
  },
  {
    title: 'Lead UX Designer',
    category: 'Specialized',
    jobType: 'Full-time',
    experienceLevel: 'Senior',
    location: 'Austin, TX',
    salaryMin: 125000,
    salaryMax: 155000,
    skills: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'Accessibility'],
    requirements: ['Design leadership', 'Collaboration with product and engineering', 'Customer empathy'],
    benefits: ['Design tool budget', 'Health insurance', 'Retreats', 'Flexible PTO', 'Parental leave'],
    perks: ['Creative workshops', 'Team innovation days', 'Industry networking', 'Wellbeing programs'],
    growthPath: ['Design Director', 'Head of UX', 'VP Design'],
    certifications: ['UX Certification'],
    description:
      'Shape product experiences across web and mobile while mentoring a growing design team.',
    trending: false,
    remotePercentage: 80,
    analytics: {
      applicationRate: 22,
      acceptanceRate: 17,
      salaryStats: { avg: 140000, median: 138000 },
    },
  },
  {
    title: 'Mid-Level Full Stack Engineer',
    category: 'Mid-Level',
    jobType: 'Full-time',
    experienceLevel: 'Mid-level',
    location: 'Denver, CO',
    salaryMin: 105000,
    salaryMax: 130000,
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    requirements: ['3+ years engineering', 'REST API development', 'Frontend design collaboration'],
    benefits: ['Stock awards', 'Medical insurance', 'Mentorship programs', 'Paid volunteer days'],
    perks: ['Team socials', 'Office snacks', 'Daily standups', 'Innovation challenges'],
    growthPath: ['Senior Engineer', 'Tech Lead', 'Engineering Manager'],
    certifications: ['AWS Certified Developer'],
    description:
      'Build full stack solutions across user-facing apps and backend services in a supportive engineering team.',
    trending: true,
    remotePercentage: 70,
    analytics: {
      applicationRate: 35,
      acceptanceRate: 20,
      salaryStats: { avg: 117500, median: 116000 },
    },
  },
];

const createJob = (template: any, index: number) => {
  const companyProfile = COMPANY_PROFILES[index % COMPANY_PROFILES.length];

  return {
    _id: `${index + 1}`,
    title: template.title,
    company: companyProfile.name,
    companyProfile,
    location: template.location,
    salary: {
      min: template.salaryMin,
      max: template.salaryMax,
      currency: 'USD',
    },
    description: template.description,
    benefits: template.benefits,
    perks: template.perks,
    growthPath: template.growthPath,
    requirements: template.requirements,
    certifications: template.certifications,
    skills: template.skills,
    jobType: template.jobType,
    experienceLevel: template.experienceLevel,
    category: template.category,
    postedDate: new Date(Date.now() - (index * 2 + 1) * 86400000).toISOString(),
    deadline: new Date(Date.now() + (25 + index) * 86400000).toISOString(),
    remotePercentage: template.remotePercentage,
    views: 220 + index * 12,
    applicants: 18 + index * 3,
    savedCount: 10 + index * 4,
    trending: template.trending,
    analytics: template.analytics,
    logo: companyProfile.logo,
  };
};

const MOCK_JOBS = Array.from({ length: 52 }, (_, idx) =>
  createJob(JOB_TEMPLATES[idx % JOB_TEMPLATES.length], idx)
);

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search')?.toLowerCase() || '';
    const id = searchParams.get('id');
    const locationFilters = searchParams.getAll('location');
    const jobTypeFilters = searchParams.getAll('jobType');
    const experienceFilters = searchParams.getAll('experienceLevel');
    const categoryFilters = searchParams.getAll('category');
    const salaryMin = parseInt(searchParams.get('salaryMin') || '0');
    const salaryMax = parseInt(searchParams.get('salaryMax') || '0');
    const skillsFilters = searchParams.getAll('skills').map((skill) => skill.toLowerCase());

    let filteredJobs = MOCK_JOBS;

    if (id) {
      filteredJobs = filteredJobs.filter((job) => job._id === id);
    }

    if (search) {
      filteredJobs = filteredJobs.filter(
        (job) =>
          job.title.toLowerCase().includes(search) ||
          job.company.toLowerCase().includes(search) ||
          job.description.toLowerCase().includes(search) ||
          job.requirements.some((req: string) => req.toLowerCase().includes(search)) ||
          job.skills.some((skill: string) => skill.toLowerCase().includes(search))
      );
    }

    if (locationFilters.length) {
      filteredJobs = filteredJobs.filter((job) =>
        locationFilters.includes(job.location)
      );
    }

    if (jobTypeFilters.length) {
      filteredJobs = filteredJobs.filter((job) =>
        jobTypeFilters.includes(job.jobType)
      );
    }

    if (experienceFilters.length) {
      filteredJobs = filteredJobs.filter((job) =>
        experienceFilters.includes(job.experienceLevel)
      );
    }

    if (categoryFilters.length) {
      filteredJobs = filteredJobs.filter((job) =>
        categoryFilters.includes(job.category)
      );
    }

    if (salaryMin > 0) {
      filteredJobs = filteredJobs.filter((job) => job.salary.max >= salaryMin);
    }

    if (salaryMax > 0) {
      filteredJobs = filteredJobs.filter((job) => job.salary.min <= salaryMax);
    }

    if (skillsFilters.length) {
      filteredJobs = filteredJobs.filter((job) =>
        skillsFilters.every((skill: string) =>
          job.skills.some((jobSkill: string) => jobSkill.toLowerCase().includes(skill))
        )
      );
    }

    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedJobs = filteredJobs.slice(startIndex, endIndex);

    return NextResponse.json({
      jobs: paginatedJobs,
      pagination: {
        total: filteredJobs.length,
        page,
        limit,
        pages: Math.ceil(filteredJobs.length / limit),
      },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch jobs' },
      { status: 500 }
    );
  }
}
