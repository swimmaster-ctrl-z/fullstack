"""
URL configuration for just_challenge_it project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from api.views import (
    ProfileViewSet,
    ChallengeViewSet,
    ChallengeParticipantViewSet,
    CommentViewSet,
    UserViewSet,
    UserChallengesListView,
    UserChallengeUpdateView,
)

router = DefaultRouter()
router.register(r"users", UserViewSet, basename="user")
router.register(r"profiles", ProfileViewSet)
router.register(r"challenges", ChallengeViewSet)
router.register(r"participants", ChallengeParticipantViewSet)
router.register(r"comments", CommentViewSet)

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path(
        "api/users/<int:user_id>/challenges/",
        UserChallengesListView.as_view(),
        name="user_challenges",
    ),
    path(
        "api/user-challenges/<int:pk>/",
        UserChallengeUpdateView.as_view(),
        name="user_challenge_update",
    ),
    path("api/", include(router.urls)),
]
