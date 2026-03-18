import {Link} from 'react-router-dom'
import {products} from './data'

export default function NavMenu() {
    return(
        <nav>
            <ul>
                {
                products.map(
                    product => (
                        <li key={product.ProductID}>
                            <Link to={`/product/${product.ProductID}`}>{product.ProductName}</Link>
                        </li>
                    )
                )
                }
            </ul>
        </nav>
    )
}