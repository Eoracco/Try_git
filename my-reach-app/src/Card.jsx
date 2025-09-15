
import profilepicture from './assets/pikachu.png'

function Card() {
    return (
        <div className="card">
            <img className="card_image" src={profilepicture} alt="profiles picture"></img>
            <h2 className="card_title">Chase Lin</h2>
            <p className="card_text">I love study and videos game</p>
        </div>
    )
}



export default Card