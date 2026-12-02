import {useNavigate, useSearchParams} from "react-router-dom";

function VerifyEmail() {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token");

    function HandleTokenVerification (){
        const body = {
            "token" : token
        }

        fetch("http://localhost:8000/api/users/verify-email/",{
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(body)
        })
        .then(response => {
            if (response.ok) {
                navigate("/complete-fitness-profile", {
                    state : {
                        username : data.username,
                        email : data.email
                    }
                });
            }
        });
    
    return (
        <div>
            <h1>Email Verification : </h1>
            <button onClick={HandleTokenVerification}>Confirm</button>
        </div>)
    }
}
    
export default VerifyEmail();