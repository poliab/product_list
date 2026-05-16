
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
	  <p>Ціна: {product.price}</p>
	  <p>Категорія: {product.category}</p>
  </div>)
}

export default ProductItem