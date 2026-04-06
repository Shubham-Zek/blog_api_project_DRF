from django.contrib import admin
from .models import Blog

# Register your models here.
class BlogAdmin(admin.ModelAdmin):
    list_display=['id','title','status','category','author','image','date']

admin.site.register(Blog,BlogAdmin)
