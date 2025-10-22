import ProfileCard from "./components/ProfileCard";



function App(){
const profiles = [
{
name : "Banu",
role : "Software Engineer",
img :"https://via.placeholder.com/150" ,
},

{
name : "Ali",
role : "Teacher",
img :"https://via.placeholder.com/150",
}
]

return (
    <div
      style={{
        display: "flex",
        gap: "1.5rem",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f5f6fa",
      }}
    >

    {profiles.map((person, index) => (
    <ProfileCard
    key = {index}
    name = {person.name}
    role = {person.role}
    img = {person.img}
    />
    ))}
    </div>
    );



}

export default App