import '../src/Card.css'

function Card({image,pseudo,email,description}) {
  return <article className="card">
    <img src={image} alt="image de profil" />
    <h2>{pseudo}</h2>
    <h3>{email}</h3>
    <p>{description}</p>
  </article>
  
}
export default Card

// 2) Dans le fichier Card.jsx, enlever la source de l’image, le pseudo, l’email et la description
// (conserver les balises malgré tout)
// 3) A la place, utiliser une props :
// image pour la source de l’image,
// pseudo pour le pseudo de l’utilisateur
// email pour l’email de l’utilisateur
// description pour la description de l’utilisateur

// 4) Au début du fichier App.jsx, créer 3 constantes USER différents (avec un nom différent).
// Chaque constante est un objet possédant une profil, un pseudo, un email, et une
// description (choisir les valeurs pour chaque objet)

// 5) Faire ne sorte que le Composant App affiche chaque objet USER en utilisant le composant
// Card