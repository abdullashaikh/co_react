import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductsFailure, fetchProductsStart, fetchProductsSuccess } from './store/productSlice';

function App() {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);

  const getDataFromServer = async () => {
    dispatch(fetchProductsStart());
    try {
      const res = await axios.get('https://fakestoreapi.com/products');
      dispatch(fetchProductsSuccess(res.data));
    } catch (err) {
      dispatch(fetchProductsFailure(err.message));
    }
  };

  useEffect(() => {
    getDataFromServer();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return (
    <div className='flex gap-4 mb-4 flex-wrap'>
      {products.map((product) => (

        <div key={product.id}>
          {product.title}

          <img
            src={product.image}
            alt='Product Image'
            width={200}
            height={200}
            className="object-contain" />
        </div>
      ))}
    </div>
  );
}

export default App;
