import React, {useState}from 'react'

export default function StoringData() {
    const [name,setName]=useState("React")
    const [year,setYear]=useState(2008)
    const [mySelf,setMySelf]=useState({name:"ravi",age:27,gender:"male"})
    const [marks,setMarks]= useState([12,33,26,98,67])
  return (
    <div>
      <h1>from storing data</h1>
      <p>{name}{year}</p>
      <p>Name:{mySelf.name} Age:{mySelf.age}</p>
      {/*<p>{marks[0]}{marks[1]}{marks[2]}</p> */}
      {
        marks.map((i)=>(
            <div>
           <span>{i} </span>
           </div>
        ))
      }
    </div>
  )
}
   
export function SecondComponent() {
    return(
        <div>
            second component
        </div>
    )

}



