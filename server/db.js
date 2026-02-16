let sql=require('mysql2/promise')

let Db=sql.createPool({
    host:"localhost",
    user:"root",
    password:"",
    database:"Nodemysql"
})

async function CheckConnection() {
    try{
        let Connection=await Db.getConnection()
        console.log("Db Connected");
        Connection.release()
        
    }
    catch(err){
        console.log(`Db Not Connected ErrorMessage:${err.message}`);
        
    }
}

module.exports={Db,CheckConnection}