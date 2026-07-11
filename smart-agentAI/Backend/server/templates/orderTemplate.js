const orderTemplate = (user, order) => {

    const productsHTML = order.products
        .map(item => {

            return `

            <tr>

                <td style="padding:12px;border-bottom:1px solid #ddd;">

                    ${item.product?.name || "Product"}

                </td>

                <td style="padding:12px;border-bottom:1px solid #ddd;text-align:center;">

                    ${item.quantity}

                </td>

                <td style="padding:12px;border-bottom:1px solid #ddd;text-align:right;">

                    ₹${item.price}

                </td>

            </tr>

            `;

        })

        .join("");

    return `

<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<title>Order Confirmation</title>

<style>

body{

    margin:0;

    padding:0;

    background:#f4f6f9;

    font-family:Arial,Helvetica,sans-serif;

}

.container{

    max-width:750px;

    margin:40px auto;

    background:#ffffff;

    border-radius:12px;

    overflow:hidden;

    box-shadow:0 5px 20px rgba(0,0,0,.12);

}

.header{

    background:#16a34a;

    color:white;

    padding:35px;

    text-align:center;

}

.content{

    padding:35px;

}

table{

    width:100%;

    border-collapse:collapse;

    margin-top:20px;

}

th{

    background:#2563eb;

    color:white;

    padding:14px;

}

td{

    padding:14px;

}

.summary{

    margin-top:30px;

    background:#f7f7f7;

    padding:20px;

    border-radius:8px;

}

.footer{

    background:#f1f1f1;

    text-align:center;

    padding:25px;

    color:#777;

}

</style>

</head>

<body>

<div class="container">

<div class="header">

<h1>

🛍 SmartBuy AI

</h1>

<h2>

Order Confirmation

</h2>

</div>

<div class="content">

<h2>

Hello ${user.fullName},

</h2>

<p>

Thank you for your purchase!

</p>

<p>

Your order has been placed successfully.

</p>

<h3>

Order Details

</h3>

<p>

<b>Order ID:</b>

${order._id}

</p>

<p>

<b>Payment:</b>

${order.paymentMethod}

</p>

<p>

<b>Status:</b>

${order.orderStatus}

</p>

<table>

<tr>

<th>

Product

</th>

<th>

Qty

</th>

<th>

Price

</th>

</tr>

${productsHTML}

</table>

<div class="summary">

<h3>

Order Summary

</h3>

<p>

<b>Total Amount:</b>

₹${order.totalAmount}

</p>

<p>

<b>Shipping Address:</b>

${order.shippingAddress}

</p>

</div>

<p>

We'll notify you when your order is shipped.

</p>

</div>

<div class="footer">

© 2026 SmartBuy AI

<br>

Thank you for shopping with us ❤️

</div>

</div>

</body>

</html>

`;

};

export default orderTemplate;