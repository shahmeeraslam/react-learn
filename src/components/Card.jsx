import { RiDeviceRecoverFill } from '@remixicon/react'
import React from 'react'
const Card = (props) => {
  return (
    <div className='card'>
      <div className="top"> 
       <button>{props.status}</button>
        <h3>{props.pay}</h3>       
      </div>
      <div className="center">
        <img src={props.img} alt="" />
        <div className="center_text">
            <h2>{props.name}</h2>
            <p>{props.title}</p>
            <h3> 
              {props.theme}</h3>
        </div>
        <div className="center_btm">
            <button>{props.s1}</button>
            <button>{props.s2}</button>
            <button>{props.s3}</button>
            <button>{props.s4}</button>           
        </div>
      </div>
      <div className="buttom">
        <p>{props.description}</p>
        <button>view profile</button>
      </div>
    </div>
  )
}

export default Card
