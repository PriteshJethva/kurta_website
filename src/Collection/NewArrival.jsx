import React from 'react'
import BestSeller from '../BestSeller/BestSeller'
import newArrivalProducts from './newArrivalProducts'

const NewArrival = () => {
  return <BestSeller products={newArrivalProducts} heading='New Arrival'/>
}

export default NewArrival
