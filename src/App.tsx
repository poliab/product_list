
import './App.css'
import ProductList from './components/ProductList'

function App() {
  const products = [
    { id: 1, name: "Хліб", price: 30, category: "Випічка" },
    { id: 2, name: "Молоко", price: 60, category: "Молочні продукти" },
    { id: 3, name: "Яблука", price: 120, category: "Фрукти" },
    { id: 4, name: "Курка", price: 180, category: "М'ясо" },
    { id: 5, name: "Сир", price: 200, category: "Молочні продукти" },
    { id: 6, name: "Картопля", price: 25, category: "Овочі" },
  ];

 
  return <div>
    <header>
      <h2>Product List</h2>
    </header>

    <ProductList items={products} />

    <footer>
      <p>Product List learning react</p>
    </footer>
  </div>
}

export default App
