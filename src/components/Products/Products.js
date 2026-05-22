import Product from '../Product/Product';
import productsData from '../../data/products';

const Products = () => {
  return (
    <section>
      {productsData.map(product => (
        <Product
          key={product.id}
          title={product.title}
          name={product.name}
          colors={product.colors}
          sizes={product.sizes}
        />
      ))}
    </section>
  );
};

export default Products;