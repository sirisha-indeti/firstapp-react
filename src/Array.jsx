import React, {useState} from 'react'

export default function Array() {
    const[studentList,setStudentList]=useState([{id:1,name:Sirisha,age:23,class:12th,father:srinu},
      {id:2,name:gayatri,age:23,class:12th,father:srinu},{id:3,name:kavya,age:24,class:12th,father:brahmayya}])
  return (
    <div>
      <h1>StudentList</h1>
      {
        studentList.map((i)=>{
            <div key={i.id}>
            <p>ID:{i.id}</p> 
            <p>Name:{i.name}</p>
            <p>Age:{i.age}</p>
            <p>Class:{i.class}</p>
            <p>Father:{i.father}</p>

          </div>
        })
      }
    </div>
  )
}
