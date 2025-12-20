import express from "express"
import allController from "./src/controller/user.controller.js"
import path from "path"
import expressEjsLayouts from "express-ejs-layouts";
import {uploadFile} from "./src/midelewares/file-upload.js"
import auth from "./src/controller/auth.js"
import session from "express-session";
import authvalid from "./src/midelewares/validation.js"

const server = express()

server.use(session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: true,
    cookie: false
}))
server.use(express.urlencoded({ extended: true }));
server.set("view engine","ejs")
server.set("views",path.resolve("src","views"))
server.use(expressEjsLayouts)
server.set("layout","./layouts/layout")

server.use(express.static("src/views"))
server.use(express.static("src/views/images"))
server.use(express.static("src/views/css"))
server.use(express.static("public"))


const allControlle = new allController()

server.get("/",allControlle.gethome)

//  /jobs
server.get("/jobs",allControlle.getjob)
server.post("/job",uploadFile.single("logo"),allControlle.postjob)
server.get("/job/:id",allControlle.getview)
server.get("/job/update/:id",authvalid,allControlle.updatejobform)
server.post("/job/update/:id",authvalid,uploadFile.single("logo"),allControlle.updatejob)
server.post("/job/delete/:id",authvalid,allControlle.delete)

// /jobs/:id/applicants
server.get("/job/applicants/:id",authvalid,allControlle.getApplicants)
server.post("/apply/:id",uploadFile.single("resume"),allControlle.apply)
server.get("/postjob",authvalid,allControlle.getjobform)

// auth
const authobj = new auth()
server.post("/register",authobj.postregister)
server.get("/login",(req,res)=>{
    res.render("user-login")
})
server.post("/login",authobj.postlogin)
server.get("/logout",authobj.logout)

server.post("/reset-password",authobj.forgotpassword)
server.get("/healthz",(req,res)=>{
          res.status(200).send("OK")       
        })

const port = process.env.PORT || 3200;

server.listen(port, () => {
    console.log(`Server running on port ${port}`);
});



