import PropTypes from 'prop-types';

// ici la définition du composant

// import du fichier SCSS, sinon Webpack n'en tiendra pas compte
import './header.scss';

// eslint-disable-next-line react/function-component-definition
const Header = ({
  title,
  difficulty,
  image,
  author,
}) => (
  <header className="header">
    <img
      className="header-image"
      alt=""
      src={image}
    />
    <div className="header-content">
      <h1 className="header-title">{title}</h1>
      <p className="header-info">{author} - {difficulty}</p>
    </div>
  </header>
);

/*
validation des props : on indique le type attendu pour chaque prop =>
comme ça si on a un bug parce qu'une prop est mal passée, on aura aussi un
message d'erreur pour pointer la prop qui pose problème
*/
Header.propTypes = {
  // nom de la prop : type attendu
  // title doit être une chaîne de caractères, et est obligatoire
  title: PropTypes.string.isRequired,
  difficulty: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  author: PropTypes.string.isRequired,
};

export default Header;
