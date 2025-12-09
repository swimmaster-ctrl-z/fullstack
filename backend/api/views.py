from django.contrib.auth import get_user_model
from rest_framework import filters, generics, permissions, viewsets
from rest_framework.exceptions import PermissionDenied

from .models import (
    Profile,
    Challenge,
    ChallengeParticipant,
    Comment,
    ParticipantStatusChoices,
)
from .serializers import (
    UserSerializer,
    UserCreateSerializer,
    ProfileSerializer,
    ChallengeSerializer,
    ChallengeParticipantSerializer,
    CommentSerializer,
)

User = get_user_model()


class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().select_related("profile").order_by("-date_joined")
    permission_classes = [permissions.AllowAny]
    filter_backends = [filters.SearchFilter]
    search_fields = ["username", "first_name", "last_name", "profile__nickname"]

    def get_serializer_class(self):
        if self.action == "create":
            return UserCreateSerializer
        return UserSerializer

    def get_object(self):
        obj = super().get_object()
        Profile.objects.get_or_create(user=obj, defaults={"nickname": obj.username})
        return obj


class ProfileViewSet(viewsets.ModelViewSet):
    queryset = Profile.objects.all()
    serializer_class = ProfileSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]


class ChallengeViewSet(viewsets.ModelViewSet):
    queryset = Challenge.objects.select_related("owner").order_by("-create_time")
    serializer_class = ChallengeSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        challenge = serializer.save(owner=self.request.user)
        ChallengeParticipant.objects.get_or_create(
            challenge=challenge,
            user=self.request.user,
            defaults={"is_owner": True, "status": ParticipantStatusChoices.JOINED},
        )


class ChallengeParticipantViewSet(viewsets.ModelViewSet):
    queryset = ChallengeParticipant.objects.select_related("challenge", "user")
    serializer_class = ChallengeParticipantSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.select_related("user").order_by("-create_time")
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def get_queryset(self):
        qs = super().get_queryset()
        challenge_id = self.request.query_params.get("challenge")
        if challenge_id:
            qs = qs.filter(challenge_id=challenge_id)
        return qs


class UserChallengesListView(generics.ListAPIView):
    serializer_class = ChallengeParticipantSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user_id = self.kwargs.get("user_id")
        return ChallengeParticipant.objects.filter(user_id=user_id).select_related(
            "challenge", "user", "challenge__owner"
        )


class UserChallengeUpdateView(generics.UpdateAPIView):
    serializer_class = ChallengeParticipantSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = ChallengeParticipant.objects.select_related("user")
    http_method_names = ["patch"]

    def perform_update(self, serializer):
        instance = self.get_object()
        if instance.user != self.request.user:
            raise PermissionDenied("Вы не можете обновлять чужой прогресс.")
        serializer.save()
