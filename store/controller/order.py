import random
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth.models import User
from store.models import Product, Cart, Profile, Order, OrderItem



def order_view(request):
    orders=Order.objects.filter(user=request.user)
    context={'orders':orders}
    return render(request,"store/order.html",context)

def view_order(request, t_no):
    order = Order.objects.filter(tracking_no=t_no, user=request.user).first()
    orderitem = OrderItem.objects.filter(order=order)
    context = {'order': order, 'orderitem': orderitem}
    return render(request, 'store/orderitem.html', context)