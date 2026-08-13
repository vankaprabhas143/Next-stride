/**
 * College Academic Database Module
 * Contains mock academic records for students from various colleges
 * Purpose: Match enrolled students with their official SGPA/CGPA records
 * ISOLATION: This module is completely self-contained and does NOT interact with existing code
 */

class CollegeDatabase {
    constructor() {
        // Mock college and student academic records
        this.colleges = [
            {
                id: 1,
                name: "Indian Institute of Technology (IIT) Delhi",
                abbreviation: "IIT-D",
                location: "Delhi",
                established: 2016
            },
            {
                id: 2,
                name: "Delhi University - Faculty of Technology",
                abbreviation: "DU-FT",
                location: "Delhi",
                established: 2010
            },
            {
                id: 3,
                name: "Manipal University",
                abbreviation: "MU",
                location: "Bangalore",
                established: 2015
            },
            {
                id: 4,
                name: "Nirma University",
                abbreviation: "NU",
                location: "Ahmedabad",
                established: 2012
            },
            {
                id: 5,
                name: "Vellore Institute of Technology (VIT)",
                abbreviation: "VIT",
                location: "Vellore",
                established: 2014
            },
            {
                id: 6,
                name: "BITS Pilani",
                abbreviation: "BITS",
                location: "Pilani",
                established: 2013
            }
        ];

        // Mock student academic records - keyed by college_id and student email
        this.studentRecords = {
            "iit-d": {
                "priya.sharma@iit.ac.in": {
                    name: "Priya Sharma",
                    email: "priya.sharma@iit.ac.in",
                    college: "Indian Institute of Technology (IIT) Delhi",
                    branch: "Computer Science",
                    year: "3rd Year",
                    sgpa: 8.5,
                    cgpa: 8.7,
                    learntSubjects: ["Data Structures", "Algorithms", "DBMS", "OS", "Networks", "Compiler Design"],
                    enrollmentId: "IIT-D-2022-CS-001"
                },
                "arjun.singh@iit.ac.in": {
                    name: "Arjun Singh",
                    email: "arjun.singh@iit.ac.in",
                    college: "Indian Institute of Technology (IIT) Delhi",
                    branch: "Information Technology",
                    year: "2nd Year",
                    sgpa: 7.2,
                    cgpa: 7.5,
                    learntSubjects: ["C++ Programming", "Web Development", "Database Design"],
                    enrollmentId: "IIT-D-2023-IT-002"
                },
                "neha.gupta@iit.ac.in": {
                    name: "Neha Gupta",
                    email: "neha.gupta@iit.ac.in",
                    college: "Indian Institute of Technology (IIT) Delhi",
                    branch: "Computer Science",
                    year: "1st Year",
                    sgpa: 9.1,
                    cgpa: 9.1,
                    learntSubjects: ["Discrete Mathematics", "Digital Logic", "Data Structures Basics"],
                    enrollmentId: "IIT-D-2024-CS-003"
                }
            },
            "du-ft": {
                "amit.kumar@du.ac.in": {
                    name: "Amit Kumar",
                    email: "amit.kumar@du.ac.in",
                    college: "Delhi University - Faculty of Technology",
                    branch: "Computer Science",
                    year: "3rd Year",
                    sgpa: 7.8,
                    cgpa: 7.9,
                    learntSubjects: ["Python", "Java", "DBMS", "Web Basics", "System Design"],
                    enrollmentId: "DU-FT-2022-CS-101"
                },
                "sneha.bhat@du.ac.in": {
                    name: "Sneha Bhat",
                    email: "sneha.bhat@du.ac.in",
                    college: "Delhi University - Faculty of Technology",
                    branch: "Electronics",
                    year: "2nd Year",
                    sgpa: 6.9,
                    cgpa: 7.0,
                    learntSubjects: ["Circuit Analysis", "Digital Electronics", "Signals & Systems"],
                    enrollmentId: "DU-FT-2023-EC-102"
                }
            },
            "manipal": {
                "rajeev.patel@manipal.edu": {
                    name: "Rajeev Patel",
                    email: "rajeev.patel@manipal.edu",
                    college: "Manipal University",
                    branch: "Computer Science",
                    year: "4th Year",
                    sgpa: 8.3,
                    cgpa: 8.4,
                    learntSubjects: ["Machine Learning", "Cloud Computing", "Software Engineering", "AI Basics", "Full Stack Dev"],
                    enrollmentId: "MU-2021-CS-201"
                },
                "anjali.verma@manipal.edu": {
                    name: "Anjali Verma",
                    email: "anjali.verma@manipal.edu",
                    college: "Manipal University",
                    branch: "Mechanical",
                    year: "2nd Year",
                    sgpa: 7.1,
                    cgpa: 7.3,
                    learntSubjects: ["Thermodynamics", "Mechanics", "CAD", "Materials Science"],
                    enrollmentId: "MU-2023-ME-202"
                }
            },
            "nirma": {
                "vishal.nair@nirmauni.ac.in": {
                    name: "Vishal Nair",
                    email: "vishal.nair@nirmauni.ac.in",
                    college: "Nirma University",
                    branch: "Information Technology",
                    year: "3rd Year",
                    sgpa: 8.0,
                    cgpa: 8.2,
                    learntSubjects: ["React", "Node.js", "MongoDB", "API Design", "Testing Frameworks"],
                    enrollmentId: "NU-2022-IT-301"
                },
                "divya.sinha@nirmauni.ac.in": {
                    name: "Divya Sinha",
                    email: "divya.sinha@nirmauni.ac.in",
                    college: "Nirma University",
                    branch: "Civil",
                    year: "1st Year",
                    sgpa: 8.6,
                    cgpa: 8.6,
                    learntSubjects: ["Engineering Drawing", "Surveying Basics", "Building Materials"],
                    enrollmentId: "NU-2024-CE-302"
                }
            },
            "vit": {
                "karan.joshi@vitstu.ac.in": {
                    name: "Karan Joshi",
                    email: "karan.joshi@vitstu.ac.in",
                    college: "Vellore Institute of Technology (VIT)",
                    branch: "Computer Science",
                    year: "2nd Year",
                    sgpa: 7.6,
                    cgpa: 7.7,
                    learntSubjects: ["Java", "SQL", "OOP Concepts", "Web Development Basics"],
                    enrollmentId: "VIT-2023-CS-401"
                }
            },
            "bits": {
                "sanya.kapoor@gmail.bits-pilani.ac.in": {
                    name: "Sanya Kapoor",
                    email: "sanya.kapoor@gmail.bits-pilani.ac.in",
                    college: "BITS Pilani",
                    branch: "Information Technology",
                    year: "3rd Year",
                    sgpa: 8.8,
                    cgpa: 8.9,
                    learntSubjects: ["Advanced Algorithms", "Distributed Systems", "Cloud Architecture", "DevOps"],
                    enrollmentId: "BITS-2022-IT-501"
                }
            }
        };
    }

    /**
     * Get all available colleges (for dropdown)
     */
    getAllColleges() {
        return this.colleges.map(college => ({
            id: college.id,
            name: college.name,
            abbreviation: college.abbreviation,
            location: college.location
        }));
    }

    /**
     * Search student records by email
     * Returns student academic record if found, null otherwise
     */
    findStudentByEmail(email) {
        const emailLower = email.toLowerCase();
        
        // Search across all college records
        for (const collegeKey in this.studentRecords) {
            if (this.studentRecords[collegeKey][emailLower]) {
                return {
                    found: true,
                    data: this.studentRecords[collegeKey][emailLower],
                    source: "database"
                };
            }
        }
        
        return {
            found: false,
            data: null,
            source: "manual_entry"
        };
    }

    /**
     * Find student by name and college combination
     */
    findStudentByNameAndCollege(studentName, collegeName) {
        const nameLower = studentName.toLowerCase();
        const collegeLower = collegeName.toLowerCase();
        
        for (const collegeKey in this.studentRecords) {
            const collegeRecords = this.studentRecords[collegeKey];
            for (const email in collegeRecords) {
                const record = collegeRecords[email];
                if (
                    record.name.toLowerCase().includes(nameLower) &&
                    record.college.toLowerCase().includes(collegeLower)
                ) {
                    return {
                        found: true,
                        data: record,
                        source: "database"
                    };
                }
            }
        }
        
        return {
            found: false,
            data: null,
            source: "manual_entry"
        };
    }

    /**
     * Get college by name
     */
    getCollegeByName(collegeName) {
        return this.colleges.find(c => 
            c.name.toLowerCase() === collegeName.toLowerCase()
        );
    }

    /**
     * Validate if student email matches college domain
     */
    validateCollegeDomain(email, collegeName) {
        const collegeMap = {
            "iit": "iit.ac.in",
            "delhi university": "du.ac.in",
            "manipal": "manipal.edu",
            "nirma": "nirmauni.ac.in",
            "vit": "vitstu.ac.in",
            "bits": "bits-pilani.ac.in"
        };
        
        const collegeKey = Object.keys(collegeMap).find(key =>
            collegeName.toLowerCase().includes(key)
        );
        
        if (!collegeKey) return null;
        
        const expectedDomain = collegeMap[collegeKey];
        const emailDomain = email.split('@')[1];
        
        return emailDomain === expectedDomain;
    }

    /**
     * Create a mock student record (for new users)
     */
    createMockStudentRecord(email, name, college, branch, year, sgpa, cgpa, subjects) {
        return {
            name,
            email,
            college,
            branch,
            year,
            sgpa: sgpa || 0,
            cgpa: cgpa || 0,
            learntSubjects: subjects || [],
            enrollmentId: `ENR-${Date.now()}`,
            isManualEntry: true
        };
    }
}

// Export as global singleton for use in other modules
const collegeDB = new CollegeDatabase();
