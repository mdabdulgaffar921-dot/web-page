import React from 'react'
import Product from './Product'

const ProductData = (props) => {
    return (
        <div>
            {
                <div className="card" style={{width: "18rem"}}>
                    <img src= {props.productstore.image} className="card-img-top m-auto mt-2" style={{height: "249px", width: "219px"}} alt="..."/>
                        <div className="card-body">
                            <h5 className="card-title">{props.productstore.title.slice(0,49)}...</h5>
                            <p className="card-text">{props.productstore.description.slice(1,99)}</p>
                            <a href="#" className="btn btn-primary">Go somewhere</a>
                        </div>
                </div>
            }
        </div>
    )
}

export default ProductData