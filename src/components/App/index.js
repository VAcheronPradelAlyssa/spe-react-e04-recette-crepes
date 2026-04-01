// == Imports npm

// == Imports depuis le projet
import Header from 'src/components/Header';
/* si le fichier a l'extension "js", pas la peine de préciser, Webpack
saura se débrouiller. ET si le fichier est index, pas besoin de préciser
son nom */
// => ici en fait on va chercher dans src/components/Ingredients/index.js
import Ingredients from 'src/components/Ingredients';
import Steps from 'src/components/Steps';

// == Imports depuis le même dossier
import './styles.css';

/*
Proposition de méthodologie
- intégration statique (utilisation de fausses données, pas de gestion des
  interactions utilisateur)
  - découpage en composants => tracer des rectangles sur la maquette
  - écriture du squelette avec des divs dans le composant App
  - écrire chaque composant : création dossier dans components (par exemple
    Header), avec deux fichiers dedans : index.js et par exemple header.scss

- dynamisation (vraies données, événements, etc)
*/

// on importe les données
import recipe from 'src/data/recipe';

// console.log(recipe);

// == Composant
// on désactive la règle ESLint (parce qu'on a une bonne raison de le faire
// ) => souris sur le code souligné, et "disable"
// eslint-disable-next-line react/function-component-definition
const App = () => (
  <div className="app">
    <Header
      title={recipe.title}
      author={recipe.author}
      difficulty={recipe.difficulty}
      image={recipe.thumbnail}
    />
    <Ingredients ingredients={recipe.ingredients} />
    <Steps steps={recipe.instructions} />
  </div>
);

// == Export
export default App;
