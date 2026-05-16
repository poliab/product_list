import { useState } from 'react'
import type { Product } from '../App'

type AddProductFormProps = {
  onAddProduct: (product: Omit<Product, 'id'>) => void
}

function AddProductForm({ onAddProduct }: AddProductFormProps) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [category, setCategory] = useState('')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!name || !price || !category) return

    onAddProduct({
      name,
      price: Number(price),
      category,
    })

    setName('')
    setPrice('')
    setCategory('')
  }

  return (
	<form
		onSubmit={handleSubmit}
		className='addProductForm'
	>
      <input
        type="text"
        placeholder="Назва товару"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Ціна"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <input
        type="text"
        placeholder="Категорія"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <button type="submit">Додати товар</button>
    </form>
  )
}

export default AddProductForm
