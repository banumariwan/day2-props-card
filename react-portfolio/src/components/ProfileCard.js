import "./ProfileCard.css";



function ProfileCard({name,role,img}){
return(
<div className="profile-card">
<img src={img} alt={name} className="profile-img" />
<h2>{name}</h2>
<p>{role}</p>
</div>
);
}


export default ProfileCard