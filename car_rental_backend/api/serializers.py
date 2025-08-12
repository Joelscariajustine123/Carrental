from rest_framework import serializers
from .models import User, Car, Booking

class UserSerializer(serializers.ModelSerializer):
    """
    Serializer for the User model.
    """
    image = serializers.ImageField(max_length=None, use_url=True, required=False)

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password', 'image', 'is_owner')
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        user = User.objects.create_user(
            email=validated_data['email'],
            username=validated_data['username'],
            password=validated_data['password']
        )
        return user

class CarSerializer(serializers.ModelSerializer):
    """
    Serializer for the Car model.
    The 'owner' field is marked as read-only because it's set automatically
    on the backend from the authenticated user.
    """
    image = serializers.ImageField(max_length=None, use_url=True, required=False)

    class Meta:
        model = Car
        fields = '__all__'
        read_only_fields = ('owner',) # This line fixes the error

class BookingSerializer(serializers.ModelSerializer):
    """
    Serializer for the Booking model, with nested Car and User details.
    """
    car = CarSerializer(read_only=True)
    car_id = serializers.PrimaryKeyRelatedField(
        queryset=Car.objects.all(), source='car', write_only=True
    )
    user = UserSerializer(read_only=True)

    class Meta:
        model = Booking
        fields = ('id', 'user', 'car', 'car_id', 'pickup_date', 'return_date', 'total_price', 'status', 'created_at')

class DashboardStatsSerializer(serializers.Serializer):
    """
    Serializer for delivering dashboard statistics.
    """
    totalCars = serializers.IntegerField()
    totalBookings = serializers.IntegerField()
    pendingBookings = serializers.IntegerField()
    completedBookings = serializers.IntegerField()
    monthlyRevenue = serializers.DecimalField(max_digits=12, decimal_places=2)
    recentBookings = BookingSerializer(many=True)
