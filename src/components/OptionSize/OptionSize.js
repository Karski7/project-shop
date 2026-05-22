import PropTypes from 'prop-types';
import clsx from 'clsx';
import styles from '../Product/Product.module.scss';

const OptionSize = ({ name, currentSize, setCurrentSize }) => {
  return (
    <li>
      <button
        type="button"
        className={clsx(currentSize === name && styles.active)}
        onClick={() => setCurrentSize(name)}
      >
        {name}
      </button>
    </li>
  );
};

OptionSize.propTypes = {
  name: PropTypes.string.isRequired,
  currentSize: PropTypes.string.isRequired,
  setCurrentSize: PropTypes.func.isRequired,
};

export default OptionSize;
