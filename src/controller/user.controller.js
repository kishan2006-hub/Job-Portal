import jobsfind from "../model/jobs.model.js";

export default class allController {
  gethome(req, res) {
    return res.render("landing-page",{user:req.session.user});
  }

  getjob(req, res) {
    return res.render("list-all-jobs", { jobs: jobsfind.getjobs() ,user:req.session.user});
  }

  getview(req, res) {
    const id = req.params.id;
    const obj = jobsfind.perticulerJob(id);

    if (!obj) {
      return res.status(404).render("404",{user:req.session.user});
    }

    return res.render("job-details", {
      data: obj,
      user: jobsfind.getapplicants(id),
      user:req.session.user
    });
  }

  getApplicants(req, res) {
    const id = req.params.id;
    const applicants = jobsfind.getapplicants(id);

    if (!applicants) {
      return res.status(404).render("404", { message: "No applicants found" ,user:req.session.user});
    }

    return res.render("all-applicants", { allApplicants: applicants ,user:req.session.user});
  }

  getjobform(req, res) {
    return res.render("new-job",{user:req.session.user});
  }

  postjob(req, res) {
    jobsfind.addjob(req.body, req.file.filename);
    console.log(req.file.filename);
    return res.redirect("/jobs");
  }

  updatejobform(req, res) {
    const id = req.params.id;
    const obj = jobsfind.perticulerJob(id);
    return res.render("update-job", { job: obj ,user:req.session.user});
  }

  updatejob(req, res) {
    const id = req.params.id;
    const filename = req.file ? req.file.filename : undefined;
    jobsfind.updatejob(id, req.body, filename);
    return res.redirect("/jobs",);
  }

  delete(req, res) {
    const id = req.params.id;
    jobsfind.delete(id);
    console.log("deleted");
    return res.redirect("/jobs"); 
  }

  apply(req,res){
    const id = req.params.id
    
    jobsfind.apply(id,req.body,req.file.filename)
    console.log(req.file.filename)
    return res.redirect("/jobs")
  }
}
