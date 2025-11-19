from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator


class SexChoices(models.TextChoices):
    MALE = "male", "Male"
    FEMALE = "female", "Female"

class RoleChoices(models.TextChoices):
    USER = "user", "User"
    ADMIN = "admin", "Admin"

class ParticipantStatusChoices(models.TextChoices):
    JOINED = "joined", "Joined"
    ACTIVE = "active", "Active"
    COMPLETED = "completed", "Completed"


class User(models.Model):
    nickname = models.TextField(unique=True)
    age = models.IntegerField(null=True, blank=True)
    sex = models.CharField(
        max_length=50,
        choices=SexChoices.choices,
        null=True,
        blank=True,
    )
    bio = models.TextField(null=True, blank=True)
    avatar_color = models.TextField(null=True, blank=True)
    password_hash = models.TextField()
    role = models.CharField(
        max_length=50,
        choices=RoleChoices.choices,
        default=RoleChoices.USER,
    )
    create_time = models.DateTimeField(auto_now_add=True)

class Session(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="sessions",
    )
    refresh_token = models.TextField(unique=True)
    expire_time = models.DateTimeField()
    create_time = models.DateTimeField(auto_now_add=True)

class Challenge(models.Model):
    owner = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="owned_challenges",
    )
    title = models.TextField()
    desc = models.TextField(null=True, blank=True)
    duration = models.IntegerField()
    is_private = models.BooleanField(default=False)
    create_time = models.DateTimeField(auto_now_add=True)


class ChallengeParticipant(models.Model):
    challenge = models.ForeignKey(
        Challenge,
        on_delete=models.CASCADE,
        related_name="participants",
    )
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="challenge_participations",
    )
    status = models.CharField(
        max_length=50,
        choices=ParticipantStatusChoices.choices,
        null=True,
        blank=True,
    )
    progress = models.IntegerField(
        default=0,
        validators=[MinValueValidator(0), MaxValueValidator(100)],
    )
    is_owner = models.BooleanField(default=False)
    join_time = models.DateTimeField(auto_now_add=True)
    complete_time = models.DateTimeField(null=True, blank=True)

    class Meta:
        unique_together = ("challenge", "user")

class Comment(models.Model):
    challenge = models.ForeignKey(
        Challenge,
        on_delete=models.CASCADE,
        related_name="comments",
    )
    user = models.ForeignKey(
        User,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="comments",
    )
    text = models.TextField()
    create_time = models.DateTimeField(auto_now_add=True)