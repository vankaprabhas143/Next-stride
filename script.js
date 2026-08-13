// Application State & Navigation

let studentProfile = {
    name: 'Student',
    department: 'Computer Science',
    skills: ['Python', 'Mathematics', 'Data Analysis'],
    recommendedRole: 'Data Scientist / AI Engineer',
    location: 'Bangalore'
};

// Store current skill courses for opening videos
let currentSkillCourses = {
    'skill-1': [],
    'skill-2': [],
    'skill-3': []
};

function showPage(pageId) {
    const pages = ['landing', 'internships', 'student', 'faculty'];

    pages.forEach((page) => {
        const element = document.getElementById('page-' + page);
        if (element) {
            element.classList.add('hidden');
        }
    });

    const targetPage = document.getElementById('page-' + pageId);
    if (targetPage) {
        targetPage.classList.remove('hidden');
    }
}

function showLoginModal() {
    const loginModal = document.getElementById('login-modal');
    if (loginModal) {
        loginModal.classList.remove('hidden');
    }
}

function closeLoginModal() {
    const loginModal = document.getElementById('login-modal');
    if (loginModal) {
        loginModal.classList.add('hidden');
    }
}

window.addEventListener('DOMContentLoaded', () => {
    showLoginModal();
});



function getInternshipSearchData() {
    return {
        role: document.getElementById('internship-role').value.trim() || 'Data Science',
        skills: document.getElementById('internship-skills').value.trim() || 'Python',
        location: document.getElementById('internship-location').value.trim() || 'Bangalore',
        mode: document.getElementById('internship-mode').value,
        experience: document.getElementById('internship-experience').value
    };
}

function getDepartmentProfile(department) {
    const dept = (department || '').toLowerCase();

    const departmentMap = {
        'computer science': {
            role: 'Data Scientist / AI Engineer',
            summary: 'Match score based on programming, data, and analytical coursework',
            skills: ['Python', 'Machine Learning', 'SQL', 'Data Analysis'],
            gapSkills: [
                { label: 'Machine Learning (Scikit-Learn)', type: 'ml-course', buttonText: 'Start Micro-Course' },
                { label: 'SQL & Cloud Databases', type: 'sql-project', buttonText: 'View Project' }
            ],
            readinessWeight: 0.82
        },
        'information technology': {
            role: 'Full Stack Developer',
            summary: 'Match score based on web development and system design skills',
            skills: ['JavaScript', 'HTML', 'CSS', 'React'],
            gapSkills: [
                { label: 'React & Frontend Design', type: 'react-course', buttonText: 'Start Micro-Course' },
                { label: 'REST API & Database Integration', type: 'api-project', buttonText: 'View Project' }
            ],
            readinessWeight: 0.76
        },
        'mechanical': {
            role: 'Design / Manufacturing Engineer',
            summary: 'Match score based on CAD, simulation, and product design coursework',
            skills: ['CAD', 'Thermodynamics', 'SolidWorks', 'Design'],
            gapSkills: [
                { label: 'AutoCAD & SolidWorks', type: 'cad-course', buttonText: 'Start Micro-Course' },
                { label: 'Product Design Portfolio Project', type: 'design-project', buttonText: 'View Project' }
            ],
            readinessWeight: 0.7
        },
        'civil': {
            role: 'Civil Engineer / Site Engineer',
            summary: 'Match score based on construction planning and structural analysis',
            skills: ['Surveying', 'Structural Analysis', 'AutoCAD', 'Planning'],
            gapSkills: [
                { label: 'Structural Design Fundamentals', type: 'civil-course', buttonText: 'Start Micro-Course' },
                { label: 'Smart City Infrastructure Project', type: 'civil-project', buttonText: 'View Project' }
            ],
            readinessWeight: 0.68
        },
        'electronics': {
            role: 'Embedded Systems Engineer',
            summary: 'Match score based on circuit design and embedded electronics knowledge',
            skills: ['Circuit Design', 'Embedded C', 'IoT', 'Microcontrollers'],
            gapSkills: [
                { label: 'Embedded C & Microcontrollers', type: 'embedded-course', buttonText: 'Start Micro-Course' },
                { label: 'IoT Sensor Dashboard Project', type: 'iot-project', buttonText: 'View Project' }
            ],
            readinessWeight: 0.72
        },
        'commerce': {
            role: 'Business Analyst / Digital Marketing Analyst',
            summary: 'Match score based on business insight and analytics ability',
            skills: ['Excel', 'Marketing', 'Analytics', 'Strategy'],
            gapSkills: [
                { label: 'Digital Marketing Fundamentals', type: 'marketing-course', buttonText: 'Start Micro-Course' },
                { label: 'Sales Analytics Case Study', type: 'marketing-project', buttonText: 'View Project' }
            ],
            readinessWeight: 0.74
        }
    };

    return departmentMap[dept] || {
        role: 'Career Analyst / Industry Specialist',
        summary: 'Match score based on coursework and career readiness',
        skills: ['Problem Solving', 'Communication', 'Research', 'Presentation'],
        gapSkills: [
            { label: 'Career Skills & Industry Readiness', type: 'career-course', buttonText: 'Start Micro-Course' },
            { label: 'Portfolio Building Project', type: 'portfolio-project', buttonText: 'View Project' }
        ],
        readinessWeight: 0.7
    };
}

function getYearSpecificSkills(department, year) {
    const baseProfile = getDepartmentProfile(department);
    const yearMap = {
        '1st Year': {
            skillBoost: ['Foundations', 'Basics', 'Problem Solving'],
            roadmap: ['Core subjects mastery', 'Learn fundamentals in your field', 'Build a basic mini project']
        },
        '2nd Year': {
            skillBoost: ['Data Structures', 'Core Programming', 'Project Basics'],
            roadmap: ['Strengthen fundamentals', 'Complete one applied project', 'Explore internships and networking']
        },
        '3rd Year': {
            skillBoost: ['Advanced Tools', 'Industry Tools', 'Portfolio Projects'],
            roadmap: ['Focus on skill gap areas', 'Build internship-ready projects', 'Prepare resume and interview skills']
        },
        '4th Year': {
            skillBoost: ['Placement Readiness', 'Interview Prep', 'Industry Simulation'],
            roadmap: ['Final placement prep', 'Apply to internships and jobs', 'Practice technical and HR interviews']
        }
    };

    const selectedYear = yearMap[year] || yearMap['1st Year'];
    return {
        ...baseProfile,
        yearSkills: [...baseProfile.skills, ...selectedYear.skillBoost],
        roadmap: selectedYear.roadmap
    };
}

function calculateReadinessScore(profile, skillList) {
    const skillSet = new Set(skillList.map(skill => skill.toLowerCase().trim()));
    const requiredSkills = profile.skills.map(skill => skill.toLowerCase());
    const matchingCount = requiredSkills.filter(skill => skillSet.has(skill)).length;

    const base = profile.readinessWeight || 0.7;
    const coefficient = Math.max(0.5, Math.min(1, matchingCount / Math.max(requiredSkills.length, 1)));
    const industryAdjustment = 0.12;

    const score = Math.min(98, Math.max(48, Math.round((base * 100) + (coefficient * 15) + industryAdjustment * 100 - 12)));
    return score;
}

function buildQueryString(value) {
    return encodeURIComponent(value.replace(/\s+/g, ' ').trim());
}

function updateStudentProfile(name, department, skills, year) {
    const profile = getYearSpecificSkills(department, year || '1st Year');
    const skillList = Array.isArray(skills) ? skills.filter(Boolean) : (skills || '').split(',').map(item => item.trim()).filter(Boolean);

    studentProfile = {
        name: name || 'Student',
        department: department || 'Computer Science',
        skills: skillList.length ? skillList : profile.skills,
        recommendedRole: profile.role,
        location: 'Bangalore',
        year: year || '1st Year'
    };

    const readinessScore = calculateReadinessScore(profile, studentProfile.skills);
    document.getElementById('recommended-role-title').innerText = profile.role;
    document.getElementById('recommended-role-subtitle').innerText = `${profile.summary} • ${studentProfile.year}`;
    document.getElementById('skill-gap-role').innerText = profile.role.split('/')[0].trim();
    document.getElementById('recommended-role-score').innerText = `${readinessScore}%`;

    const skillsContainer = document.getElementById('student-skills-tags');
    skillsContainer.innerHTML = '';
    studentProfile.skills.forEach((skill) => {
        const span = document.createElement('span');
        span.className = "bg-indigo-100 text-indigo-700 px-2 py-1 rounded text-xs font-semibold";
        span.innerText = skill;
        skillsContainer.appendChild(span);
    });

    const gapList = document.getElementById('skill-gap-list');
    gapList.innerHTML = '';
    profile.gapSkills.forEach((skill) => {
        const row = document.createElement('div');
        row.className = 'flex justify-between items-center text-sm p-3 bg-slate-50 rounded-lg';
        row.innerHTML = `
            <span>${skill.label}</span>
            <button onclick="openLearningResource('${skill.type}')" class="bg-indigo-600 text-white text-xs px-3 py-1.5 rounded hover:bg-indigo-700">${skill.buttonText}</button>
        `;
        gapList.appendChild(row);
    });

    renderYearRoadmap(profile);
    renderMatchmaking(profile, studentProfile.skills);
}

function renderYearRoadmap(profile) {
    const currentYear = studentProfile.year || '1st Year';
    
    // Skill to Course mapping (YouTube search queries)
    const skillCourseMap = {
        'DSA Basics': 'data structures algorithms basics',
        'Object Oriented Programming': 'OOP object oriented programming tutorial',
        'Database Fundamentals': 'database fundamentals SQL tutorial',
        'Linux Basics': 'linux operating system tutorial for beginners',
        'Git & Version Control': 'git version control tutorial github',
        'Problem Solving': 'problem solving programming algorithms',
        'Web Basics (HTML/CSS)': 'HTML CSS tutorial web development',
        'First Mini Project': 'beginner programming mini project',
        'Code Documentation': 'code documentation best practices',
        'Data Structures Advanced': 'advanced data structures algorithms',
        'Design Patterns': 'design patterns software development',
        'System Design': 'system design interview preparation',
        'Database Design': 'database design normalization tutorial',
        'APIs & Networking': 'REST API networking tutorial',
        'Cloud Basics': 'cloud computing AWS Azure basics',
        'Full Stack Project': 'full stack web development project',
        'Technical Writing': 'technical writing documentation',
        'Collaboration Skills': 'team collaboration software development',
        'Specialized Frameworks': 'React Vue Angular framework tutorial',
        'Advanced System Design': 'advanced system design scalable architecture',
        'Microservices': 'microservices architecture tutorial',
        'Industry Tools & Libraries': 'industry tools npm webpack build tools',
        'CI/CD Pipelines': 'continuous integration deployment CI/CD pipeline',
        'Performance Optimization': 'web performance optimization tutorial',
        'Portfolio Project (GitHub)': 'portfolio project github showcase',
        'Interview Preparation': 'technical interview preparation',
        'Internship Readiness': 'internship preparation tips',
        'Advanced Tech Stack': 'advanced full stack technology stack',
        'Leadership & Mentoring': 'leadership skills mentoring training',
        'Production Systems': 'production deployment scaling systems',
        'Interview Practice': 'mock interview technical questions',
        'Placement Preparation': 'campus placement preparation',
        'Job Application Strategy': 'job application resume strategy',
        'Final Capstone Project': 'capstone project portfolio',
        'Soft Skills Training': 'soft skills communication training',
        'Salary Negotiation': 'salary negotiation career growth'
    };

    const yearSkillMap = {
        '1st Year': {
            skill1: ['DSA Basics', 'Object Oriented Programming', 'Database Fundamentals'],
            skill2: ['Linux Basics', 'Git & Version Control', 'Problem Solving'],
            skill3: ['Web Basics (HTML/CSS)', 'First Mini Project', 'Code Documentation']
        },
        '2nd Year': {
            skill1: ['Data Structures Advanced', 'Design Patterns', 'System Design'],
            skill2: ['Database Design', 'APIs & Networking', 'Cloud Basics'],
            skill3: ['Full Stack Project', 'Technical Writing', 'Collaboration Skills']
        },
        '3rd Year': {
            skill1: ['Specialized Frameworks', 'Advanced System Design', 'Microservices'],
            skill2: ['Industry Tools & Libraries', 'CI/CD Pipelines', 'Performance Optimization'],
            skill3: ['Portfolio Project (GitHub)', 'Interview Preparation', 'Internship Readiness']
        },
        '4th Year': {
            skill1: ['Advanced Tech Stack', 'Leadership & Mentoring', 'Production Systems'],
            skill2: ['Interview Practice', 'Placement Preparation', 'Job Application Strategy'],
            skill3: ['Final Capstone Project', 'Soft Skills Training', 'Salary Negotiation']
        }
    };

    const yearSkills = yearSkillMap[currentYear] || yearSkillMap['1st Year'];

    // Store courses for each skill
    currentSkillCourses['skill-1'] = yearSkills.skill1.map(s => skillCourseMap[s] || s);
    currentSkillCourses['skill-2'] = yearSkills.skill2.map(s => skillCourseMap[s] || s);
    currentSkillCourses['skill-3'] = yearSkills.skill3.map(s => skillCourseMap[s] || s);

    // Update skill 1
    document.getElementById('skill-1-title').innerText = `Year ${currentYear}: Core Technical Skills`;
    const skill1Tags = document.getElementById('skill-1-tags');
    skill1Tags.innerHTML = yearSkills.skill1.map(skill => 
        `<span class="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded font-semibold">${skill}</span>`
    ).join('');

    // Update skill 2
    document.getElementById('skill-2-title').innerText = `Year ${currentYear}: Applied Learning`;
    const skill2Tags = document.getElementById('skill-2-tags');
    skill2Tags.innerHTML = yearSkills.skill2.map(skill => 
        `<span class="bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded font-semibold">${skill}</span>`
    ).join('');

    // Update skill 3
    document.getElementById('skill-3-title').innerText = `Year ${currentYear}: Readiness`;
    const skill3Tags = document.getElementById('skill-3-tags');
    skill3Tags.innerHTML = yearSkills.skill3.map(skill => 
        `<span class="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded font-semibold">${skill}</span>`
    ).join('');
}

function openSkillCourse(skillId) {
    const courses = currentSkillCourses[skillId] || [];
    if (courses.length === 0) return;
    
    // Search YouTube for the first skill in the category
    const query = courses[0];
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

function renderMatchmaking(profile, skillList) {
    const suggestions = {
        'computer science': [
            { title: 'Data Analyst Micro-Internship', info: 'Local Tech NGO • 4 Weeks Remote', role: 'Data Analyst', keywords: 'Python SQL dashboard analysis', buttonLabel: 'Apply with Career Profile' },
            { title: 'AI Chatbot Project', info: 'AI Startup • 6 Weeks Remote', role: 'AI Engineer', keywords: 'Python NLP chatbot project', buttonLabel: 'Apply with Career Profile' },
            { title: 'ML Model Deployment Internship', info: 'Cloud Startup • Hybrid', role: 'Machine Learning Engineer', keywords: 'scikit-learn deployment pipeline', buttonLabel: 'Apply with Career Profile' }
        ],
        'information technology': [
            { title: 'Frontend Developer Internship', info: 'Product Company • Remote', role: 'Frontend Developer', keywords: 'HTML CSS JavaScript React UI', buttonLabel: 'Apply with Career Profile' },
            { title: 'API Integration Project', info: 'Startup • 4 Weeks', role: 'Full Stack Engineer', keywords: 'REST API integration dashboard', buttonLabel: 'Apply with Career Profile' },
            { title: 'Web App Internship', info: 'EdTech Company • Hybrid', role: 'Web Developer', keywords: 'React NodeJS portal development', buttonLabel: 'Apply with Career Profile' }
        ],
        'mechanical': [
            { title: 'CAD Design Internship', info: 'Manufacturing Firm • On-site', role: 'Design Engineer', keywords: 'SolidWorks CAD product design', buttonLabel: 'Apply with Career Profile' },
            { title: 'Automation Prototype Project', info: 'Industrial Lab • 5 Weeks', role: 'Mechanical Engineer', keywords: 'prototype design automation systems', buttonLabel: 'Apply with Career Profile' },
            { title: 'Product Design Internship', info: 'Product Startup • Hybrid', role: 'Mechanical Design Engineer', keywords: 'product design 3D modeling', buttonLabel: 'Apply with Career Profile' }
        ],
        'civil': [
            { title: 'Site Engineer Internship', info: 'Construction Company • On-site', role: 'Site Engineer', keywords: 'construction planning site supervision', buttonLabel: 'Apply with Career Profile' },
            { title: 'Smart Infrastructure Project', info: 'Urban Planning Firm • Hybrid', role: 'Civil Engineer', keywords: 'smart city infrastructure project', buttonLabel: 'Apply with Career Profile' },
            { title: 'Structural Design Internship', info: 'Engineering Consultant • Remote', role: 'Structural Engineer', keywords: 'structural design analysis project', buttonLabel: 'Apply with Career Profile' }
        ],
        'electronics': [
            { title: 'Embedded Systems Internship', info: 'IoT Company • Hybrid', role: 'Embedded Engineer', keywords: 'embedded C microcontroller firmware', buttonLabel: 'Apply with Career Profile' },
            { title: 'IoT Sensor Project', info: 'Electronics Startup • Remote', role: 'IoT Engineer', keywords: 'IoT sensors dashboard microcontroller', buttonLabel: 'Apply with Career Profile' },
            { title: 'Circuit Design Internship', info: 'Hardware Lab • On-site', role: 'Electronics Engineer', keywords: 'circuit board design testing', buttonLabel: 'Apply with Career Profile' }
        ],
        'commerce': [
            { title: 'Business Analyst Internship', info: 'Consulting Firm • Remote', role: 'Business Analyst', keywords: 'Excel analytics market research', buttonLabel: 'Apply with Career Profile' },
            { title: 'Digital Marketing Project', info: 'Marketing Agency • Remote', role: 'Marketing Analyst', keywords: 'digital marketing campaign analytics', buttonLabel: 'Apply with Career Profile' },
            { title: 'Sales Analytics Internship', info: 'Fintech Startup • Hybrid', role: 'Analyst', keywords: 'sales reports dashboard strategy', buttonLabel: 'Apply with Career Profile' }
        ]
    };

    const departmentKey = (studentProfile.department || '').toLowerCase();
    const list = suggestions[departmentKey] || suggestions['computer science'];
    const container = document.getElementById('matchmaking-list');
    container.innerHTML = '';

    list.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'border border-slate-200 p-4 rounded-xl hover:border-indigo-300 transition';
        card.innerHTML = `
            <div class="flex justify-between items-start">
                <div>
                    <h4 class="font-bold text-sm">${item.title}</h4>
                    <span class="text-xs text-slate-500">${item.info}</span>
                </div>
                <span class="bg-indigo-50 text-indigo-600 text-xs px-2 py-1 rounded font-bold">Matches Skills</span>
            </div>
            <button onclick="applySuggestedOpportunity('${item.title}', '${item.role}', '${item.keywords}', 'Remote')" class="mt-3 w-full bg-slate-900 text-white text-xs py-2 rounded-lg hover:bg-slate-800">${item.buttonLabel}</button>
        `;
        container.appendChild(card);
    });
}

function applySuggestedOpportunity(title, role, keywords, mode = 'Remote') {
    const profileSkills = studentProfile.skills.length ? studentProfile.skills.join(', ') : keywords;
    const query = `${role} ${keywords} ${profileSkills} ${studentProfile.location} ${mode}`;
    const url = `https://www.linkedin.com/jobs/search/?keywords=${buildQueryString(query)}&location=${buildQueryString(studentProfile.location)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    console.log('Opening opportunity:', title, 'URL:', url);
}

function openPublicPortal(platform) {
    const data = getInternshipSearchData();
    const query = `${data.role} ${data.skills}`;
    const city = data.location;
    let url = '';

    switch (platform) {
        case 'linkedin':
            url = `https://www.linkedin.com/jobs/search/?keywords=${buildQueryString(query)}&location=${buildQueryString(city)}`;
            break;
        case 'internshala':
            url = `https://internshala.com/internships/${buildQueryString(data.role)}-internship`; 
            break;
        case 'indeed':
            url = `https://in.indeed.com/jobs?q=${buildQueryString(query)}&l=${buildQueryString(city)}`;
            break;
        case 'glassdoor':
            url = `https://www.glassdoor.co.in/Job/jobs.htm?k=${buildQueryString(query)}`;
            break;
        case 'naukri':
            url = `https://www.naukri.com/${buildQueryString(data.role)}-jobs`;
            break;
        default:
            url = `https://www.google.com/search?q=${buildQueryString(query + ' jobs ' + city)}`;
    }

    window.open(url, '_blank', 'noopener,noreferrer');
}

function launchGenericJobSearch() {
    const data = getInternshipSearchData();
    const query = `${data.role} ${data.skills} ${data.location} ${data.mode}`;
    const url = `https://www.google.com/search?q=${buildQueryString(query + ' jobs')}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

function openLearningResource(type) {
    const resources = {
        'ml-course': 'https://www.youtube.com/results?search_query=machine+learning+course+python+scikit+learn',
        'sql-project': 'https://github.com/search?q=sql+database+project+portfolio+python&type=repositories',
        'react-course': 'https://www.youtube.com/results?search_query=react+js+full+course+for+beginners',
        'api-project': 'https://github.com/search?q=rest+api+project+github+node+express&type=repositories',
        'cad-course': 'https://www.youtube.com/results?search_query=solidworks+for+beginners+tutorial',
        'design-project': 'https://github.com/search?q=product+design+portfolio+project+cad&type=repositories',
        'civil-course': 'https://www.youtube.com/results?search_query=civil+engineering+structural+design+tutorial',
        'civil-project': 'https://github.com/search?q=civil+engineering+project+portfolio&type=repositories',
        'embedded-course': 'https://www.youtube.com/results?search_query=embedded+c+microcontroller+course+for+beginners',
        'iot-project': 'https://github.com/search?q=iot+sensor+dashboard+project+arduino&type=repositories',
        'marketing-course': 'https://www.youtube.com/results?search_query=digital+marketing+fundamentals+course',
        'marketing-project': 'https://github.com/search?q=sales+analytics+project+portfolio&type=repositories',
        'career-course': 'https://www.youtube.com/results?search_query=career+readiness+skills+for+students',
        'portfolio-project': 'https://github.com/search?q=portfolio+project+github+student&type=repositories'
    };

    const url = resources[type];
    if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
    }
}

/**
 * Show recommendations based on current form inputs
 * Integrated with recommendation engine (does not modify existing code)
 */
function showRecommendationPreview() {
    // Get form values
    const name = document.getElementById('student-name').value.trim() || 'Student';
    const dept = document.getElementById('student-dept').value.trim() || 'Computer Science';
    const year = document.getElementById('student-year').value.trim() || '1st Year';
    const skills = document.getElementById('student-skills').value.trim() || '';

    // Validate inputs
    if (!name || !dept || !year) {
        alert('Please fill in Name, Department, and Academic Year');
        return;
    }

    // Prepare data for engine
    const studentData = {
        name: name,
        department: dept,
        year: year,
        knownSubjects: skills
    };

    // Show recommendations (uses isolated recommendation UI)
    if (typeof recommendationUI !== 'undefined' && recommendationUI) {
        recommendationUI.showRecommendations(studentData);
    } else {
        alert('Recommendation engine not loaded. Please refresh the page.');
    }
}

function handleInternshipSearch(e) {
    e.preventDefault();
    const data = getInternshipSearchData();
    const summary = document.getElementById('internship-summary');
    summary.innerHTML = `Showing internship and job options for <strong>${data.role}</strong> with <strong>${data.skills}</strong> in <strong>${data.location}</strong> (${data.mode}, ${data.experience}). Open one of the public portals below to apply.`;

    const primaryUrl = `https://www.linkedin.com/jobs/search/?keywords=${buildQueryString(`${data.role} ${data.skills}`)}&location=${buildQueryString(data.location)}`;
    window.open(primaryUrl, '_blank', 'noopener,noreferrer');
}

function handleLogin(e) {
    e.preventDefault();
    closeLoginModal();

    const username = document.getElementById('student-name').value.trim();
    const password = document.getElementById('student-dept').value.trim();
    const dept = document.getElementById('student-dept') ? 'Computer Science' : 'Computer Science';
    const year = document.getElementById('student-year') ? document.getElementById('student-year').value : '1st Year';
    const skills = (document.getElementById('student-skills') && document.getElementById('student-skills').value)
        ? document.getElementById('student-skills').value.split(',')
        : ['Python', 'Mathematics', 'Data Analysis'];

    updateStudentProfile(username || 'Student', dept, skills, year);

    const studentNameDisplay = document.getElementById('student-name-display');
    const studentMetaDisplay = document.getElementById('student-meta-display');

    if (studentNameDisplay) {
        studentNameDisplay.innerText = username || 'Student';
    }

    if (studentMetaDisplay) {
        studentMetaDisplay.innerText = `${dept} • ${year}`;
    }

    showPage('student');

    // Update navbar actions to show Logout button
    const navActions = document.getElementById('nav-actions');
    if (navActions) {
        navActions.innerHTML = `
            <button onclick="location.reload()" class="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-semibold transition">
                <i class="fa-solid fa-power-off mr-1"></i> Logout
            </button>
        `;
    }

    if (password) {
        console.log('Login submitted for:', username);
    }
}