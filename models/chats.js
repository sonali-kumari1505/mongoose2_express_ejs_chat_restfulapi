//it has id from to message created at properties
// we can create different model from this model
const mongoose=require("mongoose");
const chatSchema=new mongoose.Schema({
    from:{
        type:String,
        required:true
    },
    to:{
        type:String,
        required:true
    },
    msg:{
        type:String,
        maxLength:50
    },
    created_at:{
        type:Date,
        required:true
    },

})
//model create
const Chat=mongoose.model("Chat",chatSchema);
// const
module.exports=Chat;