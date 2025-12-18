import userreg from "../model/user.auth.js";

const userre = new userreg();

export default class auth {
  postregister(req, res) {
    userre.registeruser(req.body);
    res.render("user-login", { user: req.session.user });
  }

  postlogin(req, res) {
    const result = userre.isvalid(req.body);
    if (!result) {
      return res.render("404");
    }
    req.session.user = req.body.email;
    return res.render("landing-page", { user: req.session.user });
  }

  logout(req, res) {
    req.session.destroy((err) => {
      if (err) {
        console.log(err);
      } else {
        res.redirect("/login");
      }
    });
    // res.clearCookie("lastVisit");
  }


  forgotpassword(req,res){
    const {email,newPassword,confirmPassword} = req.body
    if(newPassword!==confirmPassword){
       return res.render("404")
    }
    userre.resetpassword(email,newPassword,confirmPassword)
    return res.redirect("/login")
  }
}

