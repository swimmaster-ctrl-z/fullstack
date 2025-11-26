from django.contrib.auth import get_user_model
from rest_framework import serializers

from models import Profile, Challenge, ChallengeParticipant, Comment

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email"]


class ProfileSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Profile
        fields = [
            "id",
            "user",
            "nickname",
            "age",
            "sex",
            "bio",
            "avatar_color",
            "role",
        ]


class ChallengeSerializer(serializers.ModelSerializer):
    owner = UserSerializer(read_only=True)

    class Meta:
        model = Challenge
        fields = [
            "id",
            "owner",
            "title",
            "desc",
            "duration",
            "is_private",
            "create_time",
        ]


class ChallengeParticipantSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = ChallengeParticipant
        fields = [
            "id",
            "challenge",
            "user",
            "status",
            "progress",
            "is_owner",
            "join_time",
            "complete_time",
        ]


class CommentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = Comment
        fields = [
            "id",
            "challenge",
            "user",
            "text",
            "create_time",
        ]