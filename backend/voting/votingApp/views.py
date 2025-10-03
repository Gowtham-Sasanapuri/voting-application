from django.shortcuts import render,redirect
from django.http import HttpResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializer import admin_Serializer,Polls,poll_options,Users_serializer,Voters_serializer,Poll_status_serializer
from django.db.models import Q
from .models import Admins,Questions,options,Users,Voters,Poll_status
import datetime
from django.conf import settings
import jwt
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import io
import base64

SECRET_KEY = settings.SECRET_KEY

def generate_vote_graph(vote_data):
    labels = [opt['option'] for opt in vote_data]
    votes = [opt['votes'] for opt in vote_data]

    plt.figure(figsize=(6, 4))
    plt.bar(labels, votes, color='skyblue')
    plt.title("Voting Results")
    plt.xlabel("Options")
    plt.ylabel("Votes")
    
    buffer = io.BytesIO()
    plt.savefig(buffer, format='png')
    buffer.seek(0)
    image_png = buffer.getvalue()
    buffer.close()
    plt.close()

    graph_base64 = base64.b64encode(image_png).decode('utf-8')
    return graph_base64


def token_decoder(request):
    token = request.data.get("token")
    try:
        payload = jwt.decode(token,SECRET_KEY,algorithms = ["HS256"])
    except jwt.ExpiredSignatureError:
        return False
    except jwt.InvalidTokenError:
        return False
    return payload 

@api_view(["POST"])
def close_poll(request):
    id = int(request.data.get("id"))
    try:
        poll_obj = Poll_status.objects.get(question_id = id)
    except Poll_status.DoesNotExist:
        return Response({"message":"Poll doesn't exists","success":False})
    poll_obj.is_closed = True
    poll_obj.save()
    return Response({"message" : "Poll successfully Closed","success":True})


@api_view(["GET"])
def results(request,id):
    id = int(id)
    opt_obj = options.objects.filter(question_id = id)
    vote_data = [{"option":opt.option,"votes" : opt.votes} for opt in opt_obj]
    opt_serializer = poll_options(opt_obj,many = True)
    image_base64 = generate_vote_graph(vote_data)
    return Response({"message":"Welcome to Result Page",
                     "image" : image_base64,
                     "options" : opt_serializer.data,
                     "success" : True})


@api_view(["POST","GET"])
def user_login(request):
    username_or_mail_id = request.data.get("username_or_mail")
    password = request.data.get("password")
    try:
        user = Users.objects.get(Q(user_username = username_or_mail_id) | Q(e_mail = username_or_mail_id))
    except Users.DoesNotExist:
        return Response({
            "message":"user not registered",
            "success":False
        })
    
    payload = {
        "admin_id" : user.id,
        "role" : "user",
        "exp" : datetime.datetime.utcnow() + datetime.timedelta(days = 2),
        "iat" : datetime.datetime.utcnow()
    }

    jwt_token = jwt.encode(payload,SECRET_KEY,algorithm = "HS256")
    return Response({"message" : "successfully Logged in",
                     "user" : user.user_username,
                     "token":jwt_token,
                     "success":True})

@api_view(["GET","POST"])
def vote_page(request,id):
    id = int(id)
    username = request.data.get("username")
    try:
        user = Users.objects.get(user_username = username)
    except Users.DoesNotExist:
        return Response({"message":"User doesn't exist","success":False})
    
    que_obj = Questions.objects.get(id = id)
    options_list_obj = options.objects.filter(question_id = id)
    question = Polls(que_obj).data
    options_list = poll_options(options_list_obj,many = True).data
    poll_obj = Poll_status.objects.get(question_id = id)
    if poll_obj.is_closed == True:
        return Response({"message":"closed","success" :True})
    return Response({"message":"vote","success":True,"question":question,"options_list":options_list})

@api_view(["POST"])
def check_vote(request):
    user = request.data.get("user")
    que_id = request.data.get("id")

    try:
        user_obj = Users.objects.get(user_username = user)
    except Users.DoesNotExist:
        return Response({"message":"user doesn't exist","success":True})

    if Voters.objects.filter(user_id = user_obj.id,question_id = que_id).exists():
        return Response({"message":"Already Voted","success":True,"voted" : True})
    else:
        return Response({"message":"Not Voted Yet","success":True,"voted" : False}) 
        
@api_view(["GET","POST"])
def voted(request):
    que_id = request.data.get("id")
    opt = request.data.get("option")
    user = request.data.get("user")
    try:
        user_obj = Users.objects.get(user_username = user)
        get_opt_obj = options.objects.get(question_id = que_id,option = opt)
    except Exception as e:
        return Response({"message":"option doesn't exists","success":False})
    
    get_opt_obj.votes += 1
    get_opt_obj.save()
    serializer = Voters_serializer(data = {
        "voted_option" : get_opt_obj.id,
        "question_id" : que_id,
        "user_id" : user_obj.id,
        "voted" : True 
    })
    if serializer.is_valid():
        serializer.save()
        return Response({"message":"voted successfully","success":True})
    else:
        return Response({"message":"voting failed","success":False})

@api_view(["POST","GET"])
def user_Registration(request):
    users_serializer = Users_serializer(data = request.data)
    if users_serializer.is_valid():

        users_serializer.save()
        return Response({"message" : "successfully Logged in","success" : True})
    else:
        return Response({"message" : "Try again or already have an account","success" : False})

@api_view(['POST','GET'])
def direct_admin_login(request):
    username = request.data.get("username")
    
    payload = token_decoder(request)
    if payload and payload.get("role") == "admin":
        try:
            admin = Admins.objects.get(Admin_Username = username)
        except Admins.DoesNotExist:
            return Response({'success':False,
                         'message': 'Not Found'})
        return Response({'success':True,
                             "message":"Admin"})
    elif payload and payload.get("role") == "user":
        return Response({'success':True,
                             "message":"user logged in through jwt"
        })
    else:
        return Response({'success':False,
                         'message': 'token mismatched or invalid'})
    
@api_view(["POST"])
def admin_role_checker(request):
    payload = token_decoder(request)
    if payload.get("role") == "admin":
        return Response({"message":"Admin","success":True})
    else:
        return Response({"message":"not Admin","success":False})
    
@api_view(["POST"])
def user_role_checker(request):
    payload = token_decoder(request)
    if payload.get("role") == "user":
        return Response({"message" : "User","success":True})
    else:
        return Response({"message":"not Admin","success":False})


@api_view(['POST','GET'])
def admin_login(request):
    username = request.data.get("username")
    password = request.data.get("password")

    try:
        admin = Admins.objects.get(Admin_Username = username)
    except Admins.DoesNotExist:
        return Response({'success':False,
                         'message': 'Not Found'})
    if admin.Admin_Password != password:
        return Response({'success':False,
                         'message': 'Incorrect Password'})
    
    payload = {
        "admin_id" : admin.id,
        "role" : "admin",
        "exp" : datetime.datetime.utcnow() + datetime.timedelta(days = 2),
        "iat" : datetime.datetime.utcnow()
    }
    
    jwt_token = jwt.encode(payload,SECRET_KEY,algorithm = 'HS256')

    return Response({"success" : True,
                     "user" : username,
                     "token" : jwt_token,
                     "message" : "Successfully Logged"})

@api_view(["POST","GET"])
def upload_question(request):
    payload = token_decoder(request)
    if payload or payload.get("role") == "admin":
        question = request.data.get("question")
        options_list = request.data.get("options")
        que_serializer = Polls(data = {"question_text" : question})
        if que_serializer.is_valid():
            que_serializer.save()
        else:
            return Response({"message":"Something went wrong Re upload the question","success":False})
        que_obj = que_serializer.instance
        que_id = que_obj.id
        for i in options_list:
            print(i)
            opt_serializer = poll_options(data = {
                "question_id" : que_id,
                "option" : i
            })
            if opt_serializer.is_valid():
                opt_serializer.save()
            else:
                return Response({"message":"Something went wrong Re upload the question","success":False})
        poll_serializer = Poll_status_serializer(data = {
            "question_id" : que_id
        })
        if poll_serializer.is_valid():
            poll_serializer.save()
        else:
            return Response({"message":"Something went wrong Re upload the question","success":False})
        return Response({"message":"Poll uploaded","success":True})
    else:
        return Response({"message": "Unauthorized", "success": False})
    
@api_view(["GET"])
def polls_list(request):
    question_obj = Questions.objects.all()
    questions_data = Polls(question_obj,many = True)
    return Response({"questions" : questions_data.data,"success":True})

@api_view(["GET"])
def view_poll(request,id):
    id = int(id)
    question_obj = Questions.objects.get(id = id)
    options_list_obj= options.objects.filter(question_id = id)
    question = Polls(question_obj).data
    options_list = poll_options(options_list_obj,many = True).data
    try:
        poll_status_obj = Poll_status.objects.get(question_id = id)
    except Poll_status.DoesNotExist:
        return Response({"Message":"question doesn't exists","success":False})
    poll_status = poll_status_obj.is_closed
    return Response({"question" : question,
                     "options_list" : options_list,
                     "poll_status" : poll_status,
                     "success" : True})

@api_view(["DELETE"])
def delete_que(request,id):
    id = int(id)
    payload = token_decoder(request)
    if (not payload) or payload.get("role") != "admin":
        return Response({"message":"Login Again Admin",
                         "success":False})
    try:
        question = Questions.objects.get(id = id)
        question.delete()
        return Response({"message":"Successfully Deleted",
                         "success":True})
    except Questions.DoesNotExist:
        return Response({"message":"Question not found",
                         "success" : True})
    except Exception as e:
        return Response({"message" : f"something went wrong{str(e)}",
                         "success":False})

def admins_info(request):
    admin_data = Admins.objects.all().values()
    return render(request,"admins information.html",context={"admin_data" : admin_data})

def question_list(request):
    questions = Questions.objects.all()
    option_list = options.objects.all()
    return render(request,"questions.html",context={"questions":questions,"options":option_list})

def users_info(request):
    users = Users.objects.all()
    return render(request,"users data.html",context={"users" : users})
# Create your views here.
