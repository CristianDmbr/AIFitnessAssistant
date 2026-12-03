
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from django.contrib.auth import get_user_model

from .serializers import (
    RegistrationSerializer,
    CompleteUserSerializer,
    FitnessProfileSerializer,
    FitnessGoalsSerializer
)

from .models import FitnessGoals
from .tokens import EmailVerificationToken


User = get_user_model()


class RegistrationView(APIView):

    def post(self, request):
        serializer = RegistrationSerializer(data=request.data)

        if serializer.is_valid():
            user = serializer.save()

            return Response(
                {"message": "Registration Successful. Please verify email"},
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class VerificationView(APIView):

    def post(self, request):
        token = request.data.get("token")

        user_id = EmailVerificationToken.verify(token)

        if user_id is None:
            return Response(
                {"error": "Invalid or expired verification code"},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            user = User.objects.get(pk=user_id)

            if user.is_email_verified:
                return Response(
                    {
                        "message": "Email has already been verified",
                        "username": user.username,
                        "email": user.email,
                        "user_pk": user.pk
                    },
                    status=status.HTTP_200_OK
                )

            user.is_email_verified = True
            user.is_active = True
            user.save()

            return Response(
                {
                    "message": "Email verified successfully. Your account is now active.",
                    "username": user.username,
                    "email": user.email,
                    "user_pk": user.pk
                },
                status=status.HTTP_200_OK
            )

        except User.DoesNotExist:
            return Response(
                {"error": "User does not exist"},
                status=status.HTTP_404_NOT_FOUND
            )


# STEP 2: Complete Existing User Account

class CompleteUserView(APIView):

    def post(self, request):

        user_pk = request.data.get("user")

        try:
            user = User.objects.get(pk=user_pk)

        except (User.DoesNotExist, ValueError, TypeError):
            return Response(
                {"error": "User does not exist"},
                status=status.HTTP_404_NOT_FOUND
            )

        if not user.is_email_verified or not user.is_active:
            return Response(
                {"error": "Please verify your email before completing your account"},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = CompleteUserSerializer(
            user,
            data=request.data
        )

        if serializer.is_valid():
            serializer.save()

            return Response(
                {
                    "message": "User account successfully completed",
                    "username": user.username,
                    "first_name": user.first_name,
                    "last_name": user.last_name
                },
                status=status.HTTP_200_OK
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


# STEP 3: Create Fitness Profile

class FitnessProfileGroupAPI(APIView):

    def post(self, request):

        serializer = FitnessProfileSerializer(data=request.data)

        if serializer.is_valid():
            fitness_profile = serializer.save()

            return Response(
                {
                    "message": "Fitness Account Successfully Created",
                    "fitness_profile": serializer.data
                },
                status=status.HTTP_201_CREATED
            )

        print("FITNESS PROFILE VALIDATION ERRORS:", serializer.errors)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )


class AllFitnessGoalsAPI(APIView):

    def get(self, request):
        goals = FitnessGoals.objects.all()

        serializer = FitnessGoalsSerializer(goals, many=True)

        return Response(
            {"all_goals": serializer.data},
            status=status.HTTP_200_OK
        )
