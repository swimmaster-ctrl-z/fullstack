from django.contrib.auth import get_user_model
from rest_framework import serializers

from .models import Profile, Challenge, ChallengeParticipant, Comment

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    age = serializers.SerializerMethodField()
    sex = serializers.SerializerMethodField()
    bio = serializers.SerializerMethodField()
    avatar_color = serializers.SerializerMethodField()
    nickname = serializers.SerializerMethodField()
    profile_id = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "age",
            "sex",
            "bio",
            "avatar_color",
            "nickname",
            "profile_id",
        ]

    def _profile_value(self, obj, field):
        profile = getattr(obj, "profile", None)
        return getattr(profile, field, None) if profile else None

    def get_age(self, obj):
        return self._profile_value(obj, "age")

    def get_sex(self, obj):
        return self._profile_value(obj, "sex")

    def get_bio(self, obj):
        return self._profile_value(obj, "bio")

    def get_avatar_color(self, obj):
        return self._profile_value(obj, "avatar_color")

    def get_profile_id(self, obj):
        profile = getattr(obj, "profile", None)
        return getattr(profile, "id", None) if profile else None

    def get_nickname(self, obj):
        profile = getattr(obj, "profile", None)
        if profile and profile.nickname:
            return profile.nickname
        return obj.username


class UserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["id", "username", "password", "first_name", "last_name", "email"]

    def create(self, validated_data):
        password = validated_data.pop("password")
        user = User(**validated_data)
        user.set_password(password)
        user.save()
        Profile.objects.get_or_create(
            user=user,
            defaults={"nickname": user.username},
        )
        return user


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
    joined = serializers.SerializerMethodField()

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
            "joined",
        ]

    def get_joined(self, obj):
        request = self.context.get("request")
        if request is None or not request.user.is_authenticated:
            return False
        return ChallengeParticipant.objects.filter(
            challenge=obj, user=request.user
        ).exists()


class ChallengeParticipantSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    challenge = ChallengeSerializer(read_only=True)
    challenge_id = serializers.PrimaryKeyRelatedField(
        source="challenge",
        queryset=Challenge.objects.all(),
        write_only=True,
        required=False,
    )

    class Meta:
        model = ChallengeParticipant
        fields = [
            "id",
            "challenge",
            "challenge_id",
            "user",
            "status",
            "progress",
            "is_owner",
            "join_time",
            "complete_time",
        ]
        read_only_fields = ["challenge", "user", "status", "is_owner", "join_time", "complete_time"]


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
