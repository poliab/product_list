
import { useState } from 'react';
import './App.css'
import ProductList from './components/ProductList'
import AddProductForm from './components/AddProductForm';

export type Product = {
  id: number
  name: string
  price: number
  category: string
}

function App() {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Хліб", price: 30, category: "Випічка" },
    { id: 2, name: "Молоко", price: 60, category: "Молочні продукти" },
    { id: 3, name: "Яблука", price: 120, category: "Фрукти" },
    { id: 4, name: "Курка", price: 180, category: "М'ясо" },
    { id: 5, name: "Сир", price: 200, category: "Молочні продукти" },
    { id: 6, name: "Картопля", price: 25, category: "Овочі" },
  ])

  const addProduct = (newProduct: Omit<Product, 'id'>) => {
    const productWithId: Product = {
      id: Date.now(),
      ...newProduct,
    }

    setProducts([...products, productWithId])
  }

  return <div>
    <header>
      <h2>Product List</h2>
    </header>

    <AddProductForm onAddProduct={addProduct} />

    <ProductList items={products} />

    <footer>
      <p>Product List learning react</p>
    </footer>
  </div>
}

export default App
