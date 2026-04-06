from django.urls import path, include
from .views import BlogViewset
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register("blogs", BlogViewset,basename="blog")

urlpatterns = [
    path("", include(router.urls)),
]
