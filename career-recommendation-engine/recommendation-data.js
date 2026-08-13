(function (global) {
  const branchProfiles = {
    'computer science': {
      '1st Year': {
        missingTopics: ['Data Structures', 'Operating Systems Basics', 'DBMS Fundamentals', 'Computer Networks Basics'],
        industrySkills: ['Python', 'C++ or Java', 'Git', 'SQL', 'Linux Basics'],
        projectIdeas: ['Library Management System', 'Student Portfolio Website', 'To-Do App with Database'],
        focus: 'Build strong fundamentals in programming, data structures, and databases.'
      },
      '2nd Year': {
        missingTopics: ['Object-Oriented Programming', 'Algorithms', 'DBMS', 'Computer Organization'],
        industrySkills: ['DSA', 'JavaScript or Python', 'REST APIs', 'GitHub', 'SQL'],
        projectIdeas: ['Expense Tracker API', 'College Event Portal', 'Mini E-Commerce Backend'],
        focus: 'Apply fundamentals to real-world development and practical problem solving.'
      },
      '3rd Year': {
        missingTopics: ['System Design Basics', 'Distributed Systems', 'Cloud Fundamentals', 'Software Engineering'],
        industrySkills: ['React or Node.js', 'Docker Basics', 'AWS Fundamentals', 'Microservices', 'Testing'],
        projectIdeas: ['AI Resume Screening Dashboard', 'Campus Placement Portal', 'Smart Learning Tracker'],
        focus: 'Transition from academic learning to internship-ready and job-ready production skills.'
      }
    },
    'information technology': {
      '1st Year': {
        missingTopics: ['Programming Fundamentals', 'Web Basics', 'Networking Basics', 'Database Basics'],
        industrySkills: ['HTML', 'CSS', 'JavaScript', 'Git', 'SQL'],
        projectIdeas: ['Personal Portfolio', 'Simple CMS', 'Student Directory App'],
        focus: 'Strengthen web basics and basic IT systems knowledge.'
      },
      '2nd Year': {
        missingTopics: ['Web Development', 'DBMS', 'Software Testing', 'OS Concepts'],
        industrySkills: ['React', 'Node.js', 'REST API', 'Database Design', 'Testing Tools'],
        projectIdeas: ['Task Management App', 'College Club Portal', 'Inventory Dashboard'],
        focus: 'Focus on web app development and database-driven product building.'
      },
      '3rd Year': {
        missingTopics: ['Cloud Platforms', 'Security Basics', 'System Design', 'DevOps Intro'],
        industrySkills: ['AWS', 'CI/CD', 'Docker', 'API Security', 'Deployment'],
        projectIdeas: ['Cloud-Based Attendance System', 'Job Portal Dashboard', 'AI Homework Helper'],
        focus: 'Prepare for internships and production environments with cloud and deployment skills.'
      }
    },
    'electronics': {
      '1st Year': {
        missingTopics: ['Circuit Theory', 'Signals', 'Digital Electronics', 'Basic Programming'],
        industrySkills: ['Embedded C', 'MATLAB', 'Multisim', 'PCB Basics'],
        projectIdeas: ['Smart LED Circuit', 'Digital Dice Circuit', 'Temperature Monitor'],
        focus: 'Build core electronics fundamentals and practical circuit thinking.'
      },
      '2nd Year': {
        missingTopics: ['Microcontrollers', 'Analog Circuits', 'Control Systems', 'Sensors'],
        industrySkills: ['Arduino', 'ESP32', 'IoT Basics', 'C Programming', 'Simulation Tools'],
        projectIdeas: ['Smart Agriculture Sensor', 'Home Automation Circuit', 'Gesture-Controlled Device'],
        focus: 'Connect academic electronics to hands-on hardware and IoT projects.'
      },
      '3rd Year': {
        missingTopics: ['Embedded Systems', 'VLSI Basics', 'Signal Processing', 'Power Electronics'],
        industrySkills: ['Embedded Linux', 'PCB Design', 'IoT Integration', 'MATLAB', 'C/C++'],
        projectIdeas: ['Smart Parking System', 'IoT-Based Health Monitor', 'Automation Controller'],
        focus: 'Prepare for hardware internships and system-level engineering work.'
      }
    },
    'mechanical': {
      '1st Year': {
        missingTopics: ['Engineering Graphics', 'Thermodynamics Basics', 'Material Science', 'CAD Basics'],
        industrySkills: ['AutoCAD', 'SolidWorks', 'Design Thinking', 'Manufacturing Basics'],
        projectIdeas: ['Mini Gear Mechanism', 'Simple Machine Model', 'Design Portfolio Sheet'],
        focus: 'Build visual, design, and manufacturing fundamentals.'
      },
      '2nd Year': {
        missingTopics: ['Fluid Mechanics', 'Manufacturing Processes', 'Machine Design', 'Thermal Engineering'],
        industrySkills: ['SolidWorks', 'CATIA', 'Simulation', 'FMEA Basics'],
        projectIdeas: ['Solar Water Heater Model', 'Mini Conveyor System', 'Eco-Friendly Product Design'],
        focus: 'Combine theory with design and manufacturing simulations.'
      },
      '3rd Year': {
        missingTopics: ['Finite Element Analysis', 'Advanced CAD', 'Production Planning', 'Robotics Basics'],
        industrySkills: ['SolidWorks Simulation', 'AutoCAD Advanced', 'CAM', 'Industrial Design'],
        projectIdeas: ['Smart Manufacturing Prototype', 'Robotic Arm Model', 'Design Optimization Case Study'],
        focus: 'Prepare for placement-focused product and process roles.'
      }
    },
    'civil': {
      '1st Year': {
        missingTopics: ['Engineering Drawing', 'Surveying Basics', 'Structures Basics', 'Construction Materials'],
        industrySkills: ['AutoCAD', 'Survey Tools', 'Project Planning', 'Building Materials'],
        projectIdeas: ['Mini House Plan', 'Road Design Sketch', 'Construction Material Comparison'],
        focus: 'Develop visualization, planning, and field understanding.'
      },
      '2nd Year': {
        missingTopics: ['Structural Analysis', 'Concrete Technology', 'Hydraulics', 'Transportation Basics'],
        industrySkills: ['AutoCAD', 'Estimation', 'Site Planning', 'Surveying Software'],
        projectIdeas: ['Small Residential Layout', 'Drainage System Design', 'Bridge Model Project'],
        focus: 'Translate academic learning into site and design exposure.'
      },
      '3rd Year': {
        missingTopics: ['Structural Design', 'Highway Engineering', 'Project Management', 'Estimation & Costing'],
        industrySkills: ['Sustainable Design', 'Project Scheduling', 'AutoCAD', 'Construction Management'],
        projectIdeas: ['Smart City Mini Project', 'Water Management Plan', 'Building Cost Estimation Dashboard'],
        focus: 'Prepare for construction and planning internship roles.'
      }
    },
    default: {
      '1st Year': {
        missingTopics: ['Fundamental Programming', 'Communication Skills', 'Problem Solving Basics', 'Career Readiness'],
        industrySkills: ['Excel', 'Presentation Skills', 'Research Skills', 'Basic Analytics'],
        projectIdeas: ['Career Reflection Portfolio', 'Simple Data Dashboard', 'Skill Gap Analysis Mini Project'],
        focus: 'Start with foundational academic and professional readiness.'
      },
      '2nd Year': {
        missingTopics: ['Applied Skills', 'Project Thinking', 'Analytical Tools', 'Industry Exposure'],
        industrySkills: ['Problem Solving', 'Data Literacy', 'Documentation', 'Team Collaboration'],
        projectIdeas: ['Case Study Portfolio', 'Skill Improvement Dashboard', 'Mini Business Analysis'],
        focus: 'Move from learning to applying concepts in real-world tasks.'
      },
      '3rd Year': {
        missingTopics: ['Capstone Thinking', 'Production Readiness', 'Interview Skills', 'Career Strategy'],
        industrySkills: ['Resume Building', 'Interview Practice', 'Portfolio Presentation', 'Job Search Strategy'],
        projectIdeas: ['Capstone Portfolio', 'Industry Analysis Report', 'Professional Skill Showcase'],
        focus: 'Focus on employability, practical proof, and placement readiness.'
      }
    }
  };

  const defaultData = {
    branchProfiles: branchProfiles,
    yearOptions: ['1st Year', '2nd Year', '3rd Year'],
    defaultBranch: 'computer science',
    defaultName: 'Student'
  };

  global.CareerRecommendationData = defaultData;
})(window);
