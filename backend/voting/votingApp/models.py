from django.db import models

class Admins(models.Model):
    Admin_Username = models.CharField(max_length=100,unique=True)
    Admin_Password = models.CharField(max_length=30)

class Questions(models.Model):
    question_text = models.CharField(max_length=100,unique=True)

class options(models.Model):
    question_id = models.ForeignKey(to=Questions,on_delete=models.CASCADE)
    option = models.CharField(max_length=500)
    votes = models.IntegerField(default=0)

class Users(models.Model):
    user_username = models.CharField(max_length=100,unique=True)
    password = models.CharField(max_length=30)
    e_mail = models.EmailField(unique=True)

class Voters(models.Model):
    voted_option = models.ForeignKey(to=options,on_delete=models.CASCADE,null=True,blank=True)
    question_id = models.ForeignKey(to=Questions,on_delete=models.CASCADE,null=True,blank=True)
    user_id = models.ForeignKey(to=Users,on_delete=models.CASCADE,null=True,blank=True)
    voted = models.BooleanField(default=False)

class Poll_status(models.Model):
    question_id = models.ForeignKey(to=Questions,on_delete=models.CASCADE)
    is_closed = models.BooleanField(default=False)