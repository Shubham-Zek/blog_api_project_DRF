from django.db import models
from django.contrib.auth.models import User

# Create your models here.


class Blog(models.Model):
    CATEGORIES = [
        ("travel", "Travel"),
        ("finance", "Finance"),
        ("technology", "Technology"),
        ("lifestyle", "Lifestyle"),
        ("entertainment", "Entertainment"),
    ]
    author = models.ForeignKey(User, on_delete=models.CASCADE, related_name="blogs")
    title = models.CharField(max_length=255)
    content = models.TextField()
    category = models.CharField(
        max_length=30, choices=CATEGORIES, null=True, blank=True
    )
    image = models.ImageField(
        upload_to="blog_images/",null=True
    )
    status = models.CharField(
        max_length=10,
        choices=[("draft", "Draft"), ("published", "Published")],
        default="draft",
    )
    date = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return self.title

