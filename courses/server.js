const express = require('express')
const { default: mongoose } = require('mongoose')
const app = express()
const port = 3000

// 
app.use(express.json());

const userschema = new mongoose.Schema({
    username : String ,
    password : String ,
    purchasedCourses : [{type: mongoose.Schema.Types.ObjectId , ref : "course"}]
})

const adminschema = new mongoose.Schema({
    username : String ,
    password : String, 
})

const courseschema = new mongoose.Schema({
    coursename: String,
    courseprice : Number, 
    imagelink : String , 
    coursedescription : String ,
    published : Boolean,
})

const user = mongoose.model('user', userschema);
const admin = mongoose.model('admin', adminschema);
const course = mongoose.model('course', courseschema);

mongoose.connect("MONGOSSE_connection_string ");

app.post('/admin/signup', async (req,res) => {
    const {username , password} =  req.body;
    const admin = await Admin.findone({username});
    if(admin) {
        return res.status(203).json({"message" : "admin already exist "})
    }    
    else{
        const newAdmin = new Admin({username , password});
        await newAdmin.save();
        res.json({"message": "admin created succesfully"})
    }

});


app.post('admin/login',async (req,res) => {
    
    
})


app.listen(port,(req,res)=>{
    console.log(`Server is running on port http://localhost:${port}`)
});