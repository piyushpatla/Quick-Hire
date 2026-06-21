const jobs = [
  {
    id: 1,
    company: "Google",
    logo: "https://1000logos.net/wp-content/uploads/2016/11/New-Google-Logo.jpg",
    title: "Frontend Developer",
    salary: "₹8 LPA",
    type: "Remote",
    location: "Bangalore",
    description: "Build modern React applications.",
    skills: ["React", "JavaScript", "CSS"]
  },

  {
    id: 2,
    company: "Microsoft",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/960px-Microsoft_logo.svg.png?_=20210729021049",
    title: "Java Developer",
    salary: "₹10 LPA",
    type: "Full-Time",
    location: "Hyderabad",
    description: "Develop enterprise applications using Java and Spring Boot.",
     skills: ["Java","Spring Boot", "Hibernate","REST API","MySQL","Microservices" ]
  },

  {
    id: 3,
    company: "Amazon",
    logo: "https://www.hatchwise.com/wp-content/uploads/2022/08/Amazon-Logo-2000-present-1024x576.jpeg",
    title: "Backend Developer",
    salary: "₹12 LPA",
    type: "Remote",
    location: "Bangalore",
    description: "Design scalable backend services.",
      skills: ["Java","Node.js","Spring Boot","MongoDB","AWS","Docker"]
  },

  {
    id: 4,
    company: "Infosys",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Infosys_Technologies_logo.svg/1280px-Infosys_Technologies_logo.svg.png",
    title: "Software Engineer",
    salary: "₹6 LPA",
    type: "Full-Time",
    location: "Pune",
    description: "Develop and maintain software systems.",
     skills: ["Java","React","Spring Boot","MySQL","Git","REST API"]
  },

  {
    id: 5,
    company: "TCS",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Tata_Consultancy_Services_old_logo.svg/1280px-Tata_Consultancy_Services_old_logo.svg.png",
    title: "React Developer",
    salary: "₹7 LPA",
    type: "Remote",
    location: "Chennai",
    description: "Build responsive web applications.",
     skills: ["React","JavaScript","Redux","HTML","CSS","Bootstrap"]
  },

  {
    id: 6,
    company: "Wipro",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Wipro_new_logo.svg/3840px-Wipro_new_logo.svg.png",
    title: "Java Full Stack Developer",
    salary: "₹8.5 LPA",
    type: "Full-Time",
    location: "Hyderabad",
    description: "Work on Java, Spring Boot and React.",
    skills: ["Java","SQL", "Data Structures", "Algorithms","Git", "Problem Solving"]
  },

  {
    id: 7,
    company: "Accenture",
    logo: "https://companieslogo.com/img/orig/ACN_BIG-3a6289fb.png?t=1720244490",
    title: "Cloud Engineer",
    salary: "₹9 LPA",
    type: "Remote",
    location: "Bangalore",
    description: "Deploy and manage cloud infrastructure.",
    skills: ["Python", "Django", "PostgreSQL", "REST API", "Docker", "Git"]
  },

  {
    id: 8,
    company: "Capgemini",
    logo: "https://www.logo.wine/a/logo/Capgemini/Capgemini-Logo.wine.svg",
    title: "DevOps Engineer",
    salary: "₹10 LPA",
    type: "Full-Time",
    location: "Mumbai",
    description: "Manage CI/CD pipelines and Docker containers.",
    skills: ["Python", "Machine Learning", "Pandas", "NumPy", "Scikit-Learn", "SQL"]
  },

  {
    id: 9,
    company: "IBM",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSkBwIg8FnTVdq-lA1bnuZm4nQETFJsrp_OYpKrWhthjGhGdX1CCPqi_vx&s=10",
    title: "Data Analyst",
    salary: "₹8 LPA",
    type: "Remote",
    location: "Pune",
    description: "Analyze business data and generate insights.",
    skills: ["AWS", "Linux", "Docker", "Kubernetes", "CI/CD", "Terraform"]
  },

  {
    id: 10,
    company: "Oracle",
    logo: "https://images.seeklogo.com/logo-png/27/2/oracle-logo-png_seeklogo-273777.png",
    title: "Database Developer",
    salary: "₹11 LPA",
    type: "Full-Time",
    location: "Hyderabad",
    description: "Design and optimize database systems.",
    skills: ["Manual Testing", "Selenium", "Java", "TestNG", "JIRA", "SQL"]
  },

  {
  id: 11,
  company: "Salesforce",
  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Salesforce.com_logo.svg/1280px-Salesforce.com_logo.svg.png",
  title: "Software Engineer",
  salary: "₹14 LPA",
  type: "Full-Time",
  location: "Hyderabad",
  description: "Develop scalable cloud-based enterprise applications.",
  skills: ["Angular", "TypeScript", "HTML", "CSS", "RxJS", "Bootstrap"]
},

{
  id: 12,
  company: "Flipkart",
  logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6kk6oTAHjG5ZTs1SqVi84quX0r9Ja_cKR1IK49pgauaTl9sKTds5gsWQ3&s=10",
  title: "Frontend Engineer",
  salary: "₹11 LPA",
  type: "Remote",
  location: "Bangalore",
  description: "Build user-friendly e-commerce interfaces using React.",
  skills: ["C++", "Data Structures", "Algorithms", "STL", "Problem Solving", "Git"]
},

{
  id: 13,
  company: "Paytm",
  logo: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Paytm_Logo.png",
  title: "Backend Developer",
  salary: "₹10 LPA",
  type: "Full-Time",
  location: "Noida",
  description: "Develop secure payment and transaction services.",
  skills: ["Cyber Security", "Network Security", "Linux", "Wireshark", "Python", "OWASP"]
},

{
  id: 14,
  company: "Zoho",
  logo: "https://www.logo.wine/a/logo/Zoho_Corporation/Zoho_Corporation-Logo.wine.svg",
  title: "Full Stack Developer",
  salary: "₹9 LPA",
  type: "Remote",
  location: "Chennai",
  description: "Work across frontend and backend development.",
  skills: ["Flutter", "Dart", "Firebase", "REST API", "Android", "iOS"]
},

{
  id: 15,
  company: "Tech Mahindra",
  logo: "https://www.logo.wine/a/logo/Tech_Mahindra/Tech_Mahindra-Logo.wine.svg",
  title: "Java Developer",
  salary: "₹8 LPA",
  type: "Full-Time",
  location: "Pune",
  description: "Develop enterprise-grade Java applications.",
  skills: ["Android", "Java", "Kotlin", "Firebase", "SQLite", "Material Design"]
},

{
  id: 16,
  company: "HCL Technologies",
  logo: "https://www.logo.wine/a/logo/HCL_Technologies/HCL_Technologies-Logo.wine.svg",
  title: "React Developer",
  salary: "₹7.5 LPA",
  type: "Remote",
  location: "Noida",
  description: "Create modern responsive user interfaces.",
  skills: ["UI/UX", "Figma", "Adobe XD", "Wireframing", "Prototyping", "Design Systems"]
},

{
  id: 17,
  company: "Deloitte",
  logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROehpP4qmxf3Mfd80y5ZNfNNx1Zo7cfOBZjlLjk4uU0JB1dl8dqSuQO4A&s=10",
  title: "Cloud Engineer",
  salary: "₹12 LPA",
  type: "Full-Time",
  location: "Hyderabad",
  description: "Design and manage cloud infrastructure solutions.",
  skills: ["Power BI", "Excel", "SQL", "Data Analysis", "Tableau", "Reporting"]
},

{
  id: 18,
  company: "Cognizant",
  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Cognizant_logo_2022.svg/3840px-Cognizant_logo_2022.svg.png",
  title: "MERN Stack Developer",
  salary: "₹9.5 LPA",
  type: "Remote",
  location: "Bangalore",
  description: "Develop full-stack applications using MongoDB, Express, React and Node.",
  skills: ["MERN Stack", "MongoDB", "Express.js", "React", "Node.js", "JWT"]
},

{
  id: 19,
  company: "Barclays",
  logo: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Barclays-Logo.svg",
  title: "DevOps Engineer",
  salary: "₹13 LPA",
  type: "Full-Time",
  location: "Pune",
  description: "Build and maintain CI/CD pipelines using Docker and Kubernetes.",
  skills: ["Cloud Computing", "AWS", "EC2", "S3", "IAM", "Lambda"]
},

{
  id: 20,
  company: "Infosys",
  logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Infosys_Technologies_logo.svg/1280px-Infosys_Technologies_logo.svg.png",
  title: "Data Engineer",
  salary: "₹8.5 LPA",
  type: "Remote",
  location: "Hyderabad",
  description: "Develop ETL pipelines and data processing solutions.",
  skills: ["Java Full Stack", "Spring Boot", "React", "MySQL", "Docker", "Git"]
}

];

export default jobs;