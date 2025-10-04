const mongoose = require('mongoose');
const bcrypt = require("bcryptjs");


const userSchema = new mongoose.Schema({
    name: {type: String},
    email: {type: String, require: true, unique: true},
    password: {type: String, require: true},
    role: {type: String, enum: ["student", "tutor"], require: true}
})

// userSchema.pre("save", async function (next){
//     if(!this.isModified(password)) return next();
//     this.password = await bcrypt.hash(this.password, 10);
//     next();

// })

let saltRound = 10
userSchema.pre("save", function(next){
    // console.log(this.password);
    if (!this.password) return next();
    bcrypt.hash(this.password,saltRound, (err, hashedPassword)=>{
        if(err){
            console.log('hash was not successful');
            
        }else{
            // console.log(hashedPassword);
            this.password = hashedPassword
            next()
            
        }
    })
    
});

userSchema.methods.validatePassword = function (password, callback) {
    bcrypt.compare(password, this.password, (err, same) => {
        callback(err, same);
    });
};
module.exports = mongoose.model('User', userSchema)