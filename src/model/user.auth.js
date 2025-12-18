
export default class userreg{
    constructor(id,name,email,password){
       this.id = id
       this.name = name
       this.email = email
       this.password = password
    }

    registeruser(obj){
       const newuser = new userreg(user.length+1,obj.name,obj.email,obj.password)
       user.push(newuser)
       console.log(user)
    }

    isvalid(obj){
       return user.find(u=> u.email==obj.email && u.password==obj.password)
    }

    resetpassword(email,confirmPassword){
       const index = user.findIndex(u=>u.email == email)
       user[index].password = confirmPassword
       console.log(user)
    }
}

var user = []

