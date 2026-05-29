/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Program, Mentor, ImpactStory, SponsorshipTier } from '../types';

export const PROGRAMS: Program[] = [
  {
    id: 'prog_menstrual',
    title: 'Menstrual Hygiene & Dignity Support',
    category: 'Our Period, Our Education',
    description: 'Providing sanitary pad kits, dignity packs, and breaking period taboos across villages.',
    longDescription: 'Menstrual hygiene is fundamental to educational equality. In India, 1 in 5 girls drops out due to period shame. We run workshops, talk freely about health, distribute sanitary pad kits, and build a world of healthy self-respect.',
    impactMetric: 'Over 120,000+ girls supported with free sanitary pad kits.',
    iconName: 'Heart'
  },
  {
    id: 'prog_advocacy',
    title: 'Advocacy & Social Voice',
    category: 'Transforming Communities',
    description: 'Mobilizing local campaigns, policies, and awareness to dismantle systemic barriers.',
    longDescription: 'We believe that by working together, we can revolutionize society and create a better world for all. Through advocacy campaigns, field rallies, and partnerships with local governments and schools, we raise awareness of women\'s rights and issues.',
    impactMetric: 'Reaching hundreds of communities and school administrations with policy guidelines.',
    iconName: 'Award'
  },
  {
    id: 'prog_workshops',
    title: 'Resources & Skill Workshops',
    category: 'Economic Independence',
    description: 'Providing young women with training, toolkits, development opportunities, and career prep.',
    longDescription: 'To foster economic resilience and future safety, we train women in actionable professional skills and confidence building. Whether it is foundational digital literacy or vocational crafts, we prepare women to stand tall.',
    impactMetric: 'Empowering first-generation learners to access university and career streams.',
    iconName: 'BookOpen'
  },
  {
    id: 'prog_volunteers',
    title: 'Youth & Volunteer Action',
    category: 'Global Vision, Local Action',
    description: 'Uniting passionate volunteers, mentors, and partners to scale grassroot changes.',
    longDescription: 'Our story started with a shared vision to make a real difference. At She Can Foundation, we are committed to creating positive change and empowering women. We rely on the support of individuals, corporations, and organizations to expand our team.',
    impactMetric: 'Thousands of volunteers and supporters active in rural and semi-urban learning hubs.',
    iconName: 'TrendingUp'
  }
];

export const MENTORS: Mentor[] = [
  {
    id: 'ment_reeta',
    name: 'Reeta Mishra',
    role: 'Founder & President',
    company: 'She Can Foundation',
    expertise: ['Menstrual Hygiene', 'Advocacy', 'Community Leadership', 'Women Empowerment'],
    bio: 'Founder and President of She Can Foundation. Dedicates her life and work to breaking down barriers, empowering rural schoolgirls, and securing menstrual-hygiene dignity.',
    country: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'ment_ananya',
    name: 'Ananya Sharma',
    role: 'Lead Field Coordinator',
    company: 'She Can Foundation',
    expertise: ['Menstrual Health', 'Educational Outreach', 'Workshops'],
    bio: 'Organizes school health summits and distributes dignity kits across community schools. Expert in running active hygiene workshops for adolescent girls.',
    country: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'ment_priya',
    name: 'Priya Verma',
    role: 'Development Director',
    company: 'She Can Foundation',
    expertise: ['Social Responsibility', 'Corporate Partnerships', 'Micro-grants'],
    bio: 'Bridges corporate partners with underprivileged student cohorts to sponsor sanitary pad hubs and high-school completion scholarships.',
    country: 'India',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
  }
];

export const SUCCESS_STORIES: ImpactStory[] = [
  {
    id: 'story_1',
    name: 'Kajal Kumari',
    age: 14,
    country: 'Rajasthan, India',
    story: 'Kajal was missing 5 days of school every month due to period shame and lack of sanitary pads, falling behind in her studies. After She Can Foundation provided her with free sanitary pads and menstrual awareness, Kajal hasn\'t missed a single day. She scored 91% in her middle school exams!',
    program: 'Menstrual Hygiene & Dignity Support',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    currentStatus: 'High School Aspirant & Scholar'
  },
  {
    id: 'story_2',
    name: 'Mehak Preet',
    age: 17,
    country: 'Punjab, India',
    story: 'Lacking resources for higher studies, Mehak was struggling with menstrual roadblocks. She connected with our network, received health counseling, and direct support. Next semester, she is entering a local nursing degree on a special scholarship!',
    program: 'Resources & Skill Workshops',
    imageUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=400',
    currentStatus: 'Nursing School Student & Advocate'
  },
  {
    id: 'story_3',
    name: 'Ritu Devi',
    age: 24,
    country: 'Uttar Pradesh, India',
    story: 'Ritu attended our advocacy workshops and learned how to break period taboos. Inspired, she started local self-help groups in her village. Today, she educates over 150 adolescent girls on sanitary habits every single month!',
    program: 'Advocacy & Social Voice',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    currentStatus: 'Community Hygiene Ambassador'
  }
];

export const SPONSORSHIP_TIERS: SponsorshipTier[] = [
  {
    id: 'tier_1',
    amount: 500,
    title: 'Sponsor 5 Girls (1 Month)',
    impactText: 'Provides 5 adolescent schoolgirls with safe sanitary pads and health awareness for a full month.',
    breakdown: ['5 Menstrual Dignity Kits', '1 classroom safety handbook', 'Attendance at standard health camp']
  },
  {
    id: 'tier_2',
    amount: 1500,
    title: 'Sponsor 15 Girls (3 Months)',
    impactText: 'Keeps 15 girls secure and inside high school classrooms with proper menstrual resources for a full quarter.',
    breakdown: ['15 complete pad-dignity bundles', 'Menstrual hygiene expert counselling', '3 months of direct school advisory sessions']
  },
  {
    id: 'tier_3',
    amount: 5000,
    title: 'Classroom Dignity Shield',
    impactText: 'Provides 25 schoolgirls with complete yearly hygiene kits, allowing them to study with pride and dreams.',
    breakdown: ['25 annual school hygienic kits', 'Year-round rural school health support', 'Interactive hygiene kits container installation']
  },
  {
    id: 'tier_4',
    amount: 10000,
    title: 'Entire School Campus Campaign',
    impactText: 'Transforms an entire village classroom cohort, making it completely free of menstrual dropout risk and period shame.',
    breakdown: ['Menstrual pad dispensing units', 'Complete school awareness seminars', 'Direct village-wide sanitation tracking metrics']
  }
];
