from django.contrib import admin
from django.urls import path, include

from .views import RegistrationView, VerificationView, AllFitnessGoalsAPI, FitnessProfileGroupAPI, CompleteUserView

urlpatterns = [
    path("register/", RegistrationView.as_view(), name = "register"),
    path("verify-email/", VerificationView.as_view(), name = "verify-email"),
    path("fitness-goals/", AllFitnessGoalsAPI.as_view(), name = "fitness_goals"),
    path("fitness-profile-creation/",FitnessProfileGroupAPI.as_view(), name = "fitness_profile_creation"),
    path(
    "complete-user/",
    CompleteUserView.as_view(),
    name="complete-user"
),

]