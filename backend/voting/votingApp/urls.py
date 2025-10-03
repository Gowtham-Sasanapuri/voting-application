from django.urls import path,include
from . import views

app_name = "polls"
urlpatterns = [
    path("admin_info/",views.admins_info),
    path("admin_login/",views.admin_login),
    path("admin_auto_login/",views.direct_admin_login),
    path("add_question/",views.upload_question),
    path("question_list/",views.question_list),
    path("polls_list/",views.polls_list),
    path("question_view/<id>",views.view_poll),
    path("delete_question/<id>",views.delete_que),
    path("user_registration/",views.user_Registration),
    path("users_info/",views.users_info),
    path("user_login/",views.user_login),
    path("vote_page/<id>/",views.vote_page),
    path("apply_vote/",views.voted),
    path("check_vote/",views.check_vote),
    path("results/<id>/",views.results),
    path("poll_close/",views.close_poll),
    path("role_check/",views.admin_role_checker),
    path("user_role_checker/",views.user_role_checker),
]
