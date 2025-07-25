from rest_framework.permissions import BasePermission


class OwnerOrAdminOnly(BasePermission):
    def has_object_permission(self, request, view, obj):
        if hasattr(obj, 'user') and obj.user:
            return obj.user == request.user
        elif hasattr(obj, 'supermarket') and obj.supermarket:
            return request.user.is_staff or request.user.is_superuser

        return True