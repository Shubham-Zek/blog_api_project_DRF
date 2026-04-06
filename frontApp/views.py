from django.shortcuts import render
from django.contrib.auth.decorators import login_required

# Create your views here.


def home(request):
    return render(request, "frontApp/home.html")


@login_required
def addBlog(request):
    return render(request, "frontApp/addBlog.html")


def blogDetail(request, pk):
    return render(request, "frontApp/detail.html")


def editBlog(request,pk):
    return render(request, "frontApp/edit.html")


def dashboard(request):
    return render(request, "frontApp/dashboard.html")
