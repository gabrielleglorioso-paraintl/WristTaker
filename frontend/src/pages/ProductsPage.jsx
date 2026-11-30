import '../App.css'

const products = [
  { id: 1, name: 'Classic Leather Watch', price: '₱2,499' },
  { id: 2, name: 'Midnight Steel Watch', price: '₱3,299' },
  { id: 3, name: 'Coastal Blue Watch', price: '₱2,899' },
]

function ProductsPage({ onBackHome }) {
  return (
    <main className="products-page">
      <button className="text-button" type="button" onClick={onBackHome}>
        ← Back to WristTaker
      </button>
      <h1>Our Watches</h1>
      <ul className="product-list">
        {products.map((product) => (
          <li key={product.id}>
            <span>{product.name}</span>
            <strong>{product.price}</strong>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default ProductsPage
