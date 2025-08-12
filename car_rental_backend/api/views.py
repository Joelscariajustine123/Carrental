from rest_framework import viewsets, permissions, status, generics
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from django.utils import timezone
from django.db.models import Sum, Q
import datetime
from .models import User, Car, Booking
from .serializers import UserSerializer, CarSerializer, BookingSerializer, DashboardStatsSerializer

class RegisterView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserSerializer(user).data
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        user = authenticate(email=email, password=password)
        if user:
            refresh = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresh),
                'access': str(refresh.access_token),
                'user': UserSerializer(user).data
            })
        return Response({'detail': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

class UserDetailView(generics.RetrieveUpdateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user

class CarViewSet(viewsets.ModelViewSet):
    serializer_class = CarSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        user = self.request.user

        if self.action in ['update', 'partial_update', 'destroy']:
            if user.is_authenticated:
                return Car.objects.filter(owner=user)
            return Car.objects.none()

        if self.action == 'list' and 'manage' in self.request.path:
            if user.is_authenticated:
                return Car.objects.filter(owner=user)
            return Car.objects.none()

        # --- This is the new logic for public car lists ---
        queryset = Car.objects.filter(is_available=True)
        
        pickup_date_str = self.request.query_params.get('pickup_date')
        return_date_str = self.request.query_params.get('return_date')

        if pickup_date_str and return_date_str:
            try:
                pickup_date = datetime.datetime.strptime(pickup_date_str, '%Y-%m-%d').date()
                return_date = datetime.datetime.strptime(return_date_str, '%Y-%m-%d').date()

                # Find bookings that conflict with the selected date range
                conflicting_bookings = Booking.objects.filter(
                    status='confirmed'
                ).filter(
                    Q(pickup_date__lte=return_date) & Q(return_date__gte=pickup_date)
                )
                
                # Get the IDs of cars that have these conflicting bookings
                conflicting_car_ids = conflicting_bookings.values_list('car_id', flat=True)

                # Exclude these cars from the list of available cars
                queryset = queryset.exclude(id__in=conflicting_car_ids)
            except (ValueError, TypeError):
                # If date format is invalid, ignore the filter and return all available cars
                pass
        
        return queryset

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.is_authenticated:
            if user.is_owner:
                return Booking.objects.filter(car__owner=user)
            else:
                return Booking.objects.filter(user=user)
        return Booking.objects.none()

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class DashboardStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        if not user.is_owner:
            return Response(
                {"detail": "You do not have permission to perform this action."},
                status=status.HTTP_403_FORBIDDEN
            )

        now = timezone.now()
        cars = Car.objects.filter(owner=user)
        bookings = Booking.objects.filter(car__owner=user)
        
        monthly_revenue_agg = bookings.filter(
            status='confirmed',
            created_at__year=now.year,
            created_at__month=now.month
        ).aggregate(total=Sum('total_price'))['total']

        stats_data = {
            'totalCars': cars.count(),
            'totalBookings': bookings.count(),
            'pendingBookings': bookings.filter(status='pending').count(),
            'completedBookings': bookings.filter(status='confirmed').count(),
            'monthlyRevenue': monthly_revenue_agg or 0,
            'recentBookings': bookings.order_by('-created_at')[:5]
        }
        
        serializer = DashboardStatsSerializer(instance=stats_data, context={'request': request})
        return Response(serializer.data)
