export default class jobsfind {
  constructor(
    id,
    category,
    job_designation,
    job_location,
    company_name,
    salary,
    apply_by,
    skills_required,
    number_of_openings,
    job_posted,
    experience,
    employees,
    applicants,
    logo
  ) {
    (this.id = id), (this.job_category = category);
    this.job_designation = job_designation;
    this.job_location = job_location;
    this.company_name = company_name;
    this.salary = salary;
    this.apply_by = apply_by;
    this.skills_required = [skills_required];
    this.number_of_openings = number_of_openings;
    this.job_posted = job_posted;
    this.experience = experience;
    this.employees = employees;
    this.applicants = applicants;
    this.logo = `/images/${logo}`;
  }

  static getjobs() {
    return allJobs;
  }

  static updatejob(id, obj, filename) {
    const newobj = new jobsfind(
      id,
      obj.job_category,
      obj.job_designation,
      obj.job_location,
      obj.company_name,
      obj.salary,
      obj.apply_by,
      obj.skills_required,
      obj.number_of_openings,
      getDate(),
      obj.experience,
      obj.employees,
      obj.applicants || [],
      filename
    );

    const index = allJobs.findIndex((u) => u.id == id);
    allJobs[index] = newobj;
  }

  static getapplicants(id) {
    const result = allJobs.find((a) => a.id == id);
    return result.applicants;
  }

  static perticulerJob(id) {
    const result = allJobs.find((a) => a.id == id);
    return result;
  }

  static addjob(obj, filename) {
    const newobj = new jobsfind(
      allJobs.length + 1,
      obj.job_category,
      obj.job_designation,
      obj.job_location,
      obj.company_name,
      obj.salary,
      obj.apply_by,
      obj.skills_required,
      obj.number_of_openings,
      getDate(),
      obj.experience,
      obj.employees,
      obj.applicants || [],
      filename
    );

    allJobs.push(newobj);
  }

  static delete(id) {
    const index = allJobs.findIndex((a) => a.id == id);
    allJobs.splice(index, 1);
  }

  static apply(id, obj, resume) {
    const index = allJobs.findIndex((a) => a.id == id);
    const newapplicant = {
      id: allJobs[index].applicants.length + 1,
      name: obj.name,
      email: obj.email,
      contact: obj.contact,
      resumePath: resume,
    };

    allJobs[index].applicants.push(newapplicant);
  }
}

function getDate() {
  const date = new Date().toDateString();
  return date;
}

var allJobs = [
  {
    id: 1,
    job_category: "Tech",
    job_designation: "Internship for students to enhance practical experience",
    job_location: "Bengaluru, India",
    company_name: "Google",
    salary: "10-12LPA",
    apply_by: "3/10/2025",
    skills_required: ["React.js", "Node.js", "SQL"],
    number_of_openings: 2,
    job_posted: getDate(),
    experience: "2 years",
    employees: 900,
    applicants: [
      {
        id: 1,
        name: "kishan",
        email: "kishan90506@gmail.com",
        contact: "8888888888",
        resumePath: "images/adob.png",
      },
      {
        id: 2,
        name: "meet",
        email: "meet65@gmail.com",
        contact: "9999999999",
        resumePath: "images/adob.png",
      },
    ],
    logo: "/images/google.png",
  },
];
