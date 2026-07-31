import ProfileCard from './ProfileCard.jsx';


function ProfileContainer() {

const students = [
        {
            name: "Alice",
            age: 25,
            bio: "A software engineer who loves hiking."
        },
        {
            name: "Taylor",
            age: 30,
            bio: "A designer passionate about photography."
        }
    ];

    return(
        
        <div className="profileContainer">
            {students.map((student) => (<ProfileCard name={student.name} age={student.age} bio={student.bio} />))}
        </div>

    );
}
export default ProfileContainer;







// const ProfileContainer = () => {
//     const students = [
//         {
//             name: "Alice",
//             age: "25",
//             bio: "A software engineer who loves hiking."
//         },
//         {
//             name: "Taylor",
//             age: "30",
//             bio: "A designer passionate about photography."
//         }
//     ];

//     return(
//         <div>
//             <ProfileCard />
//         </div>
//     )

// }