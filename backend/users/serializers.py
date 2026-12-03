
from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.db import transaction

from .tokens import EmailVerificationToken
from .emails import send_verification_email
from .models import FitnessProfile, FitnessGoals


User = get_user_model()


# STEP 1: Initial Registration
# Creates a User with username and email, then sends verification email.

class RegistrationSerializer(serializers.ModelSerializer):

    class Meta:
        model = User
        fields = [
            "username",
            "email"
        ]

    def validate_email(self, value):
        if User.objects.filter(email__iexact=value).exists():
            raise serializers.ValidationError(
                "This email is already registered"
            )

        return value.lower()

    def create(self, validated_data):

        user = User(
            **validated_data,
            is_email_verified=False,
            is_active=False
        )

        user.set_unusable_password()
        user.save()

        token = EmailVerificationToken.generate(user)

        transaction.on_commit(
            lambda: send_verification_email(user, token)
        )

        return user


# STEP 2: Complete User Account
# Updates the existing User with password, first name and last name.

class CompleteUserSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True,
        validators=[validate_password]
    )

    confirm_password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = [
            "password",
            "confirm_password",
            "first_name",
            "last_name"
        ]

    def validate(self, data):

        if data["password"] != data["confirm_password"]:
            raise serializers.ValidationError({
                "confirm_password": "Passwords do not match"
            })

        return data

    def update(self, instance, validated_data):

        validated_data.pop("confirm_password")

        password = validated_data.pop("password")

        instance.set_password(password)

        for field, value in validated_data.items():
            setattr(instance, field, value)

        instance.save()

        return instance


# STEP 3: Create Fitness Profile

class FitnessProfileSerializer(serializers.ModelSerializer):

    class Meta:
        model = FitnessProfile
        fields = [
            "user",
            "gender",
            "height_cm",
            "date_of_birth",
            "physical_limitations",
            "physical_limitations_more_info",
            "fitness_goal",
            "workout_preference",
            "athletic_experience",
            "workouts_per_week",
            "workout_duration"
        ]


# Retrieve Available Fitness Goals

class FitnessGoalsSerializer(serializers.ModelSerializer):

    class Meta:
        model = FitnessGoals
        fields = [
            "id",
            "name"
        ]
