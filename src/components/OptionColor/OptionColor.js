import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from '../Product/Product.module.scss';

const OptionColor = ({ color, currentColor, setCurrentColor }) => {
  return (
    <li>
      <button
        type="button"
        className={clsx(
          styles[`color${color[0].toUpperCase() + color.slice(1)}`],
          currentColor === color && styles.active
        )}
        onClick={() => setCurrentColor(color)}
      />
    </li>
  );
};

OptionColor.propTypes = {
  color: PropTypes.string.isRequired,
  currentColor: PropTypes.string.isRequired,
  setCurrentColor: PropTypes.func.isRequired,
};

export default OptionColor;
