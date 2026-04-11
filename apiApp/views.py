from django.shortcuts import render
from .models import Blog
from .serializers import BlogSerializer
from rest_framework import viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.contrib.auth.models import User


# Create your views here.
class BlogViewset(viewsets.ModelViewSet):
    serializer_class = BlogSerializer

    def get_permissions(self):

        if self.action in ["list", "retrieve"]:
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAuthenticated]
        return [permission() for permission in permission_classes]

    def get_queryset(self):
        # queryset = Blog.objects.all()
        #! Filter by username
        username = self.request.query_params.get("author", "")  
        queryset = Blog.objects.raw('CALL GetBlogsByAuthor(%s)', [username])
        # if username is not None:
        #     queryset = queryset.filter(author__username=username)
        return queryset
    
    def perform_create(self, serializer):
        user=User.objects.get(id=self.request.data['author'])
        serializer.save(author=user)
