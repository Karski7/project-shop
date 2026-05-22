import PropTypes from 'prop-types';
import Button from '../Button/Button';
import OptionColor from '../OptionColor/OptionColor';
import OptionSize from '../OptionSize/OptionSize';
import styles from '../Product/Product.module.scss';

const ProductForm = ({
  colors,
  sizes,
  currentColor,
  currentSize,
  setCurrentColor,
  setCurrentSize,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit}>
      <div className={styles.sizes}>
        <h3 className={styles.optionLabel}>Rozmiary</h3>

        <ul className={styles.choices}>
          {sizes.map(size => (
            <OptionSize
              key={size.name}
              name={size.name}
              currentSize={currentSize}
              setCurrentSize={setCurrentSize}
            />
          ))}
        </ul>
      </div>

      <div className={styles.colors}>
        <h3 className={styles.optionLabel}>Kolory</h3>

        <ul className={styles.choices}>
          {colors.map(color => (
            <OptionColor
              key={color}
              color={color}
              currentColor={currentColor}
              setCurrentColor={setCurrentColor}
            />
          ))}
        </ul>
      </div>

      <Button type="submit" className={styles.button}>
        <span className="fa fa-shopping-cart" />
      </Button>
    </form>
  );
};

ProductForm.propTypes = {
  colors: PropTypes.arrayOf(PropTypes.string).isRequired,
  sizes: PropTypes.arrayOf(PropTypes.shape({
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
  })).isRequired,
  currentColor: PropTypes.string.isRequired,
  currentSize: PropTypes.string.isRequired,
  setCurrentColor: PropTypes.func.isRequired,
  setCurrentSize: PropTypes.func.isRequired,
  onSubmit: PropTypes.func.isRequired,
};

export default ProductForm;
