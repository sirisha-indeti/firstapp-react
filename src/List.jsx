import React, { useState } from 'react'

export default function List() {
    const[employeeList,setEmployeeList]=useState([{id:1,name:"sirisha", age:23,salary:25000},{id:2,name:"gayatri", age:24,salary:55000}])


  return (
    <div>
        <h1>EmployeeList</h1>
        {
          employeeList.map((i)=>(
            <div key={i.id}>
            <p>ID:{i.id}</p> 
            <p>Name:{i.name}</p>
            <p>Age:{i.age}</p>
            <p>Salary:{i.salary}</p>
          </div>
        
        ))
        }
     </div>
  )
}
