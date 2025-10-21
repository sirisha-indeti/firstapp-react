import './Child.jsx'
function Child(props){
    console.log(props)
    return(
        <div className='parent'>
            good afternoon {props.name} {props.age}
       </div>
    )
}
export default Child
