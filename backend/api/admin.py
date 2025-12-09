from django.contrib import admin
from .models import Challenge, ChallengeParticipant, Comment, Profile

@admin.register(Challenge)
class ChallengeAdmin(admin.ModelAdmin):
    list_display = ("id", "title", "owner", "duration", "is_private", "create_time")
    list_filter = ("is_private",)
    search_fields = ("title", "owner__username")

@admin.register(ChallengeParticipant)
class ChallengeParticipantAdmin(admin.ModelAdmin):
    list_display = ("id", "challenge", "user", "status", "progress", "is_owner")
    list_filter = ("status", "is_owner")

@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ("id", "challenge", "user", "create_time")
    search_fields = ("text",)