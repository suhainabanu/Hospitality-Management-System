from rest_framework.permissions import BasePermission, SAFE_METHODS
class ManagerOrReadOnly(BasePermission):
    """Authenticated staff can view; ADMIN and MANAGER roles can modify records."""
    def has_permission(self, request, view):
        if not request.user or not request.user.is_authenticated:
            return False
        if request.method in SAFE_METHODS:
            return True
        return getattr(request.user, 'role', '') in ('ADMIN', 'MANAGER') or request.user.is_superuser
