import { useState, } from "react";
import { useLocation } from "react-router-dom";

function CompleteFitnessProfile(){

    const [location] = useLocation();

    const [username, setUsername] = useState(
        location.state?.username || ""
    );

    const [email, setEmail] = useState(
        location.state?.email || ""
    );

    // User
    const [password, setPassword] = useState();
    const [confirm_password, setConfirmPassword] = useState();
    const [first_name, setFirstName] = useState();
    const [last_name, setLastName] = useState();
    const [date_joined, setDateJoined] = useState();

    // FitnessProfile
    const [user_pk, setUserPk] = useState();
    const [gender, setGender] = useState();
    const [height, setHeight] = useState();
    const [date_of_birth, setDateOfBirth] = useState();
    const [physical_limitations, setPhysicalLimitations] = useState();
    const [physical_limitations_more_info, setPhysicalLimitationsMoreInfo] = useState();
    const [fitness_goal, setFitnessGoal] = useState();
    const [workout_preference, setWorkoutPreference] = useState();
    const [athletic_experience, setAthleticExperience] = useState();
    const [workouts_per_week, setWorkoutsPerWeek] = useState();
    const [workout_duration, setWorkoutDuration] = useState();
    
    return (
        <div>
            <h1>Complete Fitness Profile</h1>

            <h2>Username : {username}</h2>
            <h2>Email : {email}</h2>

        </div>
    )
}

export default CompleteFitnessProfile;