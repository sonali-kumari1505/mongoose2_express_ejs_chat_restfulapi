const mongoose=require("mongoose");
const Chat=require("./models/chats.js");
main()
.then(() => {console.log("connection succ");
})
.catch((err)=>console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');}//connection here


  const allchats = [
  {
    from: "neha",
    to: "priya",
    msg: "send me home work",
    created_at: new Date()
  },
  {
    from: "prya",
    to: "nha",
    msg: "ok wait",
    created_at: new Date()
  },
  {
    from: "neha",
    to: "riya",
    msg: "thanks",
    created_at: new Date()
  }
]
Chat.insertMany(allchats);