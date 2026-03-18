import {products} from './data'

export default function ProductDetail(props)
{
    const {id} = props
    const product = products.find(
        p => p.ProductID === parseInt(id)
    )
    
    return(
        <div>
            <h2>{product.ProductName}</h2>
            <p>{product.ProductDescription}</p>
            <p>Price: ${product.ProductPrice}</p>
        </div>
    )
}