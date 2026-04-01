import PropTypes from 'prop-types';

import './ingredients.scss';

// eslint-disable-next-line react/function-component-definition
const Ingredients = ({ ingredients }) => (
  <ul className="ingredients">
    {ingredients.map((item) => (
      <li className="ingredient" key={item.id}>
        <span className="quantity">{item.quantity} {item.unit}</span> {item.name}
      </li>
    ))}
  </ul>
);

Ingredients.propTypes = {
  // un tableau d'objets
  // on veut aussi vérifier les propriétés de l'objet (nom et type)
  ingredients: PropTypes.arrayOf(
    PropTypes.shape({
      // nom: type
      /* id: PropTypes.number.isRequired, */
      quantity: PropTypes.number.isRequired,
      unit: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
    }).isRequired,
  ).isRequired,
};

export default Ingredients;
