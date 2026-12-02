# Muscle Group, Fitness Goal (Options), Experience Level, Equipment, Training days, Cutting or bulking, Age, Gender (Option)

import os
import json
import openai

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

def validate(workout):

    errors = []

    if len(workout["exercises"]) != 5:
        errors.append("The workout does not include 5 exercises.")

    if not ( 30 <= workout["workout_duration_in_minutes"] <= 300):
        errors.append("The workout is not adequetly timed")

    for exercise in workout["exercises"]:

        if not ( 2 <= exercise["sets"] <= 4 ):
            errors.append("Unadequiet amount of sets")
        
        if not ( 4 <= exercise["reps"] <= 20 ):
            errors.append("Unadequote amount of reps")

    return errors

client = OpenAI(
    api_key = os.getenv("OPEN_API_KEY")
)

def generate_specific_workout_plan(muscle_group, fitness_goal, experience, equipment_available, training_frequency, cuting_or_bulking, age, gender):
    try:
        response = client.responses.create(
        model = "gpt-5.5",
        input = f"""
                Please make a workout for today to train {muscle_group} today. Give me 5 exercisees.
        
                The person has the goal of {fitness_goal}.
                Their fitness experience is {experience}.
                The equipment available is {equipment_available}.
                The person trains {training_frequency} a week.
                The person is {cuting_or_bulking}.
                The person is {age} years old.
                The person is a {gender}.
                """,
        text = {
            "format" : {
                "type" : "json_schema",
                "name" : "workout_plan",
                "strict" : True,
                "schema" : {
                    "type" : "object",
                    "properties" : {
                        "workout_duration_in_minutes" : {"type" : "integer"},
                        "exercises" : {
                            "type" : "array",
                            "items" : {
                                "type" : "object",
                                "properties" : {
                                    "exercise" : {"type":"string"},
                                    "sets" : {"type":"integer"},
                                    "reps" : {"type":"integer"},
                                    "intensity" : {
                                        "type" : "string",
                                        "enum" : ["Beginner","Moderate","Advance"]
                                    },
                                    "rest_in_between_sets_minutes" : {"type":"integer"}
                                },
                                "required" : ["exercise","sets","reps","intensity","rest_in_between_sets_minutes"],
                                "additionalProperties" : False,
                            }
                        }
                    },
                    "required" : ["workout_duration_in_minutes","exercises"],
                    "additionalProperties" : False
                    }
                }
             }
        )
    except openai.AuthenticationError:
        print("Invalid API key or credentials")
    except openai.APIConnectionError:
        print("No Internet connection or connection failure.")
    except openai.APITimeoutError:
        print("Time Out error")
    except openai.RateLimitError:
        print("Rate limit reached")
    except json.JSONDecodeError as e:
        print(f"Error of decoding  status {e}")

    response = response.output_text
    final_version = json.loads(response)

    errors = validate(final_version)
    if not errors:
        print("No errors")
    else:
        print(errors)

    all_exercise = []
    for exercise in final_version["exercises"]:
        all_exercise.append(exercise["exercise"])
    
    print(all_exercise)

muscle_group = input("What muscle group would you like to train : ")

print("What are your fitness goals? :")
print("1. Lose weight.")
print("2. Gain muscle mass.")
print("3. Get fit.")
fitness_goal = input("")
if fitness_goal == "1":
    fitness_goal = "lose weight"
elif fitness_goal == "2":
    fitness_goal = "gain muscle mass"
elif fitness_goal == "3":
    fitness_goal = "get fit"

print("What is your experience level ?")
print("1. Beginner")
print("2. Moderate")
print("3. Advanced")
experience = input("")
if experience == "1":
    experience = "Beginner"
elif experience == "2":
    experience = "Moderate"
elif experience == "3":
    experience = "Advanced"

equipment_available = input("What equipment is available : ")

training_frequency = input("How often do you workout in a week : ")

cuting_or_bulking = input("Are you cutting or bulking ?")

age = input("How old are you ?")

print("What is your gender : ")
print("1. Female")
print("2. Male")
gender = input("")
if gender == "1":
    gender = "Female"
elif gender == "2":
    gender = "Male"

generate_specific_workout_plan(
    muscle_group,
    fitness_goal,
    experience,
    equipment_available,
    training_frequency,
    cuting_or_bulking,
    age,
    gender
)