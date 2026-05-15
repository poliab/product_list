
type Product = {
  id: number
  name: string
  price: number
  category: string
}

type ProductItemProps = {
  product: Product
}

function ProductItem({product}: ProductItemProps) {
	return (
	<div className='productItem'>
	  <h3>{product.name}</h3>
	  <p>Цена: {product.price}</p>
	  <p>Категория: {product.category}</p>
  </div>)
}

export default ProductItem