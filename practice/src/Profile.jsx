function Profile() {
    const name = "Mounika"
    const age = 19
    const isStudent = true
    return (
        <div>
            <p>Name:{name}</p>
            <p>my age: {age} </p>
            <p>{isStudent === true ? "I am student" : "I am not a student"}</p>
        </div>
    )
}
export default Profile;