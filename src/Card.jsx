import '../src/Card.css'

function Card({image,pseudo,email,description}) {
    function handleMouseOver(event, border){
      event.target.classList.add(border);
    }
    function handleMouseLeave(event, border) {
      event.target.classList.remove(border);
  
    }
  
  return <article className="card">
    <img src={image} alt="image de profil"  onMouseOver={event => handleMouseOver(event, "border")} onMouseLeave={event => handleMouseLeave(event, "border")} />
    <h2>{pseudo}</h2>
    <h3>{email}</h3>
    <p>{description}</p>
  </article>
  
}
export default Card

