import random
from django.contrib.auth.decorators import login_required
from django.http import JsonResponse
from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth.models import User
from store.models import Product, Cart, Profile, Order, OrderItem


@login_required(login_url="loginpage")
def index(request):
    cartitems = Cart.objects.filter(user=request.user)
    total_price = sum(item.product.selling_price * item.product_qty for item in cartitems)

    context = {
        'cartitems': cartitems,
        'total_price': total_price
    }

    return render(request, "store/checkout.html", context)


@login_required(login_url="loginpage")
def place_order(request):
    if request.method == "POST":

        currentuser = User.objects.filter(id=request.user.id).first()

        if not currentuser.first_name:
            currentuser.first_name = request.POST.get("firstname")
            currentuser.last_name = request.POST.get("lastname")
            currentuser.save()

        # Create profile if not exists
        if not Profile.objects.filter(user=request.user).exists():
            Profile.objects.create(
                user=request.user,
                phone=request.POST.get('Phone'),
                address=request.POST.get('Address'),
                city=request.POST.get('City'),
                state=request.POST.get('State'),
                country=request.POST.get('Country'),
                pincode=request.POST.get('Pincode')   # ✅ Fixed
            )

        # Create Order
        cart = Cart.objects.filter(user=request.user)
        cart_total_price = sum(item.product.selling_price * item.product_qty for item in cart)

        neworder = Order.objects.create(
            user=request.user,
            fname=request.POST.get("firstname"),
            lname=request.POST.get("lastname"),
            email=request.POST.get('email'),
            address=request.POST.get('Address'),
            city=request.POST.get('City'),
            state=request.POST.get('State'),
            country=request.POST.get('Country'),
            pincode=request.POST.get('Pincode'),
            payment_mode=request.POST.get('payment_mode'),
            payment_id=request.POST.get('payment_id'),
            total_price=cart_total_price
        )

        # Generate tracking number
        trackno = 'Amritha' + str(random.randint(111111, 999999))
        while Order.objects.filter(tracking_no=trackno).exists():
            trackno = 'Amritha' + str(random.randint(111111, 999999))

        neworder.tracking_no = trackno
        neworder.save()

        # Create Order Items
        for item in cart:
            OrderItem.objects.create(
                order=neworder,
                product=item.product,
                price=item.product.selling_price,
                quantity=item.product_qty
            )

            orderproduct = Product.objects.filter(id=item.product_id).first()
            orderproduct.quantity -= item.product_qty
            orderproduct.save()

        cart.delete()
        messages.success(request, "Your order has been placed successfully")

    return redirect('order')


@login_required(login_url="loginpage")
def razorpaycheck(request):
    cart=Cart.objects.filter(user=request.user)
    total_price=0
    for item in cart:
        total_price+=item.product.selling_price*item.product_qty

    return JsonResponse({
        'total_price':total_price
    })