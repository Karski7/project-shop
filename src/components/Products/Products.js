import { useState } from 'react';
import Product from '../Product/Product';
import productsData from '../../data/products';

const Products = () => {
  const [products] = useState(productsData);

  return (
    <section>
      {products.map(product => (
        <Product key={product.id} {...product} />
      ))}
    </section>
  );
};

export default Products;
