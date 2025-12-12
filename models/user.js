const mongoose = require("mongoose");
const User = new mongoose.Schema({
    firstName:{
        type:String,
        require:true,
    },
    lastName:{
        type:String,
        require:true,
    },
    email:{
        type:String,
        require:true,
    },
    mobileNumber:{
        type:String,
        require:false,
    },
    password:{
        type:String,
        require:false,
    },
});

module.exports=mongoose.model("User",User);