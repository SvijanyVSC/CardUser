import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './Card.jsx'

const USER_ONE = {
  id: 1,
  profil: "https://picsum.photos/seed/user1/200/300",
  pseudo: "RoroTheBert",
  email: "roro@gmail.com",
  description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio."
}

const USER_TWO = {
  id: 2,
  profil: "https://picsum.photos/seed/user2/200/300",
  pseudo: "Berny06",
  email: "Bern@live.fr",
  description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio."
}

const USER_THREE = {
  id: 3,
  profil: "https://picsum.photos/seed/user3/200/300",
  pseudo: "GgGégé81",
  email: "germaine@outlook.com",
  description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio."
}

const USERS = [USER_ONE, USER_TWO, USER_THREE]

function App() {
  return (
    <ul>
      {USERS.map(card =>
        <li key={card.id}>
          <img src={card.image} alt="image de profil" /> 
          <h2>{card.pseudo}</h2> 
          <h3>{card.email} </h3>
          <p>{card.description}</p>
        </li>
        )}
    </ul>
  );
}

export default App

// Exercice 2 : Card User partie 3

// 2) Au sein du Composant App, retourner, grâce une boucle, l’affichage de chaque utilisateur
// sous forme de composant Card (ainsi, chaque Card ne sera plus affichée de manière
// individuelle). Ne pas oublier d’inclure une key à chaque Card.

// 3) Une fois fini, pusher sur le dépôt github et envoyer un MP pour m'avertir