import React from 'react'
import { useState } from 'react'
import Axios from 'axios'
import { useEffect } from 'react'
import CountUp from 'react-countup'


function Users() {
  let [Users,setUsers]=useState([])
  async function GetUsers() {
    try{
        let Res=await Axios.get('http://localhost:5000/get/users')
        setUsers(Res.data.Data)
    }
    catch(err){
        console.log(err.response?.data?.message||err.message);
        
    }
  }

  useEffect(()=>{
    GetUsers()
  },[])

  let [updatename,setupdatename]=useState("")
  let [updateage,setupdateage]=useState("")
  let [updatedepartment,setupdatedepartment]=useState("")
  let [updateid,setupdateid]=useState()

  function updatefindid(id){
    let res=Users.find((x,y)=>{
        return x.id===id
    })
    if(res){
        setupdatename(res.name)
        setupdateage(res.age)
        setupdatedepartment(res.department)
        setupdateid(id)
    }
  }

  async function UpdateForm(e) {
    e.preventDefault()
    try{
        let Res=await Axios.put(`http://localhost:5000/update/users/${updateid}`,{
            name:updatename,
            age:updateage,
            department:updatedepartment,
            })
            alert(Res.data.message)
            GetUsers()
    }
    catch(err){
        console.log(err.response?.data?.message||err.message);
        
    }
  }

  async function DeleteFun(id) {
    try{
        let deleteData=await Axios.delete(`http://localhost:5000/delete/users/${id}`)
        GetUsers()
        alert(deleteData.data.message)
    }
    catch(err){
    console.log(err.response?.data?.message||err.message);
        
    }
  }

  let [name,setname]=useState("")
  let [age,setage]=useState("")
  let [department,setdepartment]=useState("")

  async function SendingData(e) {
    e.preventDefault()
    try{
      let res=await Axios.post('http://localhost:5000/add/users',{name,age,department})
      alert(res.data.message)
    }
    catch(err){
       console.log(err.response?.data?.message||err.message);
        
    }
  }
        

  return (
    <>

    <section className='container-fluid'>
    <div className="container">
    <div className="row">
    <div className="col-lg-6 mx-auto">
    <form onSubmit={(e)=>SendingData(e)}>
   
    <input type="text" className='form-control' placeholder='Name'  onChange={(e)=>setname(e.target.value)}/> <br /> <br />
   
    <input type="number" className='form-control' placeholder='age' onChange={(e)=>setage(e.target.value)} /> <br /> <br />
   
    <input type="text" className='form-control' placeholder='Department' onChange={(e)=>setdepartment(e.target.value)} /> <br /> <br />
   
    <input type="submit" className='form-control' />
    </form>
    </div>
    </div>
    </div>
    </section>

    <section className='container-fluid my-5'>
    <div className="container">
    <table className='table table-success'>
    <thead>
    <tr>
    <th>NAME</th>
    <th>AGE</th>
    <th>DEPARTMENT</th>
    <th>UPDATE</th>
    <th>DELETE</th>
    </tr>
    </thead>
    <tbody>
    {
       Users.map((x,y)=>{
        return(
            <tr key={x.id}>
            <td>{x.name}</td>
            <td>{x.age}</td>
            <td>{x.department}</td>
            <td><button className='btn btn-primary' data-bs-toggle='modal' data-bs-target='#updatemodal' onClick={()=>updatefindid(x.id)}>UPDATE</button></td>
            <td><button className='btn btn-danger' onClick={()=>DeleteFun(x.id)}>DELETE</button></td>
            </tr>
        )
       }) 
    }
    </tbody>
    </table>
    </div>
    </section>

    <br />
    <br />
    <br />
    <br />
    <br />

    <section>
    <div className="container">
    <CountUp start={0} end={2000} duration={5.5}/> <br />
    <CountUp start={0} end={1000} duration={5.5}/> <br />
    <CountUp start={0} end={3000} duration={5.5}/> <br />
    </div>
    </section>


    {/* MODAL FOR UPDATE */}
    <div className="modal" id='updatemodal'>
    <div className="modal-dialog">
    <div className="modal-content">
    <div className="modal-header">
    <h5 className="modal-title">Modal title</h5>
    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
      </div>
      <div className="modal-body">
       <form onSubmit={(e)=>UpdateForm(e)}>
       <input type="text" className='form-control' placeholder='Name' onChange={(e)=>setupdatename(e.target.value)} value={updatename} /> <br /> <br />
       <input type="number" className='form-control' placeholder='Age'  onChange={(e)=>setupdateage(e.target.value)} value={updateage} /> <br /> <br />
       <input type="text" className='form-control' placeholder='Department' onChange={(e)=>setupdatedepartment(e.target.value)}  value={updatedepartment}/> <br /> <br />
       <input type="submit" className='form-control' /> <br /> <br />
       </form>
      </div>
      <div className="modal-footer">
    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
       
      </div>
    </div>
  </div>
   </div>
    </>
  )
}

export default Users