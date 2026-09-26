export interface Student {
  id: string;
  name: string;
  studentId: string;
  class: string;
  email: string;
  status: 'Active' | 'Suspended' | 'Alumni';
  lastActive: string;
  avatar: string;
  attendanceRate: number;
  avgScore: number;
  enrolledCourses: string[];
  recentScores: { subject: string; score: number; date: string }[];
  guardianName: string;
  guardianPhone: string;
}

export interface Teacher {
  id: string;
  name: string;
  teacherId: string;
  email: string;
  subjects: string[];
  assignedClasses: string[];
  coursesCount: number;
  status: 'Active' | 'On Leave';
  avatar: string;
  qualification: string;
  lastActive: string;
}

export interface Course {
  id: string;
  title: string;
  code: string;
  instructor: string;
  studentsCount: number;
  progress: number;
  lessonsCount: number;
  status: 'Active' | 'Draft' | 'Archived';
  category: string;
  class: string;
  description: string;
  syllabus: { id: string; title: string; duration: string; completed: boolean }[];
}

export interface Resource {
  id: string;
  title: string;
  category: 'PDF' | 'Video' | 'Audio' | 'Documents' | 'Presentations' | 'Past Questions';
  subject: string;
  class: string;
  size: string;
  uploadDate: string;
  downloads: number;
  fileName: string;
  description: string;
}

export interface CBTQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Exam {
  id: string;
  title: string;
  subject: string;
  class: string;
  durationMinutes: number;
  totalQuestions: number;
  published: boolean;
  attemptsCount: number;
  avgScore: number;
  questions: CBTQuestion[];
}

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-1',
    name: 'Chinedu Okafor',
    studentId: 'EDC/2026/041',
    class: 'SS2 Gold',
    email: 'chinedu.okafor@student.local',
    status: 'Active',
    lastActive: '10 mins ago',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    attendanceRate: 96,
    avgScore: 84,
    enrolledCourses: ['Computer Science', 'Mathematics', 'English Language', 'Data Processing'],
    recentScores: [
      { subject: 'Computer Studies', score: 92, date: '2026-09-22' },
      { subject: 'Mathematics', score: 78, date: '2026-09-18' },
      { subject: 'English Language', score: 85, date: '2026-09-15' }
    ],
    guardianName: 'Barr. Emmanuel Okafor',
    guardianPhone: '+234 803 234 5678'
  },
  {
    id: 'std-2',
    name: 'Amaka Eze',
    studentId: 'EDC/2026/042',
    class: 'SS2 Gold',
    email: 'amaka.eze@student.local',
    status: 'Active',
    lastActive: '2 hours ago',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    attendanceRate: 98,
    avgScore: 91,
    enrolledCourses: ['Basic Science', 'Mathematics', 'English Language', 'Web Development'],
    recentScores: [
      { subject: 'Basic Science', score: 95, date: '2026-09-24' },
      { subject: 'Mathematics', score: 92, date: '2026-09-18' },
      { subject: 'Web Development', score: 88, date: '2026-09-14' }
    ],
    guardianName: 'Dr. (Mrs) Ngozi Eze',
    guardianPhone: '+234 802 987 6543'
  },
  {
    id: 'std-3',
    name: 'David Ibrahim',
    studentId: 'EDC/2026/043',
    class: 'SS3 Science',
    email: 'david.ibrahim@student.local',
    status: 'Active',
    lastActive: 'Yesterday',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    attendanceRate: 92,
    avgScore: 79,
    enrolledCourses: ['Computer Science', 'Mathematics', 'Artificial Intelligence', 'Data Processing'],
    recentScores: [
      { subject: 'Computer Science', score: 82, date: '2026-09-20' },
      { subject: 'Artificial Intelligence', score: 85, date: '2026-09-16' },
      { subject: 'Mathematics', score: 71, date: '2026-09-12' }
    ],
    guardianName: 'Alhaji Musa Ibrahim',
    guardianPhone: '+234 814 555 1234'
  },
  {
    id: 'std-4',
    name: 'Blessing John',
    studentId: 'EDC/2026/044',
    class: 'SS1 Diamond',
    email: 'blessing.john@student.local',
    status: 'Active',
    lastActive: '5 hours ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    attendanceRate: 95,
    avgScore: 82,
    enrolledCourses: ['English Language', 'Basic Science', 'Mathematics', 'Computer Science'],
    recentScores: [
      { subject: 'English Language', score: 89, date: '2026-09-21' },
      { subject: 'Basic Science', score: 80, date: '2026-09-17' }
    ],
    guardianName: 'Mr. Kenneth John',
    guardianPhone: '+234 805 777 9900'
  },
  {
    id: 'std-5',
    name: 'Daniel Uche',
    studentId: 'EDC/2026/045',
    class: 'SS2 Gold',
    email: 'daniel.uche@student.local',
    status: 'Active',
    lastActive: 'Just now',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    attendanceRate: 99,
    avgScore: 94,
    enrolledCourses: ['Computer Science', 'Web Development', 'Artificial Intelligence', 'Mathematics'],
    recentScores: [
      { subject: 'Web Development', score: 96, date: '2026-09-23' },
      { subject: 'Computer Science', score: 94, date: '2026-09-19' }
    ],
    guardianName: 'Engr. Christopher Uche',
    guardianPhone: '+234 810 594 4894'
  },
  {
    id: 'std-6',
    name: 'Maryam Bello',
    studentId: 'EDC/2026/046',
    class: 'SS3 Science',
    email: 'maryam.bello@student.local',
    status: 'Active',
    lastActive: '3 days ago',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    attendanceRate: 88,
    avgScore: 76,
    enrolledCourses: ['Basic Science', 'Mathematics', 'English Language'],
    recentScores: [
      { subject: 'Mathematics', score: 74, date: '2026-09-19' },
      { subject: 'Basic Science', score: 78, date: '2026-09-15' }
    ],
    guardianName: 'Hajiya Amina Bello',
    guardianPhone: '+234 809 333 4411'
  }
];

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: 'tch-1',
    name: 'Engr. Fatima Usman',
    teacherId: 'TCH-2024-009',
    email: 'fatima.usman@educore.local',
    subjects: ['Computer Science', 'Data Processing', 'Web Development'],
    assignedClasses: ['SS1 Diamond', 'SS2 Gold', 'SS3 Science'],
    coursesCount: 3,
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    qualification: 'B.Eng Computer Engineering (ABU Zaria)',
    lastActive: 'Online now'
  },
  {
    id: 'tch-2',
    name: 'Mr. Babatunde Alabi',
    teacherId: 'TCH-2023-014',
    email: 'babatunde.alabi@educore.local',
    subjects: ['Mathematics', 'Further Mathematics'],
    assignedClasses: ['SS2 Gold', 'SS3 Science'],
    coursesCount: 2,
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200',
    qualification: 'B.Sc Mathematics (Unilag), PGDE',
    lastActive: '45 mins ago'
  },
  {
    id: 'tch-3',
    name: 'Mrs. Grace Okon',
    teacherId: 'TCH-2024-022',
    email: 'grace.okon@educore.local',
    subjects: ['English Language', 'Literature in English'],
    assignedClasses: ['SS1 Diamond', 'SS2 Gold'],
    coursesCount: 2,
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&q=80&w=200',
    qualification: 'B.A English (UniJos)',
    lastActive: '2 hours ago'
  },
  {
    id: 'tch-4',
    name: 'Dr. Samuel Adeyemi',
    teacherId: 'TCH-2022-003',
    email: 'samuel.adeyemi@educore.local',
    subjects: ['Basic Science', 'Physics'],
    assignedClasses: ['SS1 Diamond', 'SS3 Science'],
    coursesCount: 2,
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    qualification: 'Ph.D Physics Education (UniAbuja)',
    lastActive: 'Yesterday'
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'crs-1',
    title: 'Computer Science',
    code: 'CSC 201',
    instructor: 'Engr. Fatima Usman',
    studentsCount: 142,
    progress: 68,
    lessonsCount: 18,
    status: 'Active',
    category: 'Technology',
    class: 'SS2 Gold',
    description: 'Fundamentals of computer hardware, software architectures, local area networks, and digital data storage.',
    syllabus: [
      { id: 'l1', title: 'Unit 1: Computer System Architecture & Buses', duration: '45 mins', completed: true },
      { id: 'l2', title: 'Unit 2: Operating Systems & Memory Management', duration: '50 mins', completed: true },
      { id: 'l3', title: 'Unit 3: Computer Networking & LAN Topologies', duration: '60 mins', completed: true },
      { id: 'l4', title: 'Unit 4: Data Security and Local Encryption', duration: '40 mins', completed: false },
      { id: 'l5', title: 'Unit 5: Introduction to Python Programming', duration: '90 mins', completed: false }
    ]
  },
  {
    id: 'crs-2',
    title: 'Mathematics',
    code: 'MTH 201',
    instructor: 'Mr. Babatunde Alabi',
    studentsCount: 210,
    progress: 74,
    lessonsCount: 24,
    status: 'Active',
    category: 'STEM',
    class: 'SS2 Gold',
    description: 'Quadratic equations, circle theorems, logarithms, trigonometry, and statistics with WAEC/NECO standard exercises.',
    syllabus: [
      { id: 'l1', title: 'Unit 1: Indices and Logarithms Revisited', duration: '45 mins', completed: true },
      { id: 'l2', title: 'Unit 2: Quadratic Equation Solutions', duration: '60 mins', completed: true },
      { id: 'l3', title: 'Unit 3: Circle Theorems and Proofs', duration: '75 mins', completed: false }
    ]
  },
  {
    id: 'crs-3',
    title: 'English Language',
    code: 'ENG 201',
    instructor: 'Mrs. Grace Okon',
    studentsCount: 230,
    progress: 82,
    lessonsCount: 20,
    status: 'Active',
    category: 'Humanities',
    class: 'SS2 Gold',
    description: 'Formal essay writing, reading comprehension strategies, oral English phonetics, and grammatical structures.',
    syllabus: [
      { id: 'l1', title: 'Unit 1: Expository & Argumentative Essays', duration: '50 mins', completed: true },
      { id: 'l2', title: 'Unit 2: Vowel and Consonant Sounds Drill', duration: '40 mins', completed: true }
    ]
  },
  {
    id: 'crs-4',
    title: 'Basic Science',
    code: 'BSC 101',
    instructor: 'Dr. Samuel Adeyemi',
    studentsCount: 98,
    progress: 55,
    lessonsCount: 16,
    status: 'Active',
    category: 'Science',
    class: 'SS1 Diamond',
    description: 'Living things, energy transformation, atomic structure, and environmental science principles.',
    syllabus: [
      { id: 'l1', title: 'Unit 1: Energy Systems & Work', duration: '45 mins', completed: true },
      { id: 'l2', title: 'Unit 2: Ecology & Biodiversity', duration: '55 mins', completed: false }
    ]
  },
  {
    id: 'crs-5',
    title: 'Data Processing',
    code: 'DTP 201',
    instructor: 'Engr. Fatima Usman',
    studentsCount: 165,
    progress: 60,
    lessonsCount: 15,
    status: 'Active',
    category: 'Technology',
    class: 'SS2 Gold',
    description: 'Relational database concepts, spreadsheet formula modeling, and electronic document interchange.',
    syllabus: [
      { id: 'l1', title: 'Unit 1: Relational Database Models', duration: '50 mins', completed: true },
      { id: 'l2', title: 'Unit 2: Advanced Excel / Calc Functions', duration: '65 mins', completed: false }
    ]
  },
  {
    id: 'crs-6',
    title: 'Web Development',
    code: 'WBD 301',
    instructor: 'Uchechukwu O. (Guest Mentor)',
    studentsCount: 88,
    progress: 45,
    lessonsCount: 22,
    status: 'Active',
    category: 'Technology',
    class: 'SS2 Gold',
    description: 'Semantic HTML5, CSS3, modern responsive layouts, and interactive client-side JavaScript applications.',
    syllabus: [
      { id: 'l1', title: 'Unit 1: HTML Semantic Tags & Layout Tree', duration: '60 mins', completed: true },
      { id: 'l2', title: 'Unit 2: CSS Flexbox and Grid Mastery', duration: '75 mins', completed: true },
      { id: 'l3', title: 'Unit 3: JavaScript DOM Manipulation', duration: '90 mins', completed: false }
    ]
  },
  {
    id: 'crs-7',
    title: 'Artificial Intelligence',
    code: 'AI 301',
    instructor: 'Engr. Fatima Usman',
    studentsCount: 72,
    progress: 38,
    lessonsCount: 14,
    status: 'Active',
    category: 'Technology',
    class: 'SS3 Science',
    description: 'History of AI, machine learning fundamentals, prompt engineering, and ethical deployment of intelligent agents.',
    syllabus: [
      { id: 'l1', title: 'Unit 1: What is Intelligence? Foundations', duration: '45 mins', completed: true },
      { id: 'l2', title: 'Unit 2: Neural Networks in Plain English', duration: '60 mins', completed: false }
    ]
  }
];

export const INITIAL_RESOURCES: Resource[] = [
  {
    id: 'res-1',
    title: 'Computer Networking & Local LAN Handbook',
    category: 'PDF',
    subject: 'Computer Science',
    class: 'SS2 Gold',
    size: '14.2 MB',
    uploadDate: '2026-09-18',
    downloads: 312,
    fileName: 'CSC201_Networking_Handbook_v2.pdf',
    description: 'Complete breakdown of IP addressing, OSI layers, Ethernet switches, and local intranet architecture.'
  },
  {
    id: 'res-2',
    title: 'WAEC Past Questions & Solutions (2018 - 2025)',
    category: 'Past Questions',
    subject: 'Mathematics',
    class: 'SS3 Science',
    size: '32.6 MB',
    uploadDate: '2026-09-10',
    downloads: 840,
    fileName: 'WAEC_Maths_2018_2025_Compiled.pdf',
    description: 'Complete verified past questions with step-by-step marking schemes and examiner notes.'
  },
  {
    id: 'res-3',
    title: 'Video Lecture: Circle Theorems Visual Proofs',
    category: 'Video',
    subject: 'Mathematics',
    class: 'SS2 Gold',
    size: '185.0 MB',
    uploadDate: '2026-09-14',
    downloads: 245,
    fileName: 'Circle_Theorems_Interactive_Proof.mp4',
    description: 'High-definition 1080p offline video illustrating 8 core theorems using dynamic geometric animations.'
  },
  {
    id: 'res-4',
    title: 'Spoken English Phonetics Audio Drills',
    category: 'Audio',
    subject: 'English Language',
    class: 'SS1 Diamond',
    size: '42.1 MB',
    uploadDate: '2026-09-08',
    downloads: 198,
    fileName: 'Phonetics_Vowels_Diphthongs_Drill.mp3',
    description: 'Audio recordings of standard English vowel sounds, stress timing, and intonation patterns.'
  },
  {
    id: 'res-5',
    title: 'Slide Deck: Introduction to Machine Learning',
    category: 'Presentations',
    subject: 'Artificial Intelligence',
    class: 'SS3 Science',
    size: '18.4 MB',
    uploadDate: '2026-09-21',
    downloads: 160,
    fileName: 'AI_301_Module1_Slides.pptx',
    description: 'Instructor visual deck with interactive diagrams illustrating supervised vs unsupervised learning.'
  },
  {
    id: 'res-6',
    title: 'Basic Science Laboratory Experiments Guide',
    category: 'Documents',
    subject: 'Basic Science',
    class: 'SS1 Diamond',
    size: '8.7 MB',
    uploadDate: '2026-08-30',
    downloads: 280,
    fileName: 'Lab_Safety_Experiments_Manual.docx',
    description: 'Standard operating procedures for school science laboratory apparatus and titration experiments.'
  }
];

export const SAMPLE_CBT_EXAM: Exam = {
  id: 'cbt-01',
  title: 'Computer Studies — SS2 Mock Examination',
  subject: 'Computer Science',
  class: 'SS2 Gold',
  durationMinutes: 15,
  totalQuestions: 6,
  published: true,
  attemptsCount: 84,
  avgScore: 78.4,
  questions: [
    {
      id: 1,
      question: 'Which of the following network topologies connects all nodes to a central device such as a switch or hub?',
      options: ['Ring Topology', 'Star Topology', 'Mesh Topology', 'Bus Topology'],
      correctAnswer: 1,
      explanation: 'In a Star topology, all devices are connected directly to a central networking hub or switch.'
    },
    {
      id: 2,
      question: 'What does the abbreviation "LAN" stand for in computer networking?',
      options: [
        'Logical Access Node',
        'Local Area Network',
        'Large Array Network',
        'Linear Application Network'
      ],
      correctAnswer: 1,
      explanation: 'LAN stands for Local Area Network, which spans a small geographical location like a school campus or office.'
    },
    {
      id: 3,
      question: 'Which protocol is primarily used for assigning dynamic IP addresses automatically to client devices on a local subnet?',
      options: ['DNS', 'SMTP', 'DHCP', 'HTTP'],
      correctAnswer: 2,
      explanation: 'Dynamic Host Configuration Protocol (DHCP) automatically assigns IP configuration parameters to devices.'
    },
    {
      id: 4,
      question: 'In computer architecture, what is the primary role of the CPU Cache?',
      options: [
        'To permanently store user files',
        'To provide high-speed temporary storage for frequently used instructions',
        'To cool down the processing cores',
        'To connect the computer to the internet'
      ],
      correctAnswer: 1,
      explanation: 'Cache memory is ultra-fast SRAM situated directly on or near the processor to speed up instruction retrieval.'
    },
    {
      id: 5,
      question: 'Which of the following is considered an Open Source relational database system commonly used in self-hosted enterprise platforms?',
      options: ['Microsoft Access', 'PostgreSQL', 'Oracle Cloud Proprietary', 'Apple FileMaker'],
      correctAnswer: 1,
      explanation: 'PostgreSQL is a powerful, enterprise-grade open-source relational database management system.'
    },
    {
      id: 6,
      question: 'Why is an on-premise local server beneficial for schools with unreliable external internet connectivity?',
      options: [
        'It eliminates the need for electricity entirely',
        'Students and teachers can access learning resources and CBT instantly via the local Wi-Fi or Ethernet network without internet',
        'It makes computers run twice as fast physically',
        'It automatically prints physical books'
      ],
      correctAnswer: 1,
      explanation: 'On-premise servers keep learning resources, examinations, and portals accessible 100% locally via LAN regardless of internet status.'
    }
  ]
};

export const AI_KNOWLEDGE_BASE: { keywords: string[]; answer: string }[] = [
  {
    keywords: ['network', 'lan', 'networking', 'connect'],
    answer: `**Computer Networking** is the practice of interconnecting computing devices—like laptops, tablets, servers, and printers—over physical cables or wireless Wi-Fi signals to share resources and information.

• **Local Area Network (LAN)**: Connects devices within a single building or school campus (like EduCore's local server).
• **Core Devices**: Switches (direct traffic), Routers (connect different subnets), Access Points (broadcast Wi-Fi).
• **Key Benefit**: Enables zero-latency local CBT testing and offline resource sharing without requiring internet access!`
  },
  {
    keywords: ['binary', 'practice', 'questions', 'arithmetic'],
    answer: `Here are **3 practice questions on Binary Arithmetic** for SS2 Computer Science:

1. **Question**: Convert the decimal number 25 into its 8-bit binary representation.
   *Answer*: 00011001₂ (16 + 8 + 1)
2. **Question**: Add the two binary numbers: 1011₂ + 0110₂.
   *Answer*: 10001₂ (11 + 6 = 17)
3. **Question**: What is the 1's complement of 11001010₂?
   *Answer*: 00110101₂ (invert all 0s and 1s).

Would you like to try solving one together?`
  },
  {
    keywords: ['photosynthesis', 'summarize', 'science', 'plants'],
    answer: `### Summary: Photosynthesis in Plants (Basic Science)

**Definition**: The biochemical process by which green plants manufacture carbohydrates (glucose) from carbon dioxide and water using radiant sunlight absorbed by chlorophyll.

• **Chemical Equation**:
  6CO₂ + 6H₂O + Sunlight ⟶ C₆H₁₂O₆ + 6O₂
• **Two Stages**:
  1. *Light-Dependent Stage* (occurs in the thylakoid membrane): Photolysis of water releases oxygen and synthesizes ATP/NADPH.
  2. *Light-Independent Stage (Calvin Cycle)*: Carbon fixation forms glucose.
• **Key Takeaway**: Photosynthesis is the foundational energy source for terrestrial food webs and replenishes atmospheric oxygen.`
  },
  {
    keywords: ['constitution', 'revision', 'nigerian', 'civic', 'notes'],
    answer: `### Revision Notes: The 1999 Constitution of Nigeria (Civic / Government)

• **Type**: Written, Rigid, and Federal Constitution.
• **Supremacy (Section 1)**: The Constitution is supreme and binding on all authorities throughout the Federal Republic of Nigeria.
• **Three Arms of Government**:
  - **Executive**: President, Governors, Ministers, Civil Service (Enforces laws).
  - **Legislature**: National Assembly (Senate & House of Reps) (Makes laws).
  - **Judiciary**: Supreme Court, Court of Appeal, High Courts (Interprets laws).
• **Fundamental Human Rights (Chapter IV)**: Right to life, dignity of human person, personal liberty, freedom of expression, and freedom of assembly.`
  }
];
