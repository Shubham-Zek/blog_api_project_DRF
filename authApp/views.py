from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.models import User
from .serializers import LoginSerializer, SignupSerializer
from rest_framework.views import APIView
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.authtoken.models import Token
from rest_framework import status


# Create your views here.


# ! REGISTER NEW USER
# def userSignup(request):
#     # ! FOR GET REQUEST
#     if request.method != "POST":
#         return render(request, "authApp/signup.html")

#     # ! FOR POST REQUEST
#     username = request.POST.get("username")
#     email = request.POST.get("email")
#     password = request.POST.get("password")
#     user = User(username=username, email=email)
#     user.set_password(password)
#     user.save()
#     return redirect("login")


# # ! LOGIN USER
# def userLogin(request):
#     # ! FOR GET REQUEST
#     if request.method != "POST":
#         return render(request, "authApp/login.html")

#     # ! FOR POST REQUEST
#     username=request.POST.get("username")
#     password=request.POST.get("password")
#     user = authenticate(username=username, password=password)
#     if user:
#         login(request, user)
#         return redirect("home")

#     # ! AUTHENTICATION FAILED
#     messages.warning(request, "Invalid Username or Password")
#     return redirect("login")


def loginUI(request):
    return render(request, "authApp/login.html")


class LoginApi(APIView):
    def post(self, request):
        data = request.data
        serializer = LoginSerializer(data=data)
        if not serializer.is_valid():
            return Response({"status": False, "error": serializer._errors})

        username = serializer.data["username"]
        password = serializer.data["password"]
        user = authenticate(username=username, password=password)
        if user:
            token, _ = Token.objects.get_or_create(user=user)
            return Response(
                {
                    "status": True,
                    "token": str(token),
                    "user": str(user),
                    "userPK": str(user.pk),
                    "message": "Logged in Successfully",
                }
            )
        return Response({"status": False, "error": "Invalid credentials"})


def signupUI(request):
    return render(request, "authApp/signup.html")


class SignupApi(APIView):
    def post(self, request):
        data = request.data
        serializer = SignupSerializer(data=data)
        if not serializer.is_valid():
            return Response({"status": False, "error": serializer._errors})
        username = serializer.data["username"]
        email = serializer.data["email"]
        password = serializer.data["password"]
        user,created = User.objects.get_or_create(username=username, defaults={"email":email})
        if not created:
            return Response(
                {"status": False, "message": "Username already exists"}
            )
        user.set_password(password)
        user.save()
        return Response(
            {
                "status": True,
                "user": str(user),
                "userPK": str(user.pk),
                "message": "User Created Successfully",
            },
            status=status.HTTP_201_CREATED,
        )


# # ! LOGOUT USER
# def userLogout(request):
#     logout(request)
#     return redirect("login")
