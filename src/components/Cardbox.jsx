import React from 'react'
import Card from './Card'
import cardData from '../carddata'

const Cardbox = () => {

  return (
    <div className="parent">
      {cardData.map((card)=>(
        <Card  name={card.name} img={card.img} title={card.title} theme={card.theme} pay={card.pay} status={card.status} s1={card.s1} s2={card.s2} s3={card.s3} s4={card.s4} description={card.description} />
      ))} 
    </div>
  )
}

export default Cardbox
