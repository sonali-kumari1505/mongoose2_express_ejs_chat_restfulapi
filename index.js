const express=require("express");
const app=express();
const path=require("path");
app.use(express.static(path.join(__dirname,"public")));
const mongoose = require('mongoose');
///need to install ejs express mongoose using npm
const methodOverride=require("method-override")
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");

const Chat=require("./models/chats.js");
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));//for data parsing
main()
.then(() => {console.log("connection succ");
})
.catch((err)=>console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');}//connection here


  // let chat1=new Chat({
  //   from:"neha",
  //   to:"priya",
  //   msg:"send me home work",
  //   created_at:new Date()
  // })
  // chat1.save().then((res)=>{
  //   console.log(res);
  // })
  // // indexroute
//indexroute
app.get("/chats",async(req,res)=>{
 let chats=await Chat.find();
//  console.log(chats);
//  res.send("working chat")
res.render("index.ejs",{chats});
})
//new route
app.get("/chats/new",(req,res)=>{
res.render("new.ejs");
})
// create route
app.post("/chats",(req,res)=>{
  let{from,to,msg}=req.body;
  let newChat=new Chat({
    from:from,
    to:to,
    msg:msg,
    created_at:new Date(),
  });
  // console.log(newChat);
  newChat.save().then((res)=>{
    console.log("chat was saved");
  })
  .catch((err)=>{
    console.log(err);
  });
 res.redirect("/chats");//jha then use ho rha hai waha await use karne ki jarurt nhi hai
})
//edit routee
app.get("/chats/:id/edit",async(req,res)=>{
  let {id}=req.params;
  let chat=await Chat.findById(id);
  res.render("edit.ejs",{chat});
})
  app.get("/",(req,res)=>{
   res.send("connect to root");
      });
      //update route
      app.put("/chats/:id",async(req,res)=>{
        let {id}=req.params;
        let {msg: newMsg}= req.body;
        console.log(newMsg);
        let updatedChat=await Chat.findByIdAndUpdate(id,{msg:newMsg},
          {runValidators:true,new:true}
        );
        console.log(updatedChat);
        res.redirect("/chats");
      })
      //delete route
      app.delete("/chats/:id",async(req,res)=>{
        let {id}=req.params;
        let deletedChat=await Chat.findByIdAndDelete(id);
        console.log(deletedChat);
        res.redirect("/chats");
      })
app.listen(8080,()=>{
  console.log("app is listening on post 8080");
})
// we creating diffrrenet routes here to perform crud operations


  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
// }
// const userSchema =new mongoose.Schema({
//     name:String,
//     email:String,
//     age:Number
// })
// const Student=mongoose.model("Student",userSchema);//model
//we can make other collections with the same schema
//like here we can make person with the same schema
//insert into model how to insert data in database
//one document at a time we can insert and also we can insert many documents at a time
//is model(class) ki object is re peresent document
//
// const user4=new Student({name:"Addnmam sam",
//   email:"Saonali singh132am@yahoo.in",
//   age:20
  
// });
// user3.save().then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// })
//insert many is function of model
// Student.insertMany([
//   {name:"sonali",email:"sonali@123.gmailc",age:45},
//   {name:"riya",email:"ssdd@123",age:43},
//   {name:"riyasona",email:"sddddd@123",age:243},
//   {name:"riyapai",email:"riyauadavd@123",age:43}
// ]).then((res)=>{
//   console.log(res);
// });
// mongoose uses operation buffering and let you startusing your models immediately without waiting for mongoose to establish a connection to mongoDb
// Student.find({}).then((res)=>{
//   console.log(res)
// }).catch((err)=>{
// //   console.log(err);
// // })
// Student.find({age:{$gt:47}}).then((res)=>{
//   console.log(res)
// }).catch((err)=>{
//   console.log(err);
// })
// Student.updateOne({
//   name:"riyasona"
// },{age:123}).then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// })
// Student.updateMany({
//  age:{$gt:23}
// },{age:123}).then((res)=>{
//   console.log(res);
// })
// .catch((err)=>{
//   console.log(err);
// })
// Student.findOneAndUpdate({name:"riyapai"},{age:19},{new:true}).then((res)=>{
//   console.log(res);
// }).catch((err)=>{
//   console.log(err);
// })
// Student.findAndUpdate({name:"riyapai"},{age:19},{new:true}).then((res)=>{
//   console.log(res);
// }).catch((err)=>{
//   console.log(err);
// })