// ─── Job Profile Skill Database ───────────────────────────────────────────────
// Each profile has: required (must-have), preferred (good-to-have), and soft skills

export const JOB_PROFILES = {
  frontend: {
    id: 'frontend',
    title: 'Frontend Developer',
    icon: '🖥️',
    color: '#6366f1',
    required: ['html', 'css', 'javascript', 'react', 'git'],
    preferred: ['typescript', 'vue', 'angular', 'figma', 'rest', 'graphql', 'webpack', 'sass'],
    soft: ['communication', 'creativity', 'teamwork', 'problem-solving'],
    certifications: ['aws', 'google'],
  },
  backend: {
    id: 'backend',
    title: 'Backend Developer',
    icon: '⚙️',
    color: '#8b5cf6',
    required: ['python', 'node', 'sql', 'git', 'rest', 'api'],
    preferred: ['java', 'docker', 'mongodb', 'postgresql', 'redis', 'aws', 'linux', 'django', 'flask', 'spring'],
    soft: ['analytical', 'problem-solving', 'communication'],
    certifications: ['aws', 'azure', 'gcp'],
  },
  fullstack: {
    id: 'fullstack',
    title: 'Full Stack Developer',
    icon: '🔗',
    color: '#22d3ee',
    required: ['javascript', 'react', 'node', 'sql', 'git', 'rest'],
    preferred: ['typescript', 'python', 'docker', 'mongodb', 'postgresql', 'aws', 'graphql'],
    soft: ['teamwork', 'problem-solving', 'communication', 'adaptability'],
    certifications: ['aws', 'azure'],
  },
  datascience: {
    id: 'datascience',
    title: 'Data Scientist',
    icon: '📊',
    color: '#10b981',
    required: ['python', 'sql', 'machine learning', 'numpy', 'pandas'],
    preferred: ['tensorflow', 'pytorch', 'tableau', 'power bi', 'r', 'spark', 'aws', 'docker', 'data science'],
    soft: ['analytical', 'critical thinking', 'communication', 'problem-solving'],
    certifications: ['aws', 'google', 'azure'],
  },
  ml: {
    id: 'ml',
    title: 'ML Engineer',
    icon: '🤖',
    color: '#f59e0b',
    required: ['python', 'machine learning', 'tensorflow', 'pytorch', 'numpy', 'pandas'],
    preferred: ['data science', 'sql', 'docker', 'kubernetes', 'aws', 'spark', 'mlflow'],
    soft: ['analytical', 'problem-solving', 'innovation', 'critical thinking'],
    certifications: ['aws', 'google', 'azure'],
  },
  devops: {
    id: 'devops',
    title: 'DevOps Engineer',
    icon: '🛠️',
    color: '#f43f5e',
    required: ['linux', 'docker', 'kubernetes', 'ci/cd', 'git', 'aws'],
    preferred: ['python', 'bash', 'terraform', 'ansible', 'jenkins', 'monitoring', 'redis'],
    soft: ['problem-solving', 'teamwork', 'communication', 'adaptability'],
    certifications: ['aws', 'azure', 'kubernetes'],
  },
  uiux: {
    id: 'uiux',
    title: 'UI/UX Designer',
    icon: '🎨',
    color: '#ec4899',
    required: ['figma', 'css', 'html'],
    preferred: ['photoshop', 'illustrator', 'javascript', 'react', 'animation'],
    soft: ['creativity', 'communication', 'collaboration', 'adaptability', 'presentation'],
    certifications: ['google'],
  },
  marketing: {
    id: 'marketing',
    title: 'Digital Marketer',
    icon: '📣',
    color: '#f97316',
    required: ['excel', 'communication', 'presentation', 'analytical'],
    preferred: ['sql', 'tableau', 'power bi', 'python', 'google analytics', 'seo'],
    soft: ['creativity', 'negotiation', 'leadership', 'teamwork', 'time management'],
    certifications: ['google'],
  },
  product: {
    id: 'product',
    title: 'Product Manager',
    icon: '📋',
    color: '#0ea5e9',
    required: ['communication', 'analytical', 'leadership', 'presentation'],
    preferred: ['sql', 'tableau', 'excel', 'agile', 'scrum', 'figma'],
    soft: ['leadership', 'negotiation', 'management', 'critical thinking', 'collaboration', 'innovation'],
    certifications: ['aws', 'google'],
  },
  android: {
    id: 'android',
    title: 'Android Developer',
    icon: '📱',
    color: '#84cc16',
    required: ['kotlin', 'java', 'android', 'git', 'sql'],
    preferred: ['react', 'flutter', 'firebase', 'rest', 'api'],
    soft: ['problem-solving', 'teamwork', 'analytical'],
    certifications: ['google'],
  },
  ios: {
    id: 'ios',
    title: 'iOS Developer',
    icon: '🍎',
    color: '#a78bfa',
    required: ['swift', 'git', 'api', 'rest'],
    preferred: ['objective-c', 'react', 'flutter', 'firebase', 'sql'],
    soft: ['problem-solving', 'teamwork', 'attention to detail'],
    certifications: ['apple'],
  },
  cloud: {
    id: 'cloud',
    title: 'Cloud Engineer',
    icon: '☁️',
    color: '#38bdf8',
    required: ['aws', 'linux', 'docker', 'python', 'git'],
    preferred: ['kubernetes', 'terraform', 'ci/cd', 'devops', 'azure', 'gcp'],
    soft: ['analytical', 'problem-solving', 'collaboration'],
    certifications: ['aws', 'azure', 'gcp'],
  },
};

// ─── Analyse resume against a job profile ────────────────────────────────────
export function analyseProfileSkills(resumeText, profileId) {
  if (!profileId || !JOB_PROFILES[profileId]) return null;

  const profile = JOB_PROFILES[profileId];
  const lower   = resumeText.toLowerCase();

  const requiredMatched  = profile.required.filter(s => lower.includes(s));
  const requiredMissing  = profile.required.filter(s => !lower.includes(s));
  const preferredMatched = profile.preferred.filter(s => lower.includes(s));
  const preferredMissing = profile.preferred.filter(s => !lower.includes(s));
  const softMatched      = profile.soft.filter(s => lower.includes(s));
  const softMissing      = profile.soft.filter(s => !lower.includes(s));

  // Weighted score: required = 60%, preferred = 30%, soft = 10%
  const reqScore  = profile.required.length  ? (requiredMatched.length  / profile.required.length)  * 60 : 0;
  const prefScore = profile.preferred.length ? (preferredMatched.length / profile.preferred.length) * 30 : 0;
  const softScore = profile.soft.length      ? (softMatched.length      / profile.soft.length)      * 10 : 0;
  const matchScore = Math.round(reqScore + prefScore + softScore);

  return {
    profile,
    matchScore,
    required:  { matched: requiredMatched,  missing: requiredMissing },
    preferred: { matched: preferredMatched, missing: preferredMissing },
    soft:      { matched: softMatched,      missing: softMissing },
  };
}
