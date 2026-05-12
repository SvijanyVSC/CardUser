import './Card.css'
import { useState } from "react";

    function Like() {
      const [count, setCount] = useState(42)

      function handleClick(event) {
        event.target.classList.toggle('like')
        console.log(event.target.classList.contains('like'))
        if (event.target.classList.contains('like')) {
            setCount(count + 1);
        }
        else{
          setCount(count - 1);
        }
    }
    
    return <div>
        <div className='round' onClick={ event => handleClick(event) }>{count}</div>
    </div>
    }

function Card({user}){
    function handleMouseOver(event){
        event.target.classList.add("border")
    }

    function handleMouseLeave(event){
        event.target.classList.remove("border")
    }

    return <article className={"card "+user.sexe} onMouseOver={event => handleMouseOver(event)} onMouseLeave={event => handleMouseLeave(event)}>
        <img src={user.image} alt="avatar utilisateur" onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()} />
        <h2 onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()}>{user.pseudo}</h2>
        <h3 onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()}>{user.email}</h3>
        <p onMouseOver={event => event.stopPropagation()} onMouseLeave={event => event.stopPropagation()}>{user.description}</p>
        <Like />
    </article>
}

export default Card

// COMPTEUR DE LIKE :

// 1) Créer un nouveau composant Like()

// 2) Donner à ce composant un nouvel état local like initialisé avec un nombre ( par exemple : 42 )

// 3) Faire que ce composant retourne une <div> contenant :
// une autre <div> ( à styliser dans un fichier css pour la rendre ronde et de fond gris). Lui
// donner un événement onClick qui appellera une fonction handleClick en lui passant un
// paramètre event ( onClick={ event => handleClick(event) } )
// l’affichage de l’état local like accompagné de la mention likes

// 4) Dans le composant Like(), créer la fonction handleClick() qui aura event en paramètre. Cette
// fonction fera un toggle() de la class HTML .like sur la cible de l’event
// ( event.target.classList.toggle(‘like’) ). Puis elle vérifie :
// si la cible de event contient la class like, alors elle ajoute 1 à l’état local like
// ( if(event.target.classList.contains(‘like’) )
// sinon, elle soustrait 1 à l’état local like

// 5) Intégrer ce nouveau Composant au rendu de votre Composant Card
