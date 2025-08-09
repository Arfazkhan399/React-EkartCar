import { Route, Routes } from 'react-router-dom';
import Users from './components/Users';
import Header from './components/Header';
import Products from './components/Products';
import Home from './components/Home';
import NotFound from './components/NotFound';
import Cart from './components/Cart';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

 
function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/users' element={<Users />} />
        <Route path="/products" element={<Products />}>
          {/* <Route path=":id" element={<ProductDetails />} /> */}

        </Route>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='*' element={<NotFound />}/>
      </Routes>
    </>
  );
}
 
export default App;