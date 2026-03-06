import profilePic from './assets/profile.jpg'
function Card(){
return(
    <div className="card">
<img src={profilePic} alt="Profile Picture" />
<h2>Anuj Kumar</h2>
<p>I started learning react</p>
    </div>
)
}
export default Card