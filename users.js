const users = [
    {
        id: "b2a3c650-95b5-49f1-9e83-4a1e9273f111",
        fullname: "John Peterson",
        email: "john.peterson@example.com",
        phone: "+1 (415) 555-0198",
        address: {
            city: "San Francisco",
            country: "USA",
            street: "Market Street",
            index: "94103",
            houseNumber: "1205"
        },
        jobTitle: "Senior Software Engineer",
        jobInfo: {
            jobClassification: "Senior Software Engineer (SWE-SR)",
            jobTitle: "Software Engineer",
            employeeClass: "Full-time Employee",
            manager: "Laura Stevens",
            managerTitle: "Engineering Manager",
            payGrade: "Salary Grade 17 (GR-13)",
            FTE: 1
        },
        employeeDetails: {
            startDate: "Jan 01, 2018",
            endDate: "Dec 31, 9999",
            payrollStartDate: "Jan 01, 2018",
            benefitsStartDate: "Jul 01, 2018",
            companyCarEligibility: "Jan 01, 2021",
            equityStartDate: "Jul 01, 2018"
        },
        compensation: {
            baseSalary: 145000,
            bonusEligible: true,
            bonusTarget: 10,
            currency: "USD",
            payFrequency: "Bi-Weekly",
            stockOptions: 2500
        },
        goals: [
            {
                title: "Evangelize the UI framework across the company",
                status: "overdue",
                dueDate: "Oct 22, 2025",
                cascaded: true
            },
            {
                title: "Get trained in development management direction",
                status: "due soon",
                dueDate: "Nov 21, 2025",
                cascaded: false
            },
            {
                title: "Mentor junior developers",
                status: "on track",
                dueDate: "Dec 31, 2025",
                cascaded: true
            }
        ]
    },
    {
        id: "e3c5f3a2-76d1-4d62-a66d-5a04c6e032cb",
        fullname: "Emily Johnson",
        email: "emily.johnson@example.com",
        phone: "+1 (212) 555-0137",
        address: {
            city: "New York",
            country: "USA",
            street: "5th Avenue",
            index: "10022",
            houseNumber: "755"
        },
        jobTitle: "Lead Product Manager",
        jobInfo: {
            jobClassification: "Lead Product Manager (PM-LEAD)",
            jobTitle: "Product Manager",
            employeeClass: "Full-time Employee",
            manager: "David Chen",
            managerTitle: "Director of Product",
            payGrade: "Salary Grade 19 (GR-15)",
            FTE: 1
        },
        employeeDetails: {
            startDate: "May 15, 2016",
            endDate: "Dec 31, 9999",
            payrollStartDate: "May 15, 2016",
            benefitsStartDate: "Nov 15, 2016",
            companyCarEligibility: "Jan 01, 2020",
            equityStartDate: "Jun 01, 2016"
        },
        compensation: {
            baseSalary: 165000,
            bonusEligible: true,
            bonusTarget: 15,
            currency: "USD",
            payFrequency: "Bi-Weekly",
            stockOptions: 3500
        },
        goals: [
            {
                title: "Finalize 2026 AI-driven product roadmap",
                status: "on track",
                dueDate: "Dec 15, 2025",
                cascaded: true
            },
            {
                title: "Complete executive leadership program",
                status: "due soon",
                dueDate: "Nov 21, 2025",
                cascaded: false
            },
            {
                title: "Mentor associate PMs across teams",
                status: "overdue",
                dueDate: "Oct 20, 2025",
                cascaded: true
            }
        ]
    },
    {
        id: "a5e47b3a-3e32-4b91-b8c4-71a62e2a8f7e",
        fullname: "Michael Thompson",
        email: "michael.thompson@example.com",
        phone: "+1 (312) 555-0229",
        address: {
            city: "Chicago",
            country: "USA",
            street: "Wacker Drive",
            index: "60606",
            houseNumber: "233"
        },
        jobTitle: "Backend Developer",
        jobInfo: {
            jobClassification: "Mid-Level Backend Developer (BACK-MID)",
            jobTitle: "Backend Developer",
            employeeClass: "Employee",
            manager: "Laura Stevens",
            managerTitle: "Engineering Manager",
            payGrade: "Salary Grade 15 (GR-11)",
            FTE: 1
        },
        employeeDetails: {
            startDate: "Mar 10, 2019",
            endDate: "Dec 31, 9999",
            payrollStartDate: "Mar 10, 2019",
            benefitsStartDate: "Sep 10, 2019",
            companyCarEligibility: "Jan 01, 2023",
            equityStartDate: "Apr 01, 2019"
        },
        compensation: {
            baseSalary: 118000,
            bonusEligible: true,
            bonusTarget: 8,
            currency: "USD",
            payFrequency: "Bi-Weekly",
            stockOptions: 1200
        },
        goals: [
            {
                title: "Refactor the authentication microservice",
                status: "on track",
                dueDate: "Nov 30, 2025",
                cascaded: false
            },
            {
                title: "Automate API performance testing",
                status: "due soon",
                dueDate: "Nov 15, 2025",
                cascaded: true
            },
            {
                title: "Improve CI/CD pipeline for backend deployments",
                status: "overdue",
                dueDate: "Oct 24, 2025",
                cascaded: false
            }
        ]
    },
    {
        id: "d9e63b82-42b5-4902-90e4-7c2b77b94e23",
        fullname: "Sophia Martinez",
        email: "sophia.martinez@example.com",
        phone: "+1 (213) 555-0483",
        address: {
            city: "Los Angeles",
            country: "USA",
            street: "Sunset Boulevard",
            index: "90028",
            houseNumber: "8821"
        },
        jobTitle: "HR Business Partner",
        jobInfo: {
            jobClassification: "HR Business Partner (HRBP-MID)",
            jobTitle: "HR Partner",
            employeeClass: "Full-time Employee",
            manager: "Kevin Brooks",
            managerTitle: "HR Director",
            payGrade: "Salary Grade 16 (GR-12)",
            FTE: 1
        },
        employeeDetails: {
            startDate: "Jul 01, 2020",
            endDate: "Dec 31, 9999",
            payrollStartDate: "Jul 01, 2020",
            benefitsStartDate: "Jan 01, 2021",
            companyCarEligibility: "N/A",
            equityStartDate: "Feb 01, 2021"
        },
        compensation: {
            baseSalary: 98000,
            bonusEligible: true,
            bonusTarget: 6,
            currency: "USD",
            payFrequency: "Bi-Weekly",
            stockOptions: null
        },
        goals: [
            {
                title: "Implement company-wide DEI initiatives",
                status: "on track",
                dueDate: "Dec 10, 2025",
                cascaded: true
            },
            {
                title: "Launch internal mentorship program",
                status: "due soon",
                dueDate: "Nov 18, 2025",
                cascaded: true
            },
            {
                title: "Conduct Q4 talent review sessions",
                status: "overdue",
                dueDate: "Oct 25, 2025",
                cascaded: false
            }
        ]
    },
    {
        id: "c31a9d72-01e1-4e8d-b5b1-8b6e1f49f882",
        fullname: "Liam Carter",
        email: "liam.carter@example.com",
        phone: "+1 (206) 555-0981",
        address: {
            city: "Seattle",
            country: "USA",
            street: "Pine Street",
            index: "98101",
            houseNumber: "1302"
        },
        jobTitle: "DevOps Engineer",
        jobInfo: {
            jobClassification: "DevOps Engineer (DEVOPS-SR)",
            jobTitle: "DevOps Engineer",
            employeeClass: "Full-time Employee",
            manager: "Laura Stevens",
            managerTitle: "Engineering Manager",
            payGrade: "Salary Grade 17 (GR-13)",
            FTE: 1
        },
        employeeDetails: {
            startDate: "Feb 14, 2021",
            endDate: "Dec 31, 9999",
            payrollStartDate: "Feb 14, 2021",
            benefitsStartDate: "Aug 14, 2021",
            companyCarEligibility: "N/A",
            equityStartDate: "Mar 01, 2021"
        },
        compensation: {
            baseSalary: 132000,
            bonusEligible: true,
            bonusTarget: 9,
            currency: "USD",
            payFrequency: "Bi-Weekly",
            stockOptions: 1800
        },
        goals: [
            {
                title: "Upgrade CI/CD infrastructure to Kubernetes 1.31",
                status: "on track",
                dueDate: "Dec 05, 2025",
                cascaded: true
            },
            {
                title: "Document AWS cost optimization practices",
                status: "due soon",
                dueDate: "Nov 22, 2025",
                cascaded: false
            },
            {
                title: "Migrate legacy Jenkins jobs to GitHub Actions",
                status: "overdue",
                dueDate: "Oct 24, 2025",
                cascaded: true
            }
        ]
    },
    {
        id: "f91a72e0-9c2d-4b8a-b90f-5adcb47d219b",
        fullname: "Ethan Reed",
        email: "ethan.reed@example.com",
        phone: "+1 (628) 555-0742",
        address: {
            city: "San Jose",
            country: "USA",
            street: "North 1st Street",
            index: "95113",
            houseNumber: "450"
        },
        jobTitle: "AI Solutions Architect",
        jobInfo: {
            jobClassification: "AI Solutions Architect (AIARCH-SR)",
            jobTitle: "AI Solutions Architect",
            employeeClass: "Full-time Employee",
            manager: "Robert Harris",
            managerTitle: "Head of Data Science",
            payGrade: "Salary Grade 21 (GR-17)",
            FTE: 1
        },
        employeeDetails: {
            startDate: "Mar 10, 2025",
            endDate: "Dec 31, 9999",
            payrollStartDate: "Mar 10, 2025",
            benefitsStartDate: "Sep 10, 2025",
            companyCarEligibility: "N/A",
            equityStartDate: "Apr 01, 2025"
        },
        compensation: {
            baseSalary: 182000,
            bonusEligible: true,
            bonusTarget: 18,
            currency: "USD",
            payFrequency: "Bi-Weekly",
            stockOptions: 4000
        },
        goals: [
            {
                title: "Evangelize generative AI adoption across business units",
                status: "on track",
                dueDate: "Dec 20, 2025",
                cascaded: true
            },
            {
                title: "Complete AI ethics certification",
                status: "due soon",
                dueDate: "Nov 25, 2025",
                cascaded: false
            },
            {
                title: "Deliver AI architecture roadmap for 2026",
                status: "on track",
                dueDate: "Dec 31, 2025",
                cascaded: true
            }
        ]
    }
];

export default users;
