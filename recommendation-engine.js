/**
 * Career & Skill Recommendation Engine
 * Isolated module for generating personalized career recommendations
 * Does not modify or depend on existing app code
 */

class CareerRecommendationEngine {
    constructor() {
        // Academic topics by department and year
        this.academicTopics = {
            'computer science': {
                '1st year': ['Discrete Mathematics', 'Digital Logic', 'Data Structures', 'C/C++ Programming', 'Web Basics'],
                '2nd year': ['Database Management Systems', 'Operating Systems', 'Computer Networks', 'Software Engineering', 'Design Patterns'],
                '3rd year': ['Compiler Design', 'Cloud Computing', 'Machine Learning', 'Distributed Systems', 'Cybersecurity Basics'],
                '4th year': ['Advanced ML/AI', 'DevOps & Deployment', 'System Architecture', 'Blockchain Basics', 'Industry Tech Stack']
            },
            'information technology': {
                '1st year': ['IT Fundamentals', 'Programming Basics', 'Database Fundamentals', 'Web Technologies', 'Systems Administration'],
                '2nd year': ['Enterprise Applications', 'Network Administration', 'Business Intelligence', 'IT Project Management', 'Cloud Services'],
                '3rd year': ['Advanced Networking', 'Cybersecurity', 'ERP Systems', 'Data Warehousing', 'Solution Architecture'],
                '4th year': ['IT Service Management', 'Advanced Cloud', 'Data Analytics', 'Business Process Management', 'IT Governance']
            },
            'mechanical': {
                '1st year': ['Engineering Mechanics', 'Thermodynamics Basics', 'Manufacturing Processes', 'CAD Fundamentals', 'Technical Drawing'],
                '2nd year': ['Fluid Mechanics', 'Heat Transfer', 'Machine Design', 'Advanced CAD', 'Materials Science'],
                '3rd year': ['Vibration Analysis', 'Finite Element Analysis (FEA)', 'Simulation Tools', 'Production Planning', 'Robotics Basics'],
                '4th year': ['Advanced Simulation', 'Additive Manufacturing', 'IoT in Manufacturing', 'Supply Chain Optimization', 'Industry 4.0']
            },
            'civil': {
                '1st year': ['Surveying Basics', 'Building Materials', 'Engineering Geology', 'AutoCAD Fundamentals', 'Construction Management Intro'],
                '2nd year': ['Structural Analysis', 'Concrete Design', 'Geotechnical Engineering', 'Water Resources', 'Advanced AutoCAD'],
                '3rd year': ['Design of Structures', 'Transportation Engineering', 'Environmental Engineering', 'Project Management', 'BIM Tools'],
                '4th year': ['Advanced Structural Design', 'Smart Cities', 'Disaster Management', 'Infrastructure Planning', 'Sustainable Development']
            },
            'electronics': {
                '1st year': ['Digital Electronics', 'Circuit Theory', 'Microprocessors Basics', 'Signals & Systems', 'PCB Design Intro'],
                '2nd year': ['Microcontrollers', 'Signal Processing', 'Analog Circuits', 'Embedded Systems Intro', 'Communication Systems'],
                '3rd year': ['Advanced Embedded Systems', 'IoT Technology', 'VLSI Design', 'Real-time Systems', 'Wireless Networks'],
                '4th year': ['Advanced IoT', 'AI & Edge Computing', '5G Technology', 'Advanced VLSI', 'Industry Applications']
            },
            'commerce': {
                '1st year': ['Accounting Fundamentals', 'Business Economics', 'Business Communication', 'Financial Management', 'Statistics Basics'],
                '2nd year': ['Corporate Accounting', 'Business Law', 'Taxation', 'Cost Management', 'Investment Analysis'],
                '3rd year': ['Auditing', 'Strategic Management', 'Financial Analysis', 'Business Analytics', 'International Business'],
                '4th year': ['Advanced Taxation', 'Financial Planning', 'Business Intelligence', 'Compliance & Risk', 'Entrepreneurship']
            }
        };

        // Industry skills by department
        this.industrySkills = {
            'computer science': {
                essential: ['Python', 'Java', 'Data Structures & Algorithms', 'SQL', 'Git'],
                intermediate: ['React/Vue/Angular', 'Node.js', 'REST APIs', 'Databases (MySQL/MongoDB)', 'Linux'],
                advanced: ['Machine Learning (TensorFlow/PyTorch)', 'Cloud (AWS/Azure/GCP)', 'Microservices', 'Docker & Kubernetes', 'System Design']
            },
            'information technology': {
                essential: ['Networking Basics', 'Linux Administration', 'Database Basics', 'Java/C#', 'IT Service Management'],
                intermediate: ['Cloud Platforms (AWS/Azure)', 'Database Administration', 'Network Security', 'Virtualization', 'Scripting (Python/PowerShell)'],
                advanced: ['DevOps (CI/CD)', 'Kubernetes', 'Advanced Security', 'Enterprise Architecture', 'Cloud Migration']
            },
            'mechanical': {
                essential: ['CAD (SolidWorks/AutoCAD)', 'Technical Drawing', 'Manufacturing Processes', 'Thermodynamics', 'Materials Science'],
                intermediate: ['FEA (ANSYS)', 'CATIA', 'Simulation Tools', 'GD&T (Geometric Dimensioning)', 'Process Optimization'],
                advanced: ['Advanced FEA & CFD', 'Additive Manufacturing (3D Printing)', 'Robotics Programming', 'IoT Sensors', 'AI/ML for Manufacturing']
            },
            'civil': {
                essential: ['AutoCAD', 'Surveying Software', 'Concrete & Steel Design', 'Site Planning', 'Building Codes'],
                intermediate: ['Revit/BIM Tools', 'Structural Analysis Software', 'GIS', 'Cost Estimation', 'Project Management Tools'],
                advanced: ['Advanced BIM', 'AI for Infrastructure', 'Drone Surveying', 'Smart City Design', 'Sustainability Analysis']
            },
            'electronics': {
                essential: ['Circuit Design', 'Microcontroller Programming (C/C++)', 'MATLAB/Simulink', 'PCB Design', 'Digital Logic'],
                intermediate: ['Embedded C', 'Arduino/Raspberry Pi', 'Oscilloscope & Testing Tools', 'IoT Platforms', 'VHDL/Verilog'],
                advanced: ['FPGA Design', 'Advanced IoT Architecture', '5G Technology', 'Machine Learning on Edge', 'Real-time OS']
            },
            'commerce': {
                essential: ['Excel (Advanced)', 'Accounting Software (Tally)', 'Business Communication', 'Statistics', 'Financial Analysis'],
                intermediate: ['Data Analytics (Tableau/Power BI)', 'SQL for Business', 'ERP Systems (SAP)', 'Business Intelligence', 'Financial Modeling'],
                advanced: ['Advanced Analytics', 'Blockchain for Business', 'AI/ML in Finance', 'Advanced Business Intelligence', 'Risk Management Tools']
            }
        };

        // Mini-projects by department and year
        this.miniProjects = {
            'computer science': {
                '1st year': [
                    'Student Grade Management System (Python + File Handling)',
                    'Simple Calculator with GUI (Tkinter)',
                    'To-Do List Application (CLI or Simple GUI)',
                    'Quiz Application with Score Tracking',
                    'Palindrome & Prime Number Checker'
                ],
                '2nd year': [
                    'Student Management System (Database + GUI)',
                    'Library Management System (Python + MySQL)',
                    'Chat Application (Socket Programming)',
                    'E-Commerce Product Catalog (Flask + Database)',
                    'Blog Platform with User Authentication',
                    'Weather App (API Integration + Frontend)'
                ],
                '3rd year': [
                    'Recommendation System (Collaborative Filtering)',
                    'Real-time Stock Market Dashboard',
                    'Machine Learning Model (Prediction/Classification)',
                    'Social Media Analytics Tool',
                    'Cloud-deployed REST API with Docker',
                    'Real-time Chat Application (WebSockets)',
                    'AI Chatbot with NLP'
                ]
            },
            'information technology': {
                '1st year': [
                    'Network Troubleshooting Lab Setup',
                    'Linux System Administration Mini-Project',
                    'Database Design for Small Business',
                    'Network Packet Analyzer',
                    'Simple Web Server Implementation'
                ],
                '2nd year': [
                    'Cloud Migration Assessment Project',
                    'Network Security Audit Report',
                    'Database Optimization Project',
                    'IT Support Ticketing System',
                    'Virtualization Lab Setup'
                ],
                '3rd year': [
                    'CI/CD Pipeline Setup (Jenkins)',
                    'Cloud Infrastructure Deployment',
                    'Security Vulnerability Assessment',
                    'Automated Backup & Recovery Solution',
                    'Kubernetes Microservices Deployment'
                ]
            },
            'mechanical': {
                '1st year': [
                    'Simple Machine Design in CAD (Pulley System)',
                    'Thermal Analysis Project (Heat Dissipation)',
                    'Assembly Drawing Project (Multi-part mechanism)',
                    'Material Selection Case Study',
                    'Manufacturing Process Flow Documentation'
                ],
                '2nd year': [
                    'Stress Analysis using FEA (Bracket/Frame)',
                    'Engine Component Modeling & Design',
                    'Production Planning for a Component',
                    'Robotics Arm Design Project',
                    'Fluid Flow Simulation (CFD)'
                ],
                '3rd year': [
                    'Complete Product Design Cycle (CAD + FEA + Manufacturing)',
                    'Additive Manufacturing Process Planning',
                    'IoT Sensor Integration in Equipment',
                    'Industrial Robot Programming & Simulation',
                    'Supply Chain Optimization Study'
                ]
            },
            'civil': {
                '1st year': [
                    'Building Layout & AutoCAD Drawing',
                    'Site Survey Report',
                    'Material Testing Lab Report',
                    'Construction Schedule Planning',
                    'Structural Sketching & Analysis'
                ],
                '2nd year': [
                    'Building Design Project (Residential)',
                    'Structural Analysis & Design of Beam/Column',
                    'Infrastructure Cost Estimation',
                    'BIM Modeling for Small Building',
                    'Foundation Design Study'
                ],
                '3rd year': [
                    'Complete Structural Design Project (Building)',
                    'Smart City Infrastructure Design',
                    'Sustainable Building Design Analysis',
                    'Project Management & Scheduling',
                    'Advanced BIM Implementation'
                ]
            },
            'electronics': {
                '1st year': [
                    'LED Blinking Circuit & Programming',
                    'Simple Timer Circuit Design',
                    'Signal Generator Project',
                    'Power Supply Design',
                    'PCB Layout for Simple Circuit'
                ],
                '2nd year': [
                    'Microcontroller-based Home Automation',
                    'IoT Weather Station (Arduino)',
                    'Audio Amplifier Design & Implementation',
                    'Wireless Communication Module Integration',
                    'Data Logging System'
                ],
                '3rd year': [
                    'Advanced IoT System (Multiple Sensors + Cloud)',
                    'FPGA-based Digital Signal Processor',
                    'Embedded Linux on Microcontroller',
                    'Real-time Monitoring & Control System',
                    '5G/4G Module Integration Project'
                ]
            },
            'commerce': {
                '1st year': [
                    'Personal Finance Management App',
                    'Small Business Accounting Project',
                    'Market Research & Analysis Report',
                    'Business Plan for Startup Idea',
                    'Financial Statement Analysis'
                ],
                '2nd year': [
                    'Comprehensive Business Case Study Analysis',
                    'Investment Portfolio Analysis',
                    'Marketing Campaign ROI Analysis',
                    'Business Intelligence Dashboard (Tableau)',
                    'Tax Planning & Compliance Study'
                ],
                '3rd year': [
                    'Complete Business Analytics Project',
                    'Financial Forecasting Model',
                    'Supply Chain Cost Optimization',
                    'Advanced BI Dashboard (Real Data)',
                    'Blockchain Application in Business'
                ]
            }
        };
    }

    /**
     * Main recommendation function
     * @param {Object} studentData - { name, department, year, knownSubjects }
     * @returns {Object} - Personalized recommendations
     */
    generateRecommendations(studentData) {
        // Input validation with fallbacks
        if (!studentData) {
            return this.getDefaultRecommendation();
        }

        const { name = 'Student', department = 'Computer Science', year = '1st year', knownSubjects = '' } = studentData;

        // Normalize inputs
        const deptKey = department.toLowerCase().trim();
        const yearKey = year.toLowerCase().replace('st', '').replace('nd', '').replace('rd', '').replace('th', '').trim() + ' year';
        const knownSubjectsSet = new Set(
            knownSubjects
                .split(',')
                .map(s => s.trim().toLowerCase())
                .filter(s => s.length > 0)
        );

        // Get department-specific data
        const academicTopicsForYear = this.academicTopics[deptKey]?.[yearKey] || this.academicTopics['computer science']['1st year'];
        const industrySkillsData = this.industrySkills[deptKey] || this.industrySkills['computer science'];
        const projectsForYear = this.miniProjects[deptKey]?.[yearKey] || this.miniProjects['computer science']['1st year'];

        // Find missing academic topics
        const missingTopics = academicTopicsForYear.filter(
            topic => !knownSubjectsSet.has(topic.toLowerCase())
        );

        // Prioritize skills based on year
        const prioritizedSkills = this.getPrioritizedSkills(industrySkillsData, year, knownSubjectsSet);

        // Recommend mini-projects
        const recommendedProjects = projectsForYear.slice(0, 3);

        return {
            studentName: name,
            department: department,
            academicYear: year,
            knownSubjects: Array.from(knownSubjectsSet),
            recommendations: {
                missingAcademicTopics: missingTopics,
                inDemandSkills: prioritizedSkills,
                miniProjects: recommendedProjects,
                actionPlan: this.generateActionPlan(missingTopics, prioritizedSkills, year)
            }
        };
    }

    /**
     * Prioritize skills based on academic year
     */
    getPrioritizedSkills(industrySkillsData, year, knownSubjectsSet) {
        const yearNum = parseInt(year.charAt(0));
        
        let skills = [];
        if (yearNum === 1) {
            skills = industrySkillsData.essential || [];
        } else if (yearNum === 2) {
            skills = [
                ...(industrySkillsData.essential || []),
                ...((industrySkillsData.intermediate || []).slice(0, 3))
            ];
        } else {
            skills = [
                ...((industrySkillsData.intermediate || []).slice(0, 2)),
                ...(industrySkillsData.advanced || [])
            ];
        }

        return skills.filter(skill => !knownSubjectsSet.has(skill.toLowerCase()));
    }

    /**
     * Generate a month-by-month action plan
     */
    generateActionPlan(missingTopics, skills, year) {
        const yearNum = parseInt(year.charAt(0));
        const monthsRemaining = (4 - yearNum) * 12;
        const skillsPerMonth = Math.ceil(skills.length / monthsRemaining);

        const plan = [];
        for (let i = 0; i < Math.min(3, skills.length); i++) {
            const month = Math.floor(i / skillsPerMonth) + 1;
            plan.push({
                month: month,
                skill: skills[i],
                action: `Complete course/tutorial for "${skills[i]}" and build a small project`
            });
        }

        return plan;
    }

    /**
     * Default recommendation if no data provided
     */
    getDefaultRecommendation() {
        return {
            studentName: 'New Student',
            department: 'Computer Science',
            academicYear: '1st year',
            recommendations: {
                missingAcademicTopics: ['Discrete Mathematics', 'Data Structures'],
                inDemandSkills: ['Python', 'Problem Solving', 'Basics of Web'],
                miniProjects: ['Student Grade Management System', 'Simple Calculator with GUI'],
                actionPlan: []
            }
        };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CareerRecommendationEngine;
}
