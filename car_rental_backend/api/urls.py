from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    RegisterView, LoginView, UserDetailView,
    CarViewSet, BookingViewSet, DashboardStatsView
)

router = DefaultRouter()
router.register(r'cars', CarViewSet, basename='car')
router.register(r'bookings', BookingViewSet, basename='booking')

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/login/', LoginView.as_view(), name='login'),
    path('auth/user/', UserDetailView.as_view(), name='user-detail'),
    path('dashboard-stats/', DashboardStatsView.as_view(), name='dashboard-stats'),
    path('manage/cars/', CarViewSet.as_view({'get': 'list'}), name='manage-cars'),
    path('owner/bookings/', BookingViewSet.as_view({'get': 'list'}), name='owner-bookings'),
    path('', include(router.urls)),
]
