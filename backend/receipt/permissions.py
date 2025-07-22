from rest_framework.permissions import BasePermission, SAFE_METHODS


class IsAdminOwnerReceipt(BasePermission):
    def has_object_permission(self, request, view, obj):
        return (
                request.user == obj.user or
                request.user.is_staff or
                request.user.is_superuser
        )


class IsAdminOwnerReceiptProduct(BasePermission):
    def has_object_permission(self, request, view, obj):
        return (
                request.user == obj.receipt.user or
                request.user.is_staff or
                request.user.is_superuser
        )
