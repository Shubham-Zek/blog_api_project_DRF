from django.urls import path
from . import views

urlpatterns = [
    path("home/", views.home, name="home"),
    path("add/", views.addBlog, name="addBlog"),
    path("blog/<pk>", views.blogDetail, name="detail"),
    path("edit/<pk>", views.editBlog, name="edit"),
    path("dashboard/", views.dashboard, name="dashboard"),
]
