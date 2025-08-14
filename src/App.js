import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import { useCart } from './hooks/useCart';
import { products } from './data/products';

function App() {
  const { updateQuantity, getTotalItems, getQuantity, getError } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header totalItems={getTotalItems()} />
      <ProductGrid 
        products={products}
        getQuantity={getQuantity}
        updateQuantity={updateQuantity}
        getError={getError}
      />
    </div>
  );
}

export default App;
