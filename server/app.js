require('dotenv').config()

let Express=require('express')
let Cors=require('cors')

let App=Express()

App.use(Express.json())
App.use(Cors())

let {Db,CheckConnection}=require('./db.js')
CheckConnection()

//ADD 
App.post('/add/users',async (req,res) => {
    let {name,age,department}=req.body
    try{
       if(!name || !age || !department){
            return res.status(400).json({
                success:false,
                message:"Please Provide Valid Input"
            })
       }
       let Sql=`INSERT INTO Student (name,age,department) VALUES (?,?,?)`;
       await Db.query(Sql,[name,age,department])
       res.status(200).json({
        success:true,
        message:"Data Added"
       })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:`ErrorName:${err.name} ErrorMessage:${err.message}`
        })
    }
})

//GETTING USERS
App.get('/get/users',async (req,res) => {
    try{
        let [getDatarow]=await Db.query("SELECT * FROM Student") 
        res.status(200).json({
            success:true,
            message:"Data Fetched Suucessfully",
            Data:getDatarow
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:`ErrorName:${err.name} ErrorMessage:${err.message}`
        })
    }
})

//UPDATE
App.put('/update/users/:id',async (req,res) => {
    let {name,age,department}=req.body
    try{
        let sql=`UPDATE Student SET name=?,age=?,department=? WHERE id=?`
        await Db.query(sql,[name,age,department,req.params.id])
        res.status(201).json({
            success:true,
            message:"Data Updated Successfully"
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:`ErrorName:${err.name} ErrorMessage:${err.message}`
        })
    }
})

App.delete('/delete/users/:id',async (req,res) => {
    try{
        let Delete=`DELETE FROM Student WHERE id=?`
        await Db.query(Delete,[req.params.id])
        res.status(201).json({
            success:true,
            message:"Data Deleted"
        })
    }
    catch(err){
        res.status(500).json({
            success:false,
            message:`ErrorName:${err.name} ErrorMessage:${err.message}`
        })
    }
})

App.listen(process.env.PORT,()=>{
    console.log("Server Running Successfully");
       
})