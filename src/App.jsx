import './App.css'
import Card from './Card.jsx'

const USERS = [
  {
    image : "https://picsum.photos/200",
    pseudo: "RoroTheBert",
    email: "roro@gmail.com",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio.",
    sexe : "homme"
  },
  {
    image : "https://picsum.photos/200",
    pseudo: "GgGégé81",
    email: "germaine@outlook.com",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio.",
    sexe : "femme"
  },
  {
    image : "https://picsum.photos/200",
    pseudo: "Berny06",
    email: "Bern@live.fr",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio.",
    sexe : "non-binaire"
  }
]

function App() {

  return (
    <>
      {USERS.length > 0 ? <h1>Liste des utilisateurs</h1> : <h1>Aucun utilisateur à afficher</h1>}
      {USERS.length > 0 && <p>Il y a {USERS.length} utilisateurs inscrits</p>}
      {USERS.map((user,index)=>{
          return <Card key={index} user={user} />
      })}
    </>
  )
}

export default App