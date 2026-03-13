import React from 'react'
import CardDetails from './CardDetails'

const Card = ({students}) => {
  return (
    <div className="cardco">
        {
                students.map((elem,index)=>{
        return <CardDetails elem={elem} key={index}/>
    })
        }
    </div>

)
}

export default Card