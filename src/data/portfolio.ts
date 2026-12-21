/**
 * Personal & Asset Configuration
 * Update these fields with your real URLs, contact details, photo path, and CV PDF path.
 * Leave empty ('') for fields not yet configured — never fabricate URLs or personal details.
 */
export const PROFILE_CONFIG = {
  profileImagePath: 'images/imran-uddin.jpg',
  aboutImagePath: 'images/server-room-ops.jpg',
  cvFilePath: 'Imran_Uddin_CV.pdf',
  email: 'Imranuddin226@gmail.com',
  phone: '01321137113',
  linkedinUrl: 'https://www.linkedin.com/in/imran-uddin-99845613a/',
  githubUrl: 'https://github.com/Imran9226',
} as const;

export interface SocialLinkItem {
  id: 'linkedin' | 'github';
  label: string;
  href: string;
  configKey: 'linkedinUrl' | 'githubUrl';
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location?: string;
  current?: boolean;
  responsibilities: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName:
    | 'MonitorCheck'
    | 'Network'
    | 'Server'
    | 'Cctv'
    | 'Database'
    | 'Cpu';
  skills: string[];
  note?: string;
}

export type ProjectCategory =
  | 'All'
  | 'Surveillance'
  | 'Infrastructure'
  | 'Database'
  | 'Biometrics';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  summaryType: string;
  description: string;
  technologies: string[];
  activities: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  result: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  category: string;
}

export const SITE_META = {
  name: 'Imran Uddin',
  title: 'IT Support Engineer | IT Infrastructure & Network Support',
  shortRole: 'IT Support Engineer',
  location: 'Dhaka, Bangladesh',
  profileImagePath: PROFILE_CONFIG.profileImagePath,
  aboutImagePath: PROFILE_CONFIG.aboutImagePath,
  cvPath: PROFILE_CONFIG.cvFilePath,
  availabilityText: 'Availability: Confirm via direct inquiry',
  heroHeading: 'Keeping IT Infrastructure Reliable, Secure & Connected.',
  heroSubheading:
    "I'm Imran Uddin, an IT Support Engineer with hands-on experience in IT infrastructure, network support, CCTV surveillance systems, hardware troubleshooting, and database operations.",
} as const;

export const CONTACT_DETAILS = {
  name: 'Imran Uddin',
  location: 'Dhaka, Bangladesh',
  email: PROFILE_CONFIG.email.trim(),
  phone: PROFILE_CONFIG.phone.trim(),
  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: PROFILE_CONFIG.linkedinUrl.trim(),
      configKey: 'linkedinUrl',
    },
    {
      id: 'github',
      label: 'GitHub',
      href: PROFILE_CONFIG.githubUrl.trim(),
      configKey: 'githubUrl',
    },
  ] satisfies SocialLinkItem[],
};

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ABOUT_PARAGRAPHS = [
  'I am an IT Support Engineer with practical experience supporting enterprise IT operations, branch infrastructure, networking, surveillance systems, and end-user computing environments.',
  'My professional experience includes troubleshooting hardware and software issues, maintaining network connectivity, supporting POS systems, configuring CCTV surveillance infrastructure, and assisting with database operations.',
  'I enjoy solving technical problems, improving IT service reliability, and continuously developing my technical knowledge.',
] as const;

export const FOCUS_PILLARS = [
  {
    title: 'Branch & Retail IT Operations',
    description:
      'Desktop, laptop, printer, POS system, and user software support across distributed office and retail locations.',
  },
  {
    title: 'Network & Connectivity Support',
    description:
      'LAN/WAN troubleshooting, IP addressing, MikroTik router configuration, PoE switches, and wireless access points.',
  },
  {
    title: 'Surveillance & Access Systems',
    description:
      'Hikvision NVR monitoring, IP camera troubleshooting, Hik-Connect remote access, and ZKTeco biometric attendance devices.',
  },
  {
    title: 'Systems & SQL Server Operations',
    description:
      'Windows environment administration fundamentals and practical SQL Server Management Studio (SSMS) operations.',
  },
] as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'gentle-park',
    company: 'Gentle Park',
    role: 'Executive – IT',
    duration: 'December 2024 – Present',
    location: 'Dhaka, Bangladesh',
    current: true,
    responsibilities: [
      'Provide IT support across multiple retail branches.',
      'Troubleshoot desktop, laptop, printer, and software issues.',
      'Support branch LAN and network connectivity.',
      'Monitor and troubleshoot Hikvision CCTV surveillance systems.',
      'Assist with NVR configuration and recording-related issues.',
      'Provide POS system and online server support.',
      'Support ZKTeco biometric attendance devices.',
      'Install and configure software at office and factory locations.',
      'Perform basic SQL Server database operations using SSMS.',
      'Coordinate IT maintenance and technical support activities.',
    ],
  },
  {
    id: 'infinia-group',
    company: 'Infinia Group',
    role: 'Officer – IT',
    duration: 'August 2021 – December 2024',
    responsibilities: [
      'Provided technical support to users.',
      'Maintained computers, printers, and IT equipment.',
      'Troubleshot network and software issues.',
      'Supported Windows operating systems and IT infrastructure.',
      'Assisted with hardware maintenance and troubleshooting.',
    ],
  },
  {
    id: 'mux-technologies',
    company: 'MUX Technologies',
    role: 'Senior Support Engineer',
    duration: 'February 2019 – August 2021',
    responsibilities: [
      'Provided technical support and troubleshooting.',
      'Assisted with computer hardware and software maintenance.',
      'Supported network connectivity and IT operations.',
      'Resolved user technical issues.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'it-support',
    title: 'IT Support & Troubleshooting',
    subtitle: 'End-user hardware, OS deployment & peripheral support',
    iconName: 'MonitorCheck',
    skills: [
      'Desktop & Laptop Support',
      'Hardware Troubleshooting',
      'Windows Installation & Configuration',
      'Software Installation',
      'Printer Configuration',
      'Remote Support',
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    subtitle: 'Routing, switching, IP planning & connectivity diagnostics',
    iconName: 'Network',
    skills: [
      'LAN / WAN',
      'TCP/IP',
      'DNS / DHCP',
      'IP Addressing',
      'Subnetting & VLSM',
      'MikroTik Router Configuration',
      'Port Forwarding',
      'VPN Fundamentals',
      'PoE Switches',
      'Wireless Access Points',
    ],
  },
  {
    id: 'windows-server',
    title: 'Windows Server & System Administration',
    subtitle: 'Directory services, policies & server fundamentals',
    iconName: 'Server',
    note: 'Includes practical training and hands-on experience as applicable.',
    skills: [
      'Windows Server 2003–2022',
      'Active Directory Fundamentals',
      'Group Policy',
      'DNS & DHCP',
      'Hyper-V Fundamentals',
      'User & Access Management',
    ],
  },
  {
    id: 'cctv',
    title: 'CCTV & Surveillance',
    subtitle: 'Video security hardware, storage & remote monitoring',
    iconName: 'Cctv',
    skills: [
      'Hikvision NVR',
      'IP Camera Configuration',
      'CCTV Monitoring',
      'Remote Surveillance',
      'NVR Troubleshooting',
      'Recording Management',
      'Hik-Connect',
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Relational queries & SSMS operational tasks',
    iconName: 'Database',
    skills: [
      'Microsoft SQL Server',
      'SQL Server Management Studio (SSMS)',
      'Basic SQL Queries',
      'INSERT, UPDATE, SELECT, DELETE',
      'Database Fundamentals',
    ],
  },
  {
    id: 'other-tech',
    title: 'Other Technologies',
    subtitle: 'Retail peripherals, attendance hardware & enterprise tools',
    iconName: 'Cpu',
    skills: [
      'ZKTeco Biometric Attendance Systems',
      'POS Systems',
      'Epson & HP Printers',
      'Microsoft Office',
      'ERP Software Fundamentals',
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Surveillance',
  'Infrastructure',
  'Database',
  'Biometrics',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cctv-surveillance',
    title: 'Enterprise CCTV Surveillance Monitoring',
    category: 'Surveillance',
    summaryType: 'Operational Work Summary',
    description:
      'Supporting centralized surveillance operations across a multi-branch retail environment using Hikvision NVRs and IP cameras.',
    technologies: ['Hikvision', 'NVR', 'IP Cameras', 'Hik-Connect', 'Networking'],
    activities: [
      'CCTV monitoring and troubleshooting.',
      'NVR recording issue investigation.',
      'Network connectivity support.',
      'Camera and storage maintenance coordination.',
    ],
  },
  {
    id: 'multi-branch-it',
    title: 'Multi-Branch IT Infrastructure Support',
    category: 'Infrastructure',
    summaryType: 'Operational Work Summary',
    description:
      'Providing IT infrastructure and technical support across distributed retail branches.',
    technologies: ['LAN', 'TCP/IP', 'Windows', 'Printers', 'POS', 'Networking'],
    activities: [
      'Branch IT troubleshooting.',
      'LAN connectivity support.',
      'Printer and POS maintenance.',
      'User technical support.',
    ],
  },
  {
    id: 'sql-server-ops',
    title: 'SQL Server Database Operations',
    category: 'Database',
    summaryType: 'Hands-On Practical Operations',
    description:
      'Learning and performing practical SQL Server database operations using SQL Server Management Studio.',
    technologies: ['Microsoft SQL Server', 'SSMS', 'SQL'],
    activities: [
      'Writing SQL queries.',
      'Updating database records.',
      'Practicing database management.',
      'Understanding relational database fundamentals.',
    ],
  },
  {
    id: 'biometric-attendance',
    title: 'Biometric Attendance System Support',
    category: 'Biometrics',
    summaryType: 'Operational Work Summary',
    description:
      'Supporting biometric attendance devices and attendance-related IT operations.',
    technologies: ['ZKTeco', 'Biometric Devices', 'Networking'],
    activities: [
      'Biometric terminal support and device checks.',
      'Network connectivity verification for attendance sync.',
      'Operational support for attendance data workflows.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'bsc-cse',
    degree: 'Bachelor of Science in Computer Science & Engineering (BSc in CSE)',
    institution: 'University of Creative Technology Chittagong',
    period: '2020–2023',
    result: 'CGPA: 3.17 / 4.00',
  },
  {
    id: 'diploma-ct',
    degree: 'Diploma in Computer Technology',
    institution: 'Bangladesh Sweden Government Polytechnic Institute',
    period: '2014–2018',
    result: 'CGPA: 3.18 / 4.00',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Union Krishi High School',
    period: '2014',
    result: 'GPA: 4.56 / 5.00',
  },
];

export const TRAININGS: TrainingItem[] = [
  {
    id: 'mcsa-training',
    title: 'MCSA Training',
    category: 'Systems & Server Administration',
  },
  {
    id: 'ccna-training',
    title: 'CCNA Training',
    category: 'Routing & Switching',
  },
  {
    id: 'comptia-a-plus',
    title: 'CompTIA A+ Topics',
    category: 'Hardware & End-User Support',
  },
  {
    id: 'windows-server-admin',
    title: 'Windows Server Administration',
    category: 'Enterprise Infrastructure',
  },
  {
    id: 'networking-fundamentals',
    title: 'Networking Fundamentals',
    category: 'TCP/IP & Connectivity',
  },
  {
    id: 'sql-server-fundamentals',
    title: 'SQL Server Fundamentals',
    category: 'Database Management',
  },
];
