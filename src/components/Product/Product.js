import { useState, useMemo } from 'react';
import styles from './Product.module.scss';
import clsx from 'clsx';

const Product = ({ title, colors, name, sizes }) => {
  const [currentColor, setCurrentColor] = useState(colors[0]);
  const [currentSize, setCurrentSize] = useState(sizes[0]?.name || '');

  const currentPrice = useMemo(() => {
    const sizeData = sizes.find(size => size.name === currentSize);
    if (sizeData) {
      return sizeData.price;
    }
    return 0;
  }, [currentSize, sizes]);

  return (
    <article className={styles.product}>
      <div className={styles.imageContainer}>
        <img
          className={styles.image}
          alt={title}
          src={`${process.env.PUBLIC_URL}/images/products/shirt-${name}--${currentColor}.jpg`}
        />
      </div>

      <div>
        <header>
          <h2 className={styles.name}>{title}</h2>
          <span className={styles.price}>
            Cena: {currentPrice} $
          </span>
        </header>

        <div className={styles.sizes}>
          <h3 className={styles.optionLabel}>Rozmiary</h3>

          <ul className={styles.choices}>
            {sizes.map(size => (
              <li key={size.name}>
                <button
                  type="button"
                  className={clsx(currentSize === size.name && styles.active)}
                  onClick={() => setCurrentSize(size.name)}
                >
                  {size.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.colors}>
          <h3 className={styles.optionLabel}>Kolory</h3>

          <ul className={styles.choices}>
            {colors.map(color => (
              <li key={color}>
                <button
                  type="button"
                  className={clsx(
                    styles[`color${color[0].toUpperCase() + color.slice(1)}`],
                    currentColor === color && styles.active
                  )}
                  onClick={() => setCurrentColor(color)}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
};

export default Product;
