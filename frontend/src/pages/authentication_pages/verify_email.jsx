import {useNavigate, useSearchParams} from "react-router-dom";

function VerifyEmail() {

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const token = searchParams.get("token");

    function HandleTokenVerification (){

        console.log("Button Clicked");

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
            if (!response.ok) {
                return response.json().then( data => {
                    console.error("Verification Failed",data)
                });
            }
            return response.json()
        })
        .then(data => {
            if (data && data.username && data.email){
                navigate("/complete-fitness-profile",{
                    state : {
                        "username" : data.username,
                        "email" : data.email,
                        "user_pk" : data.user_pk
                    }
                });
            }
        })
    }
    return (
        <div>
            <h1>Email Verification : </h1>
            <button onClick={HandleTokenVerification}>Confirm</button>
        </div>)
}
    
export default VerifyEmail;