# Learning

# Normally client responses are read as <response.output_text> but we want it as a JSON structure so we can access individual information and use it for database records or REACT components.
- We need to define the JSON Schema we want, e.g. :
  - Define the fields, data types

I have made the same prompt of "Create me a muscle building workout excerise for a beginner"
The non schema has output a lot of text and pretty much made me a weekly 3 days plan.
Whereas the Schema response only replied with the fields I asked for.

# Why did the first response generate an entire workout plan?

e.g. No Schema
<default_response = client.responses.create(
    model="gpt-5.5",
    input="Create me a muscle building workout exercise for a beginner"
)>
- This is a natural language instruction, no predefined structure, no specified number of fields and no restrictions oh how to organse its answer. The model on its own decides that the best answer would be a Weekly training plan, advice and the different exercises. (It had more freedome over the response format and content).
  
e.g. With Schema
Schema : Standard for describing the structure and rules of JSON data.
<response = client.responses.create(
    model="gpt-5.5",
    input="Create me a muscle building workout excerise for a beginner",
    ########  text is the configurations of how the general response should be formatted
    text = {
        ######## Desired model's response
        "format" : {
            ######## the reason its json_schema and not regular json is because JSON schema allows us to define rules of which fields must exist, data types, overall structure the response must follow
            "type" : "json_schema",
            ######## Name is not for this response API but its the identifier for this JSON Schema Format. Names are used to distinguish between different schemas.
            "name" : "workout_exercise",
            ######## Indicates to JSON to enforce the contraints e.g. sets shoud be 3 not three.
            "strict" : True,
            ######## Actual JSON structure definition
            "schema" : {
                ########  Object allows us to do response["exercise"] once we have converted the response into JSON
                "type" : "object",
                "properties" : {
                    ######## Definition describing its expected data type.
                    "exercise" : {"type" : "string"},
                    "sets" : {"type" : "integer"},
                    "reps" : {"type" : "integer"},
                    "rest_seconds" : {"type":"integer"}
                },
                ########  Indicates which properties must be present in the response, if there is a property that is not mentioned, the property being filled is optional and not a priority.
                "required" : ["exercise","sets","reps","rest_seconds"],
                ######## Additional properties is if the model decides to give a property because it thinks its useful e.g. difficulty. If we set it to False then we don't expect another property from the API so just the described properties are included.
                "additionalProperties" : False
            }
        }
    }
)>
<# Convert JSON text into a Python Dictionary
workout = json.loads(json_text)
print(workout)
print("Specific workout " + workout["exercise"])>

With the text : { "strict" : True } we instruct that whatever it generates it need to fit this predefined structure.
"properties": {
    "exercise": {"type": "string"},
    "sets": {"type": "integer"},
    "reps": {"type": "integer"},
    "rest_seconds": {"type": "integer"}
}
Output : {'exercise': 'Goblet Squat', 'sets': 3, 'reps': 10, 'rest_seconds': 90}
And it can we accessed as an object because of the type : "object" <print("Specific workout " + workout["exercise"])>

# Handling API errors
What happens if :
- API key is invalid?
- Connection drops?
- Insufficient API credits?
- Sent too many requests?
- Cannot parse the response?

Common python exceptions :
- openai.AuthenticationError : Invalid API key
- openai.APIConnectionError : No Internet or connection Failure
- openai.APITimeoutError : Request time out
- openai.RateLimitError : Rate limit or usage limit
- openai.APIStatusError : API HTTP errors
- json.JSONDecoderError : Invalid JSON returned to Python

# Validating AI responses
Say we ask for five chest exercises and the output is:
\{
    "workout_duration_in_minutes": 60,
    "exercises": [
        {"exercise": "Bench Press", "sets": 3, "reps": 10, "intensity": "Moderate", "rest_between_sets": 90},
        {"exercise": "Incline Press", "sets": 3, "reps": 12, "intensity": "Moderate", "rest_between_sets": 90}
    ]
}
- Yes this is a valid JSON.
- Yes it matches the JSON Schema.
- But it DOES NOT satisfy the request for five exercies.

Schema checks the strucutre and data types. Python Validation will check whether the returned information meets the application's rules.

# Three levels of validation:
1. JSON Schema : Structure and data types e.g. sets must be an integer and exercise must be a string.
2. Python validation : Application rules e.g. workout must contain exactly 5 exercises.
3. Business rules : If the content makes sense e.g. reps and rest periods are within the acceptable limits.
(Valid JSON does not mean valid workout data)

Python Validation can include validation functions.

# Authentication Process
Uses AbstractUser model (Django's Custom User Model) that gives 

User Model ( Premade ) -> FitnessProfile Model ( Custom Made )
There is a seperate models integration ( One to One relationship ) : 
1. User Model (Authentication)
2. FitnessProfile(Manages information) 

Need to replace the Default auth_user with a new custom one.
Reset the development database.

# AbstractUser
AbstractUser contains the standard user fields (username, email, password, etc ...) and functionality. Not the actual User table.
Its like a blueprint Django uses for User model.

Since we have modified the User database using AbstractUser:
Use < User = get_user_model() > when wanting to access the user database that I made.
I also added <AUTH_USER_MODEL = 'users.User'> inside of the settings.py so Django knows.
users. is the folder where models.py is located

<
from django.contrib.auth import get_user_model

User = get_user_model()

new_user = User.objects.create_user(
    username="cristian",
    email="cristian@example.com",
    password="SecurePassword123!"
)>

So <get_user_model()> is used to get access to currently used User database.
We can then use:
User.objects.all()
User.objects.get(...)
User.objects.filter(...)
User.objects.create_user(...)
User.objects.create(...)
User.objects.delete()

With <AUTH_USER_MODEL = 'users.User'> in settings. When Django authentication system needs to know which user model to use, it will use the User model we made.

# Structure
1. Config is the main blueprint of the backend with settings and urls
2. Users app is responsible for users's authentication
3. I will have workout, nutrition and so on app to represent each aspect of the project.

# Generate Verification Tokens
Use the django.core.signing module.
Verification Token : unique piece of data that proves the person clicking the verification link received the email sent to the registered address.

Why use Django signing?
1. Allows for data cryptographically
2. It can include information such as user's ID
3. It can generate a signature using the Secret key
4. Modify an expiration period
(Token should not contain sensitive information)

Make a seperate tokens.py because its an independent functionality and its code will be easier to maintain.
We use the user ID to let Django know which user account the verification code belongs to.

# Understanding the registration Flow
1. User submits registration (Username and email address to the Django API)
2. Registration API receives the request (Passes the submitted data to serializer)
3. Serializer validates the data (Checks if email is already registered and prepares the data for creating a user)
4. Django creates an inactive account (Account exists but users can't sign in)
5. Generate an email verification token (Django Creates a token associated with the newly created user's ID)
6. Send verification email containing a link to that token.
7. User clicks verification link (Validate token and activate the account)

Main seperate components : tokens.py (Generate and validate verification tokens) and emails.py (Construct and send emails)

# In seetings.py
< import os
from dotenv import load_dotenv

load_dotenv(BASE_DIR.parent / ".env") >

 < import os > allows for operation system access e.g. environment variables.
 <load_dotenv> reads the .env file and its values for Python to access them.
 <load_dotenv(BASE_DIR.parent / ".env")>  construct the path to the env file so we can load the env variables.

 <EMAIL_HOST_USER = os.getenv("EMAIL_HOST_USER")
EMAIL_HOST_PASSWORD = os.getenv("EMAIL_HOST_PASSWORD")> this is from the os env variables.

# Understanding Tokens.py : 
# Why do we need a token?
If someone registers with an email and username how do we know that this person owns that email when anyone can enter someone else's email address. 
Solution : 
1. Generate a unique verification token.
2. Put that token inside an email link.
3. The user clicks the link.
4. Backend checks whether the token is valid.
5. If valid, we can verify the account.
   
So the token is a temporary credetials.
We have a tokens.py for all of the token related functions. 
<EmailVerificationToken> is a blueprint that relates functionality and data together.
The functionality:
1. def generate(user)
    EmailVerificationToken.generate(user)
2. def verify(token)
    EmailVerificationToken.verify(token)

<SALT = "users.email-verification">
Salt is an additional namespace for cryptographic signing. It identifies the purpose of a signature. Because we don't want a signature created for one purpose to be accidentall accepted for another purpose. In this case it separates our email verification signatures from other signatures used else where.

# <@staticmethod>
Is a Python concept. Normally methods inside classes operate on an instance of that class. e.g.
<Class Person:
    def introducte(self):
        print("Hello")
person = Person()
person.introduce()
>
So we created an person instance to access methods that work on this person instance.

But the token methods don't need an instance. They don't need to remember anything about a EmailVerificationToken object.
They need either a user or token input and return a result.
So that's why we can do <EmailVerificationToken.generate(user)> without a required object.

# Generate Token Method
<    @staticmethod
    def generate(user):
        return signing.dumps(
            {"user_id": user.pk},
            salt=EmailVerificationToken.SALT
        ) >
This function expects a user object.
<user = User.objects.get(username = "cristian")>
This user objects contains a pk field
<signing.dumps()> takes data and produces a signed string using the data we give.
e.g. 
<return signing.dumps(
            {"user_id": user.pk},
            salt=EmailVerificationToken.SALT
        )>
We add the user's pk as a one of the parameters and we use the SALT object we created at the beggining of the class definition.<salt=EmailVerificationToken.SALT> is just the class name and the SALT property.

# Understanding verify()
Receives the token from the verification link and signing.loads() attempts to verify the signature and retrieve the original data.
<data = signing.loads(
    token,
    salt=EmailVerificationToken.SALT,
    max_age = 60 * 60 * 24
)>
The three arguments : 
- token : The signed string we received
- salt : Must match the salt used when generating it.
- max_age : Maximum age of the token in seconds (60 * 60 * 24 = 60 seconds * 60 minutes times 24 hours) token expires in 24 hours

If signing (Process of authentication of a string) fails it will return a None and a BadSignature error.

# Understanding emails.py
<from django.core.mail import send_mail> Django provides a function called send_mail which helps with email functionality
<from django.conf import settings> Gives access to our project settings so we can acces the protocols we have set for Email work. Don't get it confused with the .env variables. .env holds the variables and settings.py sets the email protocols which we can use <settings.DEFAULT_FROM_EMAIL>

Notice how send_verification_email is a function and not a class. Whereas EmailVerificationToken is a class of all functions we need related to email verification process.

<def send_verification_email(user, token):> 
- user : account that just registerd
- token : verification token we generated earlier

# <verification_link = (
    f"http://localhost:5173/verify-email/?token={token}"
)>

Uses the send_mail() function to generate a email.
We use an array for recipient_list since it could be more than one.

Signing : Protects integegrity and authenticity, allows to detect modification, requires signature verification.
SALT : is like a label for why we need the link. Its just a string.

Why do we have this in serializers:
<transaction.on_commit(
            lambda: send_verification_email(user, token)
        )>
A transaction is a group of database operations that are treated as one logical unit.
Code above just indicates to execute this function after the current database transaction successfully commits.
Without transaction.on_commit the user will receive an email when the account has not even been commited in the database.

# React Router concept of state and useLocation
How React Router allows one page to send information to another page without putting that information in the URL. 
e.g. We have a verify_email which verifies the link and once that's done we can return something like
{
    "message": "Email verified successfully.",
    "username": "cristian123",
    "email": "cristian@example.com"
}

We want to navigate to CompleteFitnessProfile and display the username and email. 
There are two seperate components. (Variables inside of verify_email aren't accessible inside the CompleteFitnessProfile page).
navigate(): navigates the user to the component registed at what we enter the address but we can also pass a second argument.
navigate("/complete-fitness-profile", {
    state: {
        username: "cristian123",
        email: "cristian@example.com"
    }
});
1. First Argument : destination URL
2. State : Additional information you want to send with the navigation. (A small package of information to the navigation)
   
state isn't a special JavaScript concept, its a React Router's navigate() concept.

useLocation() : on the receiving side <import { useLocation } from "react-router-dom";> 
It's purpose is to give your component information about the current location in the application.
e.g.
- Path name
- State (information passed throguh navigation)

<const location = useLocation();> React Router, give me location information for the page im currently on.
location now holds :
{
    pathname: "/complete-fitness-profile",
    search: "",
    hash: "",
    state: {
        username: "cristian123",
        email: "cristian@example.com"
    }
}

# The two methods allowing to pass information from one page to another.
1. URL parameter : information is included in the URL itself.
   - <http://localhost:5173/complete-fitness-profile?username=cristian&email=test@gmail.com>
   - We can use the useSearchParams to get the values < const username = searchParams.get("username");>
   - useSearchParams() is designed to read query parameters
     - Best For : filters, search queries, IDS
2. Navigation State : information is attatched to the navigation without appearing in the URL.
   - <http://localhost:5173/complete-fitness-profile> URL remains the same without the username and email
   - We can retrieve the information attatched to the navigation.
   - Temporary information passed between pages.

# userParams useSearchParams
1. URL path parameters : 
fitnessapp.com/exercises/25 with
<Route
    path="/exercises/:exerciseId"
    element={<ExerciseDetails />}
/>

extract the url parameter : <const { exerciseId } = useParams();>
2. URL query parameters:
<fitnessapp.com/exercises?muscle=chest&difficulty=beginner>
<    const [searchParams] = useSearchParams();

    const muscle = searchParams.get("muscle");
    const difficulty = searchParams.get("difficulty");>

# URL parameter vs URL query parameter
1. URL parameter : Which resource is wanted
2. Query parameters : change how a collection of resources is displayed