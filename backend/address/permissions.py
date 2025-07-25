from rest_framework.permissions import BasePermission, SAFE_METHODS


class OwnerOrReadAndAdminEditOnly(BasePermission):
    def has_object_permission(self, request, view, obj):
        if hasattr(obj, 'user') and obj.user:
            return obj.user == request.user
        elif hasattr(obj, 'supermarket') and obj.supermarket:
            if request.method in SAFE_METHODS:
                return True
            return request.user.is_staff or request.user.is_superuser

        return True
