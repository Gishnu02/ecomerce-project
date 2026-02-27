$(document).ready(function () {

    // Increment Quantity
    $(document).on('click', '.increment-btn', function (e) {
        e.preventDefault();

        var product_data = $(this).closest('.product_data');
        var value = parseInt(product_data.find('.qty-input').val(), 10) || 0;

        if (value < 10) {
            product_data.find('.qty-input').val(value + 1);
        }
    });

    // Decrement Quantity
    $(document).on('click', '.decrement-btn', function (e) {
        e.preventDefault();

        var product_data = $(this).closest('.product_data');
        var value = parseInt(product_data.find('.qty-input').val(), 10) || 0;

        if (value > 1) {
            product_data.find('.qty-input').val(value - 1);
        }
    });

    // Add To Cart
    $(document).on('click', '.AddToCartBtn', function (e) {
        e.preventDefault();

        var product_data = $(this).closest('.product_data');
        var product_id = product_data.find('.prod_id').val();
        var product_qty = product_data.find('.qty-input').val();
        var token = $('input[name=csrfmiddlewaretoken]').val();

        $.ajax({
            type: "POST",
            url: "/add-to-cart/",
            data: {
                'product_id': product_id,
                'product_qty': product_qty,
                'csrfmiddlewaretoken': token
            },
            success: function (response) {
                alertify.success(response.status);
            }
        });
    });

    // Update Cart
    $(document).on('click', '.update-cart-btn', function (e) {
        e.preventDefault();

        var product_data = $(this).closest('.product_data');
        var product_id = product_data.find('.prod_id').val();
        var product_qty = product_data.find('.qty-input').val();
        var token = $('input[name=csrfmiddlewaretoken]').val();

        $.ajax({
            type: "POST",
            url: "/update-cart/",
            data: {
                'product_id': product_id,
                'product_qty': product_qty,
                'csrfmiddlewaretoken': token
            },
            success: function (response) {
                alertify.success(response.status);
            }
        });
    });

    // Delete Cart Item
    $(document).on('click', '.delete-cart-item', function (e) {
        e.preventDefault();

        var product_data = $(this).closest('.product_data');
        var product_id = product_data.find('.prod_id').val();
        var token = $('input[name=csrfmiddlewaretoken]').val();

        $.ajax({
            type: "POST",
            url: "/delete-cart-item/",
            data: {
                'product_id': product_id,
                'csrfmiddlewaretoken': token
            },
            success: function (response) {
                alertify.success(response.status);
                product_data.remove();
            }
        });
    });


    $(document).on('click', '.AddToWishList', function (e) {
        e.preventDefault();

        var product_data = $(this).closest('.product_data');
        var product_id = product_data.find('.prod_id').val();
        var token = $('input[name=csrfmiddlewaretoken]').val();

        $.ajax({
            type: "POST",
            url: "/add-to-wishlist/",
            data: {
                'product_id': product_id,
                'csrfmiddlewaretoken': token
            },
            success: function (response) {
                console.log(response);
                alertify.success(response.status);
            },
            error: function (error) {
                console.log("Error:", error);
            }
        });
    });
    //wishlist
    $(document).on("click", ".delete-wishlist-item", function (e) {
    e.preventDefault();

    var product_id = $(this).closest('.product_data').find('.prod_id').val();
    var token = $('input[name=csrfmiddlewaretoken]').val();

    $.ajax({
        method: "POST",
        url: "/delete-wishlist-item/",

        data: {
            'product_id': product_id,
            csrfmiddlewaretoken: token
        },
        success: function (response) {
            alertify.success(response.status);
            $('.wishdata').load(location.href + " .wishdata");
        },
    });
  });

});






