import PropTypes from 'prop-types';

import './steps.scss';

// React sait traiter un tableau d'éléments JSX => il faut dans ce cas
// ajouter une "clé" (une sorte d'identifiant) sur chaque élément
// on utilise la prop key

// eslint-disable-next-line react/function-component-definition
const Steps = ({ steps }) => (
  <ol className="steps">
    {steps.map((item) => (
      <li className="step" key={item}>
        {item}
      </li>
    ))}
  </ol>
);

Steps.propTypes = {
  // nom de la prop : type attendu
  // tableau qui contient des chaines de caractères
  steps: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default Steps;
