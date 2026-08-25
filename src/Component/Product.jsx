import React, { useEffect, useState } from 'react'
import ProductData from './ProductData'
import Productshodow from './Productshodow'

const Product = () => {

    let [productl, setproduct] = useState([])
    let [shimmerproduct, setshimmerproduct] = useState(true)
    async function Productfun() {
        let data = await fetch("https://fakestoreapi.com/products")
        let jsondata= await data.json()
        setproduct(jsondata)
        setshimmerproduct(false)
    }

    useEffect(() =>{Productfun()},[])

  return (
    <div>
        <h2>Card</h2>
        {shimmerproduct &&  <Productshodow/>}
        <div className='d-flex gap-2 flex-wrap'>
            {
                productl.map((productitem) => (<ProductData key = {productitem.id} productstore = {productitem}/>))
            }
        </div>
    </div>
  )
}

export default Product