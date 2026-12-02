import { useState, } from "react";
import { useLocation } from "react-router-dom";

function CompleteFitnessProfile(){

    const location = useLocation();

    const [username, setUsername] = useState(
        location.state?.username || ""
    );

    const [email, setEmail] = useState(
        location.state?.email || ""
    );

    const [user_pk, setUserPk] = useState(
        location.state?.user_pk || ""
    );

    // User
    const [password, setPassword] = useState();
    const [confirm_password, setConfirmPassword] = useState();
    const [first_name, setFirstName] = useState();
    const [last_name, setLastName] = useState();
    const [date_joined, setDateJoined] = useState();

    // FitnessProfile
    const [gender, setGender] = useState();
    const [height, setHeight] = useState("");
    const [heightError, setHeightError] = useState("");
    const [date_of_birth, setDateOfBirth] = useState();
    const [physical_limitations, setPhysicalLimitations] = useState("");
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

            <div>
                <form>

                    <div>
                        <label>Password :  </label>
                        <input 
                            type="password" 
                            value={password}
                            onChange = {(event) => setPassword(event.target.value)}
                            />
                    </div>
                    <div>
                        <label><strong>Confirm Password :  </strong></label>
                        <input 
                            type="password" 
                            value={confirm_password}
                            onChange = {(event) => setConfirmPassword(event.target.value)}
                        />
                    </div>

                    <div>
                        <label>First Name :  </label>
                        <input 
                            type="text" 
                            value = {first_name}
                            onChange = {(event) => setFirstName(event.target.value)}
                        />
                    </div>

                    <div>
                        <label>Last Name :  </label>
                        <input 
                            type="text" 
                            value = {last_name}
                            onChange = {(event) => setLastName(event.target.value)}
                        />
                    </div>

                    <div>
                        <label>Gender :  </label>
                        <select value={gender} onChange ={(event) => setGender(event.target.value)}>
                            <option value="" id="" disabled>Choose a gender</option>
                            <option value="male" id = "male">Male</option>
                            <option value="female" id = "female">Female</option>
                        </select>
                    </div>

                    <div>
                        <label>Height <small>(cm)</small>:</label>

                        <input
                            type="text"
                            inputMode="decimal"
                            value={height ?? ""}
                            onChange={(event) => {
                                const value = event.target.value;

                                if (value === "") {
                                    setHeight("");
                                    setHeightError("");
                                    return;
                                }

                                // Maximum 3 digits before decimal and 2 after
                                const regex = /^\d{0,3}(\.\d{0,2})?$/;

                                if (!regex.test(value)) {
                                    setHeightError("Height can only have up to 2 decimal places.");
                                    return;
                                }

                                setHeight(value);

                                if (Number(value) > 250) {
                                    setHeightError("Height cannot exceed 250 cm.");
                                } else if (Number(value) < 50 && !value.endsWith(".")) {
                                    setHeightError("Height must be at least 50 cm.");
                                } else {
                                    setHeightError("");
                                }
                            }}
                            placeholder="e.g. 173.50"
                            required
                        />

                        {heightError && (
                            <p style={{ color: "red", fontSize: "13px" }}>
                                {heightError}
                            </p>
                        )}
                    </div>
                    
                    <div>
                        <label>Date Of Birth :  </label>
                        <input 
                            type="date" 
                            value = {date_of_birth}
                            onChange = {(event) => setDateOfBirth(event.target.value)}
                        />
                    </div>

                    <div>
                        <label>Physical Limitations :  </label>
                        <select value = {physical_limitations} onChange = {(event) => setPhysicalLimitations(event.target.value)}>
                            <option id = "" value="" disabled>Select physical limitations</option>

                            <option id="none" value="none">No known physical limitations</option>
                            <option id="mobility" value="mobility">Mobility limitations</option>
                            <option id="joint_problems" value="joint_problems">Joint problems</option>
                            <option id="back_problems" value="back_problems">Back problems</option>
                            <option id="neck_problems" value="neck_problems">Neck problems</option>
                            <option id="muscle_injuries" value="muscle_injuries">Muscle injuries</option>
                            <option id="ligament_injuries" value="ligament_injuries">Ligament injuries</option>
                            <option id="tendon_injuries" value="tendon_injuries">Tendon injuries</option>
                            <option id="chronic_pain" value="chronic_pain">Chronic pain</option>
                            <option id="arthritis" value="arthritis">Arthritis</option>
                            <option id="cardiovascular" value="cardiovascular">Cardiovascular conditions</option>
                            <option id="respiratory" value="respiratory">Respiratory conditions</option>
                            <option id="neurological" value="neurological">Neurological conditions</option>
                            <option id="balance_coordination" value="balance_coordination">Balance or coordination difficulties</option>
                            <option id="visual_impairment" value="visual_impairment">Visual impairment</option>
                            <option id="hearing_impairment" value="hearing_impairment">Hearing impairment</option>
                            <option id="limb_difference" value="limb_difference">Limb difference or amputation</option>
                            <option id="pregnancy_postpartum" value="pregnancy_postpartum">Pregnancy or postpartum considerations</option>
                            <option id="other" value="other">Other physical limitations</option>
                            <option id="prefer_not_to_say" value="prefer_not_to_say">Prefer not to say</option> 
                        </select>
                    </div>

                    <div>
                        {physical_limitations && (physical_limitations !== "none" && physical_limitations !== "prefer_not_to_say") && (
                            <div>
                                <label>Additional information :  </label>
                                <div>
                                    <textarea
                                        value = {physical_limitations_more_info}
                                        onChange = {(event) => setPhysicalLimitationsMoreInfo(event.target.value)}
                                        placeholder = "Please describe your physical limitations in more detail ..."
                                        rows = "4"
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <div>
                        <label>Fitness Goals : </label>
                    </div>

                </form>
            </div>

        </div>
    )
}

export default CompleteFitnessProfile;