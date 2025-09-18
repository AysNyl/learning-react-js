import profilePic from './assets/Generated.png'

function Card(){
    return(
        <div className="card">
            <img className="card-image" src={profilePic} alt="profile picture"/>
            <h2 className='card-title'>Hello</h2>
            <p className='card-text'>I am an aspiring data scinetist</p>
        </div>
    );
}

export default Card