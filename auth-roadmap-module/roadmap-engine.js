/**
 * CGPA-Driven Roadmap Engine
 * Generates personalized learning roadmaps based on:
 * - Student CGPA/SGPA
 * - Academic Year
 * - Branch/Department
 * - Previously Learned Subjects
 * ISOLATION: Completely self-contained, does NOT interact with existing code
 */

class RoadmapEngine {
    constructor() {
        this.performanceTiers = {
            EXCEPTIONAL: { min: 8.5, label: "Exceptional (8.5+)" },
            HIGH: { min: 8.0, max: 8.4, label: "High (8.0 - 8.4)" },
            SOLID: { min: 7.0, max: 7.9, label: "Solid (7.0 - 7.9)" },
            AVERAGE: { min: 6.0, max: 6.9, label: "Average (6.0 - 6.9)" },
            DEVELOPING: { min: 0, max: 5.9, label: "Developing (< 6.0)" }
        };

        this.branchCurriculums = {
            "Computer Science": this.buildCSCurriculum(),
            "Information Technology": this.buildITCurriculum(),
            "Electronics": this.buildECCurriculum(),
            "Mechanical": this.buildMECurriculum(),
            "Civil": this.buildCECurriculum(),
            "Commerce": this.buildCommerceCurriculum()
        };
    }

    /**
     * Determine performance tier based on CGPA
     */
    getPerformanceTier(cgpa) {
        if (cgpa >= 8.5) return "EXCEPTIONAL";
        if (cgpa >= 8.0) return "HIGH";
        if (cgpa >= 7.0) return "SOLID";
        if (cgpa >= 6.0) return "AVERAGE";
        return "DEVELOPING";
    }

    /**
     * Generate complete roadmap for a student
     */
    generateRoadmap(studentProfile) {
        const {
            email,
            name,
            college,
            branch,
            year,
            sgpa,
            cgpa,
            learntSubjects
        } = studentProfile;

        // Get performance tier
        const tier = this.getPerformanceTier(cgpa);
        const tierInfo = this.performanceTiers[tier];

        // Get branch curriculum
        const curriculum = this.branchCurriculums[branch] || this.branchCurriculums["Computer Science"];

        // Identify missing subjects
        const missingCoreSubjects = this.getMissingCoreSubjects(branch, year, learntSubjects, curriculum);

        // Generate recommendations based on tier
        let recommendations;
        if (cgpa >= 8.0) {
            recommendations = this.generateAdvancedRoadmap(branch, year, learntSubjects, curriculum);
        } else {
            recommendations = this.generateFoundationalRoadmap(branch, year, learntSubjects, curriculum);
        }

        return {
            studentInfo: {
                name,
                email,
                college,
                branch,
                year,
                cgpa,
                sgpa,
                performanceTier: tierInfo
            },
            analysis: {
                totalSubjectsLearned: learntSubjects.length,
                learntSubjects,
                missingCoreSubjects,
                strengthAreas: this.identifyStrengths(learntSubjects, curriculum),
                weekAreas: this.identifyWeaknesses(learntSubjects, curriculum)
            },
            roadmap: recommendations,
            generatedAt: new Date().toISOString()
        };
    }

    /**
     * Generate advanced roadmap (CGPA >= 8.0)
     */
    generateAdvancedRoadmap(branch, year, learntSubjects, curriculum) {
        return {
            title: "🚀 Advanced Industry & Specialization Roadmap",
            subtitle: "Exceptional Academic Performance - Time to Specialize!",
            sections: [
                {
                    id: "advanced-topics",
                    title: "🎯 Advanced Topics to Master",
                    icon: "📚",
                    color: "bg-blue-50",
                    items: this.getAdvancedTopics(branch, year),
                    priority: "HIGH"
                },
                {
                    id: "frameworks-tools",
                    title: "⚙️ Industry-Leading Frameworks & Tools",
                    icon: "🛠️",
                    color: "bg-purple-50",
                    items: this.getAdvancedFrameworks(branch),
                    priority: "HIGH"
                },
                {
                    id: "system-design",
                    title: "🏗️ System Design & Architecture",
                    icon: "🏛️",
                    color: "bg-green-50",
                    items: this.getSystemDesignTopics(branch),
                    priority: "MEDIUM"
                },
                {
                    id: "internship-roadmap",
                    title: "💼 Top-Tier Internship Preparation",
                    icon: "🎓",
                    color: "bg-amber-50",
                    items: this.getTopTierInternships(branch, year),
                    priority: "HIGH"
                },
                {
                    id: "specializations",
                    title: "🌟 Recommended Specializations",
                    icon: "⭐",
                    color: "bg-pink-50",
                    items: this.getSpecializations(branch),
                    priority: "MEDIUM"
                }
            ]
        };
    }

    /**
     * Generate foundational roadmap (CGPA < 8.0)
     */
    generateFoundationalRoadmap(branch, year, learntSubjects, curriculum) {
        const missingCore = this.getMissingCoreSubjects(branch, year, learntSubjects, curriculum);
        
        return {
            title: "📖 Foundational Mastery & Practical Excellence Roadmap",
            subtitle: "Strengthen Core Concepts + Build Strong Project Portfolio",
            sections: [
                {
                    id: "core-reinforcement",
                    title: "🔴 Critical: Core Subject Reinforcement",
                    icon: "🎯",
                    color: "bg-red-50",
                    items: missingCore.map(subject => ({
                        name: subject,
                        reason: "Core foundational knowledge",
                        impact: "High",
                        resources: ["Official textbooks", "Video courses", "Practice problems"],
                        timeline: "4-6 weeks per subject"
                    })),
                    priority: "CRITICAL"
                },
                {
                    id: "practical-projects",
                    title: "🛠️ High-Impact Practical Projects",
                    icon: "💻",
                    color: "bg-blue-50",
                    items: this.getPracticalProjects(branch, year),
                    priority: "HIGH"
                },
                {
                    id: "coding-practice",
                    title: "⌨️ Daily Coding & Problem Solving",
                    icon: "🖥️",
                    color: "bg-green-50",
                    items: [
                        {
                            name: "LeetCode/HackerRank Practice",
                            topic: "Data Structures & Algorithms",
                            difficulty: "Easy → Medium → Hard",
                            dailyTime: "1-2 hours",
                            target: "Solve 20 easy + 15 medium problems"
                        },
                        {
                            name: "Build Mini Projects",
                            topic: "Applied Learning",
                            difficulty: "Progressive",
                            dailyTime: "2-3 hours",
                            target: "3-4 complete projects by year end"
                        }
                    ],
                    priority: "HIGH"
                },
                {
                    id: "resume-projects",
                    title: "📁 Resume-Building Projects",
                    icon: "📋",
                    color: "bg-amber-50",
                    items: this.getResumeProjects(branch, year),
                    priority: "MEDIUM"
                },
                {
                    id: "internship-roadmap",
                    title: "💼 Strategic Internship Opportunities",
                    icon: "🎓",
                    color: "bg-pink-50",
                    items: this.getStrategicInternships(branch, year),
                    priority: "MEDIUM"
                },
                {
                    id: "grade-improvement",
                    title: "📈 Academic Performance Improvement",
                    icon: "📊",
                    color: "bg-yellow-50",
                    items: [
                        {
                            strategy: "Regular attendance & class participation",
                            expectedImpact: "+0.2-0.3 CGPA"
                        },
                        {
                            strategy: "Revision sessions before exams",
                            expectedImpact: "+0.3-0.5 CGPA"
                        },
                        {
                            strategy: "Peer learning groups",
                            expectedImpact: "+0.2-0.4 CGPA"
                        },
                        {
                            strategy: "Office hours with professors",
                            expectedImpact: "+0.1-0.3 CGPA"
                        }
                    ],
                    priority: "MEDIUM"
                }
            ]
        };
    }

    /**
     * Get missing core subjects
     */
    getMissingCoreSubjects(branch, year, learntSubjects, curriculum) {
        const learntLower = learntSubjects.map(s => s.toLowerCase());
        const yearKey = year.replace(" Year", "");
        const coreSubjects = curriculum[yearKey]?.coreSubjects || [];
        
        return coreSubjects.filter(subject => 
            !learntLower.some(learned => learned.includes(subject.toLowerCase()))
        );
    }

    /**
     * Identify strength areas
     */
    identifyStrengths(learntSubjects, curriculum) {
        const categories = {
            "Programming": ["Python", "Java", "C++", "JavaScript", "React", "Node.js"],
            "Database": ["SQL", "MongoDB", "DBMS", "Database Design"],
            "Web Development": ["HTML", "CSS", "React", "Angular", "Web Dev"],
            "Backend": ["Node.js", "Express", "Spring", "Django", "API"],
            "Algorithms": ["DSA", "Algorithms", "Data Structures", "Problem Solving"]
        };

        const strengths = {};
        learntSubjects.forEach(subject => {
            for (const [category, keywords] of Object.entries(categories)) {
                if (keywords.some(kw => subject.toLowerCase().includes(kw.toLowerCase()))) {
                    strengths[category] = (strengths[category] || 0) + 1;
                }
            }
        });

        return Object.entries(strengths)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([category]) => category);
    }

    /**
     * Identify weak areas
     */
    identifyWeaknesses(learntSubjects, curriculum) {
        const learntLower = learntSubjects.map(s => s.toLowerCase());
        const allCoreSubjects = Object.values(curriculum).flatMap(y => y.coreSubjects || []);
        
        const unique = [...new Set(allCoreSubjects)];
        const missing = unique.filter(subject =>
            !learntLower.some(learned => learned.includes(subject.toLowerCase()))
        );
        
        return missing.slice(0, 3);
    }

    // ============= CURRICULUM DATA =============

    buildCSCurriculum() {
        return {
            "1": {
                coreSubjects: ["Discrete Mathematics", "Digital Logic", "Data Structures", "C/C++ Programming", "Web Basics"],
                advancedTopics: ["Advanced Data Structures", "Algorithms Design", "Object-Oriented Programming"]
            },
            "2": {
                coreSubjects: ["DBMS", "Operating Systems", "Networks", "Database Design", "Web Development"],
                advancedTopics: ["Compiler Design", "Software Engineering", "System Architecture"]
            },
            "3": {
                coreSubjects: ["Database Management", "Distributed Systems", "Machine Learning", "Cloud Computing", "Software Design Patterns"],
                advancedTopics: ["Advanced Algorithms", "System Design", "Microservices"]
            },
            "4": {
                coreSubjects: ["Software Testing", "Project Management", "Capstone Project", "Advanced ML", "DevOps"],
                advancedTopics: ["AI/ML", "Blockchain", "IoT", "Quantum Computing Basics"]
            }
        };
    }

    buildITCurriculum() {
        return {
            "1": {
                coreSubjects: ["Programming Fundamentals", "Web Development Basics", "Database Basics", "IT Infrastructure"],
                advancedTopics: ["Full Stack Development"]
            },
            "2": {
                coreSubjects: ["Advanced Web Dev", "Server-Side Programming", "Database Design", "Network Security"],
                advancedTopics: ["Cloud Platforms", "API Development"]
            },
            "3": {
                coreSubjects: ["Enterprise Applications", "Mobile Development", "Cloud Architecture", "Security Systems"],
                advancedTopics: ["Microservices", "Containerization"]
            },
            "4": {
                coreSubjects: ["Big Data Technologies", "AI/ML for Business", "Project Implementation", "IT Strategy"],
                advancedTopics: ["Advanced Cloud", "DevOps", "Automation"]
            }
        };
    }

    buildECCurriculum() {
        return {
            "1": {
                coreSubjects: ["Circuit Analysis", "Digital Electronics", "Electronic Devices", "Electromagnetics"],
                advancedTopics: []
            },
            "2": {
                coreSubjects: ["Microprocessors", "Signal Processing", "Power Electronics", "Communication Systems"],
                advancedTopics: []
            },
            "3": {
                coreSubjects: ["VLSI Design", "Embedded Systems", "Control Systems", "Advanced Electronics"],
                advancedTopics: []
            },
            "4": {
                coreSubjects: ["Wireless Communications", "IoT Systems", "Nanotechnology Basics", "Capstone Project"],
                advancedTopics: []
            }
        };
    }

    buildMECurriculum() {
        return {
            "1": {
                coreSubjects: ["Thermodynamics", "Mechanics", "Engineering Drawing", "Materials Science"],
                advancedTopics: []
            },
            "2": {
                coreSubjects: ["Fluid Mechanics", "CAD", "Machine Design", "Manufacturing Technology"],
                advancedTopics: []
            },
            "3": {
                coreSubjects: ["Advanced CAD", "Automotive Systems", "Industrial Engineering", "Control Systems"],
                advancedTopics: []
            },
            "4": {
                coreSubjects: ["Project Implementation", "Renewable Energy", "Robotics", "Management"],
                advancedTopics: []
            }
        };
    }

    buildCECurriculum() {
        return {
            "1": {
                coreSubjects: ["Engineering Drawing", "Surveying Basics", "Building Materials", "Construction Techniques"],
                advancedTopics: []
            },
            "2": {
                coreSubjects: ["Structural Analysis", "Building Design", "Geotechnical Engineering", "Hydraulics"],
                advancedTopics: []
            },
            "3": {
                coreSubjects: ["Advanced Design", "Highway Engineering", "Water Resources", "Project Planning"],
                advancedTopics: []
            },
            "4": {
                coreSubjects: ["Infrastructure Projects", "Environmental Engineering", "Smart Cities", "Capstone"],
                advancedTopics: []
            }
        };
    }

    buildCommerceCurriculum() {
        return {
            "1": {
                coreSubjects: ["Accounting Basics", "Economics", "Business Law", "Management Principles"],
                advancedTopics: []
            },
            "2": {
                coreSubjects: ["Financial Accounting", "Corporate Law", "Business Analytics", "Taxation"],
                advancedTopics: []
            },
            "3": {
                coreSubjects: ["Auditing", "Investment Banking", "Strategic Management", "Financial Planning"],
                advancedTopics: []
            },
            "4": {
                coreSubjects: ["Advanced Finance", "International Business", "Risk Management", "Internship"],
                advancedTopics: []
            }
        };
    }

    // ============= RECOMMENDATION GENERATORS =============

    getAdvancedTopics(branch, year) {
        const topics = {
            "Computer Science": [
                { name: "Advanced Algorithms & Complexity Analysis", level: "Advanced", duration: "8 weeks" },
                { name: "Distributed Systems Architecture", level: "Advanced", duration: "10 weeks" },
                { name: "System Design & Scalability", level: "Advanced", duration: "12 weeks" },
                { name: "Machine Learning & AI", level: "Advanced", duration: "12 weeks" },
                { name: "Blockchain & Cryptography", level: "Advanced", duration: "10 weeks" }
            ],
            "Information Technology": [
                { name: "Cloud-Native Architecture", level: "Advanced", duration: "8 weeks" },
                { name: "Microservices & Containerization", level: "Advanced", duration: "8 weeks" },
                { name: "Full-Stack Advanced Patterns", level: "Advanced", duration: "10 weeks" },
                { name: "Security & Compliance", level: "Advanced", duration: "8 weeks" },
                { name: "Big Data Technologies", level: "Advanced", duration: "10 weeks" }
            ]
        };
        return topics[branch] || topics["Computer Science"];
    }

    getAdvancedFrameworks(branch) {
        const frameworks = {
            "Computer Science": [
                { name: "Go/Rust", category: "Backend", use: "High-performance systems" },
                { name: "Apache Kafka", category: "Streaming", use: "Real-time data processing" },
                { name: "Kubernetes", category: "Orchestration", use: "Container management" },
                { name: "TensorFlow/PyTorch", category: "ML", use: "Deep learning projects" },
                { name: "GraphQL", category: "API", use: "Modern API design" }
            ],
            "Information Technology": [
                { name: "AWS/Azure/GCP", category: "Cloud", use: "Enterprise cloud solutions" },
                { name: "Docker & Kubernetes", category: "Deployment", use: "Containerized applications" },
                { name: "React/Vue.js Advanced", category: "Frontend", use: "Enterprise UIs" },
                { name: "Spring Boot Enterprise", category: "Backend", use: "Large-scale applications" },
                { name: "Elasticsearch", category: "Search", use: "Advanced search features" }
            ]
        };
        return frameworks[branch] || frameworks["Computer Science"];
    }

    getSystemDesignTopics(branch) {
        return [
            { topic: "Designing Scalable Systems", subtopics: ["Load balancing", "Caching", "Database sharding"] },
            { topic: "Microservices Architecture", subtopics: ["Service discovery", "Event-driven design", "API gateways"] },
            { topic: "Data Storage & Retrieval", subtopics: ["NoSQL design", "Data consistency", "Indexing strategies"] },
            { topic: "System Resilience", subtopics: ["Fault tolerance", "Circuit breakers", "Monitoring"] }
        ];
    }

    getTopTierInternships(branch, year) {
        return [
            { company: "Google", role: "Software Engineering Intern", focus: "Algorithms & System Design", duration: "3 months" },
            { company: "Microsoft", role: "SDE Intern", focus: "Cloud & AI", duration: "3 months" },
            { company: "Amazon", role: "Backend Intern", focus: "Distributed Systems", duration: "3 months" },
            { company: "Meta", role: "Software Engineer Intern", focus: "Full-Stack", duration: "3 months" },
            { company: "Startup (Series B+)", role: "Lead Developer", focus: "Hands-on Leadership", duration: "3 months" }
        ];
    }

    getSpecializations(branch) {
        return [
            { name: "AI/Machine Learning", skills: ["Python", "TensorFlow", "NLP", "Computer Vision"], careerPath: "ML Engineer" },
            { name: "Cloud Architecture", skills: ["AWS", "Kubernetes", "Terraform", "DevOps"], careerPath: "Cloud Architect" },
            { name: "System Design", skills: ["Distributed Systems", "Database Design", "Scalability"], careerPath: "Solution Architect" },
            { name: "Full-Stack Development", skills: ["Frontend", "Backend", "Databases", "DevOps"], careerPath: "Full-Stack Engineer" }
        ];
    }

    getPracticalProjects(branch, year) {
        const projects = {
            "Computer Science": [
                { name: "Weather App with API Integration", stack: ["REST API", "Frontend Framework"], duration: "2 weeks", skills: ["API calls", "UI/UX"] },
                { name: "Chat Application", stack: ["WebSockets", "Databases"], duration: "3 weeks", skills: ["Real-time", "Database design"] },
                { name: "Blog Platform", stack: ["Full Stack"], duration: "4 weeks", skills: ["CRUD", "Authentication"] }
            ],
            "Information Technology": [
                { name: "E-commerce Website", stack: ["MERN/Django"], duration: "4 weeks", skills: ["Full-stack", "Payments"] },
                { name: "Real-time Dashboard", stack: ["React", "WebSockets"], duration: "3 weeks", skills: ["Data visualization"] },
                { name: "Multi-tenant SaaS App", stack: ["Cloud", "Microservices"], duration: "5 weeks", skills: ["Scalability"] }
            ]
        };
        return projects[branch] || projects["Computer Science"];
    }

    getResumeProjects(branch, year) {
        return [
            { name: "GitHub-hosted Open Source Contribution", impact: "Shows collaboration skills" },
            { name: "Published Technical Blog/Article", impact: "Demonstrates communication" },
            { name: "Deployed Full-Stack Application", impact: "Shows deployment knowledge" },
            { name: "Performance Optimization Project", impact: "Shows optimization expertise" }
        ];
    }

    getStrategicInternships(branch, year) {
        const yearNum = parseInt(year.split("st|nd|rd|th")[0]);
        if (yearNum <= 2) {
            return [
                { company: "Startups (Series A)", role: "Developer Intern", focus: "Learn fast, full-stack exposure", duration: "2-3 months" },
                { name: "Research Internship", focus: "Build core skills", duration: "2 months" }
            ];
        } else {
            return [
                { company: "Mid-size Companies", role: "SDE Intern", focus: "Real product development", duration: "3 months" },
                { company: "Established Tech Companies", role: "Intern", focus: "Industry practices", duration: "3 months" }
            ];
        }
    }
}

// Export as global singleton
const roadmapEngine = new RoadmapEngine();
