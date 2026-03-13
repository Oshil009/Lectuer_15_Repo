import React from 'react'
import myImages from '../assets/OIP.jpg'
const CardDetails = ({elem,index}) => {
  return (
    <div className='divCard'>CardDetails
        <ul>
            <li key={index}>{elem}</li>
        </ul>
        <img src={myImages} alt="aaaa" />
    </div>
    
  )
}

export default CardDetails