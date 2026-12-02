import { useNavigate } from "react-router-dom";

function LoginPage(){

    const navigate = useNavigate();

    return(
        <div>
            <h2>Login Page</h2>

            <div>
                <button onClick={()=>{navigate("/register")}}><strong>Register</strong></button>
            </div>
        </div>
    )
}

export default LoginPage;