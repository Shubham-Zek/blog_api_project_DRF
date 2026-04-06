from rest_framework import serializers
from .models import Blog
from django.contrib.auth.models import User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id","username"]

class BlogSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    class Meta:
        model = Blog
        fields = "__all__"

    # def create(self, validated_data):
    #     author_data= validated_data.pop('author')
    #     print(author_data)
    #     author = User.objects.get(author_data)
    #     blog=Blog.objects.create(author=author,**validated_data)
    #     return blog
