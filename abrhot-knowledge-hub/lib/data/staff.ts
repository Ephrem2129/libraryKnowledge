export interface StaffActivity {
    id: string;
    type: 'article_created' | 'lesson_shared' | 'knowledge_approved' | 'collaboration';
    title: string;
    date: string;
}

export type Department = 'IT Department' | 'User Services' | 'Circulation' | 'Administration' | 'External Community User';

export interface StaffMember {
    id: string;
    name: string;
    nameAm: string;
    department: Department;
    role: 'admin' | 'staff' | 'external';
    title: string;
    expertise: string[];
    phone: string;
    email: string;
    bio: string;
    initials: string;
    avatarColor: string;
    articlesContributed: number;
    lessonsShared: number;
    joinDate: string;
    contributionScore: number;
    activityLog: StaffActivity[];
}

export const staff: StaffMember[] = [
    {
        id: 's1', name: 'Tigist Hailu', nameAm: 'ትግስት ሃይሉ', department: 'User Services', role: 'admin', title: 'Head of Registration & Reference',
        expertise: ['User Registration', 'Reference Services', 'Onboarding', 'Staff Training'], phone: '+251 911 234 567', email: 'tigist.hailu@abrehot.gov.et',
        bio: 'Senior librarian with 12 years of experience specializing in registration and reference services.', initials: 'TH', avatarColor: '#8B6914',
        articlesContributed: 5, lessonsShared: 3, joinDate: '2014-03-01', contributionScore: 92,
        activityLog: [
            { id: 'act1', type: 'article_created', title: 'Standard Procedure for New User Registration', date: '2026-01-15' },
            { id: 'act2', type: 'article_created', title: 'Staff Onboarding and Training Framework', date: '2026-03-20' },
            { id: 'act3', type: 'lesson_shared', title: 'New Staff Took 3 Months to Become Independently Productive', date: '2026-03-15' },
        ],
    },
    {
        id: 's2', name: 'Abebe Kebede', nameAm: 'አበበ ከበደ', department: 'Administration', role: 'admin', title: 'Library Director',
        expertise: ['Library Management', 'Strategic Planning', 'Budget Management', 'Change Management'], phone: '+251 911 345 678', email: 'abebe.kebede@abrehot.gov.et',
        bio: 'Library Director with 20 years of experience managing public library services in Ethiopia.', initials: 'AK', avatarColor: '#5C3A1E',
        articlesContributed: 3, lessonsShared: 2, joinDate: '2005-07-15', contributionScore: 88,
        activityLog: [
            { id: 'act4', type: 'article_created', title: 'Emergency Procedures for Library Incidents', date: '2026-03-10' },
            { id: 'act5', type: 'lesson_shared', title: 'Staff Resisted Adoption of New ILS System', date: '2026-04-05' },
        ],
    },
    {
        id: 's3', name: 'Bereket Tadesse', nameAm: 'ብርሃነ ታደሰ', department: 'Circulation', role: 'staff', title: 'Senior Circulation Librarian',
        expertise: ['Book Circulation', 'ILL', 'Collection Management', 'Patron Services'], phone: '+251 912 456 789', email: 'bereket.tadesse@abrehot.gov.et',
        bio: 'Circulation expert with deep knowledge of lending policies and inter-library systems.', initials: 'BT', avatarColor: '#2D6A4F',
        articlesContributed: 4, lessonsShared: 4, joinDate: '2016-01-10', contributionScore: 85,
        activityLog: [
            { id: 'act6', type: 'article_created', title: 'Book Circulation and Lending Policy', date: '2026-01-20' },
            { id: 'act7', type: 'lesson_shared', title: 'Books Not Returned After Extended Borrowing Period', date: '2026-01-18' },
        ],
    },
    { id: 's4', name: 'Aselefech Worku', nameAm: 'አስለፈች ወርቁ', department: 'Circulation', role: 'staff', title: 'Circulation Assistant', expertise: ['Book Circulation', 'Patron Services', 'Fine Collection'], phone: '+251 913 567 890', email: 'aselefech.worku@abrehot.gov.et', bio: 'Dedicated library assistant with 5 years of circulation experience.', initials: 'AW', avatarColor: '#1D3557', articlesContributed: 1, lessonsShared: 1, joinDate: '2021-04-15', contributionScore: 72, activityLog: [] },
    {
        id: 's5', name: 'Hana Bekele', nameAm: 'ሀና በቀለ', department: 'IT Department', role: 'staff', title: 'Digital Resources Librarian',
        expertise: ['E-Library', 'Database Management', 'Digital Preservation', 'IT Systems'], phone: '+251 914 678 901', email: 'hana.bekele@abrehot.gov.et',
        bio: 'Specialist in digital library platforms, e-resource management, and IT infrastructure.', initials: 'HB', avatarColor: '#6A0572',
        articlesContributed: 4, lessonsShared: 3, joinDate: '2018-09-01', contributionScore: 94,
        activityLog: [
            { id: 'act8', type: 'article_created', title: 'Digital Resource Access and E-Library Services', date: '2026-02-01' },
            { id: 'act9', type: 'lesson_shared', title: 'E-Library Login Credentials Shared Among Students', date: '2026-01-25' },
            { id: 'act10', type: 'lesson_shared', title: 'Power Outage During Digital Catalog Migration', date: '2026-03-28' },
        ],
    },
    { id: 's6', name: 'Kirubel Tesfaye', nameAm: 'ኪሩቤል ተስፋዬ', department: 'IT Department', role: 'staff', title: 'Systems Administrator', expertise: ['IT Administration', 'Network', 'ILS Management', 'Data Backup'], phone: '+251 915 789 012', email: 'kirubel.tesfaye@abrehot.gov.et', bio: 'IT professional managing library systems, servers, and digital infrastructure.', initials: 'KT', avatarColor: '#023E8A', articlesContributed: 2, lessonsShared: 1, joinDate: '2019-03-20', contributionScore: 78, activityLog: [] },
    {
        id: 's7', name: 'Solomon Girma', nameAm: 'ሰሎሞን ግርማ', department: 'User Services', role: 'staff', title: 'Reading Hall Supervisor',
        expertise: ['Facility Management', 'Crowd Control', 'Reading Hall Operations', 'Safety'], phone: '+251 916 890 123', email: 'solomon.girma@abrehot.gov.et',
        bio: 'Experienced supervisor ensuring a safe, orderly, and productive reading environment.', initials: 'SG', avatarColor: '#D62828',
        articlesContributed: 2, lessonsShared: 1, joinDate: '2015-06-01', contributionScore: 80,
        activityLog: [
            { id: 'act11', type: 'article_created', title: 'Reading Hall Management Guidelines', date: '2026-02-10' },
            { id: 'act12', type: 'lesson_shared', title: 'Reading Hall Overcrowding During Examination Period', date: '2026-02-05' },
        ],
    },
    { id: 's8', name: 'Lemlem Tsegaye', nameAm: 'ለምለም ፀጋዬ', department: 'User Services', role: 'staff', title: 'Library Assistant', expertise: ['Patron Services', 'Shelving', 'Reader Guidance'], phone: '+251 917 901 234', email: 'lemlem.tsegaye@abrehot.gov.et', bio: 'Committed library assistant focused on patron experience and reading hall operations.', initials: 'LT', avatarColor: '#F4A261', articlesContributed: 0, lessonsShared: 0, joinDate: '2022-01-10', contributionScore: 65, activityLog: [] },
    {
        id: 's9', name: 'Mekdes Alemu', nameAm: 'መቅደስ አለሙ', department: 'User Services', role: 'staff', title: 'Reference Librarian',
        expertise: ['Research Support', 'Information Literacy', 'Database Search', 'Bibliographic Instruction'], phone: '+251 918 012 345', email: 'mekdes.alemu@abrehot.gov.et',
        bio: 'Award-winning reference librarian known for exceptional patron support and research guidance.', initials: 'MA', avatarColor: '#2A9D8F',
        articlesContributed: 3, lessonsShared: 3, joinDate: '2017-08-15', contributionScore: 86,
        activityLog: [
            { id: 'act13', type: 'article_created', title: 'Handling Reference Service Requests', date: '2026-02-15' },
            { id: 'act14', type: 'lesson_shared', title: 'Annual Report Submission Delayed Due to Scattered Data', date: '2026-04-08' },
        ],
    },
    { id: 's10', name: 'Getachew Tadele', nameAm: 'ጌታቸው ታደለ', department: 'User Services', role: 'staff', title: 'Junior Reference Librarian', expertise: ['Reader Advisory', 'Catalog Navigation', 'Research Support'], phone: '+251 919 123 456', email: 'getachew.tadele@abrehot.gov.et', bio: 'Enthusiastic new librarian passionate about connecting patrons with the right information.', initials: 'GT', avatarColor: '#E9C46A', articlesContributed: 1, lessonsShared: 0, joinDate: '2023-09-01', contributionScore: 70, activityLog: [] },
    {
        id: 's11', name: 'Yohannes Tesfaye', nameAm: 'ዮሃንስ ተስፋዬ', department: 'External Community User', role: 'staff', title: 'Community Engagement Officer',
        expertise: ['Community Programs', 'Event Planning', 'Literacy Outreach', 'Partnerships'], phone: '+251 920 234 567', email: 'yohannes.tesfaye@abrehot.gov.et',
        bio: 'Community engagement expert specializing in literacy programs and library outreach initiatives.', initials: 'YT', avatarColor: '#E76F51',
        articlesContributed: 2, lessonsShared: 2, joinDate: '2019-11-01', contributionScore: 79,
        activityLog: [
            { id: 'act15', type: 'article_created', title: 'Organizing Community Reading Programs', date: '2026-02-20' },
            { id: 'act16', type: 'lesson_shared', title: 'Community Reading Program Had Low Attendance', date: '2026-02-18' },
        ],
    },
    { id: 's12', name: 'Zinash Mulatu', nameAm: 'ዚናሽ ሙላቱ', department: 'External Community User', role: 'staff', title: 'Program Coordinator', expertise: ['Event Coordination', 'Volunteer Management', 'Youth Programs'], phone: '+251 921 345 678', email: 'zinash.mulatu@abrehot.gov.et', bio: 'Creative program coordinator with expertise in youth and family library programs.', initials: 'ZM', avatarColor: '#48CAE4', articlesContributed: 0, lessonsShared: 1, joinDate: '2021-07-20', contributionScore: 72, activityLog: [] },
    {
        id: 's13', name: 'Dawit Mengistu', nameAm: 'ዳዊት መንግስቱ', department: 'Circulation', role: 'staff', title: 'Acquisitions & Weeding Officer',
        expertise: ['Collection Development', 'Book Selection', 'Weeding', 'Vendor Relations'], phone: '+251 922 456 789', email: 'dawit.mengistu@abrehot.gov.et',
        bio: 'Collection development specialist responsible for growing and maintaining the library\'s physical collection.', initials: 'DM', avatarColor: '#90BE6D',
        articlesContributed: 2, lessonsShared: 1, joinDate: '2018-02-01', contributionScore: 82,
        activityLog: [
            { id: 'act17', type: 'article_created', title: 'Inter-Library Loan Procedures', date: '2026-03-01' },
            { id: 'act18', type: 'lesson_shared', title: 'Damaged Books Not Detected Before Re-shelving', date: '2026-03-02' },
        ],
    },
    { id: 's14', name: 'Firehiwot Girma', nameAm: 'ፍሬህይወት ግርማ', department: 'Administration', role: 'admin', title: 'Deputy Director / Quality Manager', expertise: ['Quality Assurance', 'Strategic Planning', 'Policy Development', 'KMS'], phone: '+251 923 567 890', email: 'firehiwot.girma@abrehot.gov.et', bio: 'Quality manager overseeing standards, policies, and the knowledge management initiative.', initials: 'FG', avatarColor: '#43AA8B', articlesContributed: 4, lessonsShared: 2, joinDate: '2013-06-10', contributionScore: 90, activityLog: [] },
    {
        id: 's15', name: 'Selamawit Bekele', nameAm: 'ሰላማዊት በቀለ', department: 'IT Department', role: 'staff', title: 'Cataloger / Metadata Specialist',
        expertise: ['Cataloging', 'MARC Records', 'Amharic Metadata', 'Classification'], phone: '+251 924 678 901', email: 'selamawit.bekele@abrehot.gov.et',
        bio: 'Expert cataloger specializing in Ethiopian language materials and MARC21 standards.', initials: 'SB', avatarColor: '#F4A261',
        articlesContributed: 3, lessonsShared: 2, joinDate: '2016-04-01', contributionScore: 87,
        activityLog: [
            { id: 'act19', type: 'article_created', title: 'Catalog Data Entry Standards', date: '2026-03-05' },
            { id: 'act20', type: 'lesson_shared', title: 'Cataloger Data Entry Errors in Amharic Materials', date: '2026-02-12' },
        ],
    },
    { id: 's16', name: 'Mulugeta Assefa', nameAm: 'ሙሉጌታ አሰፋ', department: 'User Services', role: 'staff', title: 'Registration Officer', expertise: ['User Registration', 'Member Management', 'ID Verification'], phone: '+251 925 789 012', email: 'mulugeta.assefa@abrehot.gov.et', bio: 'Registration specialist ensuring smooth and accurate new member onboarding.', initials: 'MU', avatarColor: '#577590', articlesContributed: 1, lessonsShared: 0, joinDate: '2020-03-15', contributionScore: 74, activityLog: [] },
    {
        id: 's17', name: 'Eleni Haile', nameAm: 'ኤልሌኒ ሃይሌ', department: 'IT Department', role: 'staff', title: 'Preservation & Special Collections Librarian',
        expertise: ['Manuscript Preservation', 'Digitization', 'Ge\'ez Studies', 'Conservation'], phone: '+251 926 890 123', email: 'eleni.haile@abrehot.gov.et',
        bio: 'Rare materials specialist with expertise in Ethiopian manuscript preservation and digitization.', initials: 'EH', avatarColor: '#9B2226',
        articlesContributed: 3, lessonsShared: 3, joinDate: '2015-09-01', contributionScore: 91,
        activityLog: [
            { id: 'act21', type: 'article_created', title: 'Preservation and Conservation of Rare Ethiopian Manuscripts', date: '2026-04-01' },
            { id: 'act22', type: 'lesson_shared', title: 'Staff Knowledge Lost After Key Librarian Retirement', date: '2026-02-25' },
            { id: 'act23', type: 'lesson_shared', title: 'Fragile Manuscript Damaged During Reader Access', date: '2026-04-02' },
        ],
    },
    { id: 's18', name: 'Biniam Habtemariam', nameAm: 'ቢንያም ሃብተማርያም', department: 'External Community User', role: 'staff', title: 'Outreach Librarian', expertise: ['Mobile Library', 'Rural Outreach', 'Adult Literacy', 'Community Partnerships'], phone: '+251 927 901 234', email: 'biniam.habtemariam@abrehot.gov.et', bio: 'Outreach librarian managing mobile library services and rural community programs.', initials: 'BH', avatarColor: '#3D405B', articlesContributed: 1, lessonsShared: 1, joinDate: '2020-11-01', contributionScore: 76, activityLog: [] },
    { id: 's19', name: 'Meseret Tadesse', nameAm: 'መሰረት ታደሰ', department: 'User Services', role: 'staff', title: 'Information Literacy Instructor', expertise: ['Information Literacy', 'Library Instruction', 'Academic Research', 'Citation'], phone: '+251 928 012 345', email: 'meseret.tadesse@abrehot.gov.et', bio: 'Information literacy specialist running library instruction programs for students and researchers.', initials: 'MT', avatarColor: '#264653', articlesContributed: 2, lessonsShared: 1, joinDate: '2019-01-20', contributionScore: 81, activityLog: [] },
    { id: 's20', name: 'Henok Alemu', nameAm: 'ሄኖክ አለሙ', department: 'IT Department', role: 'staff', title: 'Digital Projects Officer', expertise: ['Web Management', 'Social Media', 'Digital Marketing', 'Content Creation'], phone: '+251 929 123 456', email: 'henok.alemu@abrehot.gov.et', bio: 'Digital communications specialist managing online presence and digital projects.', initials: 'HA', avatarColor: '#2B2D42', articlesContributed: 1, lessonsShared: 0, joinDate: '2022-05-01', contributionScore: 73, activityLog: [] },
    { id: 's21', name: 'Bethlehem Hailu', nameAm: 'ቤተልሔም ሃይሉ', department: 'Administration', role: 'admin', title: 'Finance & Procurement Officer', expertise: ['Budget Management', 'Procurement', 'Grant Writing', 'Financial Reporting'], phone: '+251 930 234 567', email: 'bethlehem.hailu@abrehot.gov.et', bio: 'Financial officer overseeing library budgets, procurement, and grant administration.', initials: 'BL', avatarColor: '#6B2737', articlesContributed: 0, lessonsShared: 0, joinDate: '2017-10-01', contributionScore: 84, activityLog: [] },
    { id: 's22', name: 'Natnael Girma', nameAm: 'ናትናኤል ግርማ', department: 'User Services', role: 'staff', title: 'Evening Shift Supervisor', expertise: ['Reading Hall Operations', 'Security', 'Evening Programs'], phone: '+251 931 345 678', email: 'natnael.girma@abrehot.gov.et', bio: 'Evening supervisor ensuring the reading hall operates smoothly during late hours.', initials: 'NG', avatarColor: '#4A4E69', articlesContributed: 0, lessonsShared: 0, joinDate: '2021-09-15', contributionScore: 70, activityLog: [] },
    { id: 's23', name: 'Rahel Tesfaye', nameAm: 'ራሄል ተስፋዬ', department: 'User Services', role: 'staff', title: 'Registration & Membership Coordinator', expertise: ['Member Relations', 'Registration', 'Customer Service', 'Database Entry'], phone: '+251 932 456 789', email: 'rahel.tesfaye@abrehot.gov.et', bio: 'Warm and efficient registration coordinator known for exceptional patron service.', initials: 'RT', avatarColor: '#A8DADC', articlesContributed: 0, lessonsShared: 1, joinDate: '2022-03-01', contributionScore: 77, activityLog: [] },
    { id: 's24', name: 'Temesgen Worku', nameAm: 'ተመስገን ወርቁ', department: 'Circulation', role: 'staff', title: 'Collection Maintenance Technician', expertise: ['Book Repair', 'Binding', 'Shelf Maintenance', 'Collection Inventory'], phone: '+251 933 567 890', email: 'temesgen.worku@abrehot.gov.et', bio: 'Technical specialist in book repair, binding, and physical collection maintenance.', initials: 'TW', avatarColor: '#606C38', articlesContributed: 0, lessonsShared: 0, joinDate: '2020-08-01', contributionScore: 82, activityLog: [] },
    {
        id: 'external-guest',
        name: 'Community Member',
        nameAm: 'የማህበረሰብ አባል',
        department: 'External Community User',
        role: 'external',
        title: 'Visitor / Donor',
        expertise: ['Book Donation', 'Community Support'],
        phone: '+251 000 000 000',
        email: 'guest@community.net',
        bio: 'A member of the Abrehot community interested in contributing to the library.',
        initials: 'CM',
        avatarColor: '#D97706',
        articlesContributed: 0,
        lessonsShared: 0,
        joinDate: new Date().toISOString().split('T')[0],
        contributionScore: 10,
        activityLog: []
    }
];
