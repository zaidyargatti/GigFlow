import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema  = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        index:true
    },
    password:{
        type:String,
        required:true
    }
},{timestamps:true});

  userSchema.pre('save',async function(next){
    if(!this.isModified('password')) return next()
        const alt = await bcrypt.genSalt(10)
    this.password = await bcrypt.hash(this.password,alt)
    next()
  })

  userSchema.methods.comparePassword = function (password){
    return bcrypt.compare(password,this.password)
  }
   
const User = mongoose.model('User',userSchema)
export default User