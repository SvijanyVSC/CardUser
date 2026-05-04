import '../src/Card.css'

function Card() {
  return <article className="card">
    <img src="https://picsum.photos/200/300" alt="image de profil utilisateur" />
    <h2>Pseudo : Robert2Niro</h2>
    <h3>Email: roro@gmail.com</h3>
    <p>Description : Je suis un passionné de films, surtout quand il y a une tête de cheval ! 🐴</p>

  </article>
  
}
export default Card