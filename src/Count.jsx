import react, { useState } from 'react'
import './Count.css'

const Count = () => {
   
  let [value,setvalue] = useState(0)
  
  let inf=()=>{
  //  if (value<10) {
    //  setvalue(value+1)
     setvalue(prev=>prev+1)
  //  }
  }
  let dec=()=>{
    if (value>1) {
      setvalue(value-1)
    }
  }
  let clear=()=>{
   setvalue(0)
  }

 return(
    <>
     
     <div className="cnt">
         <div className="count">
       <h1>Count</h1>
      <div className='val'>{value}</div>
      <button className='dec' onClick={dec}>-</button>
      <button className='inc' onClick={inf}>+</button>
      {value != 0 && <button className='cl' onClick={clear}>C</button>}
      <span className='v'>{value>5 ? "Greater than 5":"Less than 5"}</span>
      </div>
     </div>
      
      </>
    )
}

export default Count