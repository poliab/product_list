import ProductItem from './ProductItem'

type Product = {
	id: number
	name: string
	price: number
	category: string
}

type ProductListProps = {
	items: Product[]
}

function ProductList({ items }: ProductListProps) {
	
	return (
		<div className='productList'>
			{items.map((item) => (
				<ProductItem key={item.id} product={item} />
			))}
		</div>
	)
}

export default ProductList