const mognoose = require('mongoose');

const userSchema = new mognoose.Schema({
    username :{
        type : String,
        required : true
    },
    email:{
        type : String,
        required :[ true, 'Email is required'],
        unique : [true, 'Email already exists'],
        match : [   /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Please provide a valid email address']
    },
    password :{
        type : String,
        required :[ true, 'Password is required'],
        minlength : [6, 'Password must be at least 6 characters long'],
        maxlength : [128, 'Password cannot exceed 128 characters'],
        select : false
    },
    balance: {
        type: Number,
        default: 100000   // virtual starting money
  }
})

const UserModel = mognoose.model('User', userSchema);

module.exports = UserModel;