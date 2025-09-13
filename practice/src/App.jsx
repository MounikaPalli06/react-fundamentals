import ProductCard from "./ProductCard.jsx"
import Greeting from "./Greeting.jsx"
function App() {
   const productName="Himalaya"
   const price=200
  

  return (
   <>
   <Greeting receivedName={productName} price={price} isAvailable={false} />
   </>
  )
}

export default App
