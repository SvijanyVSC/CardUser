import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './Card.jsx'

const user1 = {
  profil: "https://picsum.photos/seed/user1/200/300",
  pseudo: "RoroTheBert",
  email: "roro@gmail.com",
  description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio."
}

const user2 = {
  profil: "https://picsum.photos/seed/user2/200/300",
  pseudo: "Berny06",
  email: "Bern@live.fr",
  description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio."
}

const user3 = {
  profil: "https://picsum.photos/seed/user3/200/300",
  pseudo: "GgGégé81",
  email: "germaine@outlook.com",
  description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat voluptas neque distinctio."
}

function App() {
  return (
  <>
  <h1>Liste des utilisateurs</h1>
  < Card />
  </>
  )
}

export default App
