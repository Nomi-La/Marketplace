from rest_framework.permissions import BasePermission


class OnlyAdminDelete(BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in ['DELETE']:
            return request.user.is_staff or request.user.is_superuser
        return True
