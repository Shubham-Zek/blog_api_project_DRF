from django.urls import path
from . import views

urlpatterns = [
    path('signup/',views.SignupApi.as_view(),name='signup'),
    path('signupui/',views.signupUI,name='signupUI'),
    path('login/',views.LoginApi.as_view(),name='login'),
    path('loginui/',views.loginUI,name='loginUI'),
    # path('logout/',views.userLogout,name='logout'),
]
