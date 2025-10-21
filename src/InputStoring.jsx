import React,{useState} from 'react'

export default function InputStoring() {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    function handleSubmit(){
        //console.log(email.target.value)
        setEmail(email.target.value)
    }
    function handlePassword(e){
        setPassword(e.target.value)
    }
    function handleEmail(e){
        setPassword(e.target.value)
    }
  return (
    <div>
      <input
         type="email"
         placeholder="enter Email"
         name='email'
         onChange={handleEmail}/>
         <input
           type='password'
           placeholder='Enter password'
           name="password"
           onChange={handlePassword}/>
           <button onClick={handleSubmit}>Click</button>
    </div>
  )
}
