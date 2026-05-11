import './App.css'
import Card from './Card.jsx'

const USERS = [
  {
    image : "https://picsum.photos/200/200",
    pseudo: "RoroTheBert",
    email: "roro@gmail.com",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio.",
    sexe : "homme"
  },
  {
    image : "https://picsum.photos/200/200",
    pseudo: "GgGégé81",
    email: "germaine@outlook.com",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio.",
    sexe : "femme"
  },
  {
    image : "https://picsum.photos/200/200",
    pseudo: "Berny06",
    email: "Bern@live.fr",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio.",
    sexe : "non-binaire"
  }
]

function App() {
  return (
    <>
      {USERS.length > 0 ? <h1 onMouseOver={event => handleMouseOver(event, "border")} onMouseLeave={event =>handleMouseLeave(event, "border")}>Liste des utilisateurs</h1> : <h1 onMouseOver={event => handleMouseOver(event, "border")} onMouseLeave={event =>handleMouseLeave(event, "border")}>Aucun utilisateur à afficher</h1>}
      {USERS.length > 0 && <p>Il y a {USERS.length} utilisateurs inscrits</p>}
      {USERS.map((user,index)=>{
          return <Card key={index} user={user} />
      })}
    </>
  )
}

export default App

// 2) Faire en sorte, à l’aide de gestionnaire d’Evénement (onMouseOver et onMouseLeave), que
// la class HTML border soit ajoutée à un composant Card lorsqu’il est survolé par la souris, et
// que la class HTML border soit supprimer à un composant Card lorsque la souris quitte ce
// Composant