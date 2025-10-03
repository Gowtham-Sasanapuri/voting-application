from .models import Admins,Questions,options,Users,Voters,Poll_status
from rest_framework import serializers

class admin_Serializer(serializers.ModelSerializer):
    class Meta:
        model = Admins
        fields = '__all__'

class Polls(serializers.ModelSerializer):
    class Meta:
        model = Questions
        fields = ["id","question_text"]

class poll_options(serializers.ModelSerializer):
    class Meta:
        model = options
        fields = ["question_id","option","votes"]

class Users_serializer(serializers.ModelSerializer):
    class Meta:
        model = Users
        fields = "__all__"

class Voters_serializer(serializers.ModelSerializer):
    class Meta:
        model = Voters
        fields = "__all__"
    
class Poll_status_serializer(serializers.ModelSerializer):
    class Meta:
        model = Poll_status
        fields = "__all__"