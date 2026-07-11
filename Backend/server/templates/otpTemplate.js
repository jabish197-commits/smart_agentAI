const otpTemplate = (otp) => {

    return `

<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<title>OTP Verification</title>

<style>

body{

    margin:0;

    padding:0;

    background:#f4f6f9;

    font-family:Arial,Helvetica,sans-serif;

}

.container{

    width:650px;

    margin:40px auto;

    background:white;

    border-radius:12px;

    overflow:hidden;

    box-shadow:0 5px 15px rgba(0,0,0,.1);

}

.header{

    background:#2563eb;

    color:white;

    padding:35px;

    text-align:center;

}

.content{

    padding:40px;

}

.otp{

    font-size:42px;

    font-weight:bold;

    text-align:center;

    letter-spacing:12px;

    background:#eef4ff;

    color:#2563eb;

    padding:20px;

    border-radius:10px;

    margin:30px 0;

}

.warning{

    background:#fff4e5;

    border-left:5px solid orange;

    padding:18px;

    margin-top:25px;

}

.footer{

    background:#f5f5f5;

    padding:25px;

    text-align:center;

    color:#777;

}

</style>

</head>

<body>

<div class="container">

<div class="header">

<h1>🛍 SmartBuy AI</h1>

<h2>Email Verification</h2>

</div>

<div class="content">

<h2>Hello 👋</h2>

<p>

Use the following One Time Password (OTP) to verify your account.

</p>

<div class="otp">

${otp}

</div>

<p>

This OTP is valid for <b>10 minutes</b>.

</p>

<div class="warning">

<b>Security Notice</b>

<ul>

<li>Never share your OTP with anyone.</li>

<li>SmartBuy AI will never ask for your OTP.</li>

<li>If you didn't request this OTP, please ignore this email.</li>

</ul>

</div>

<p>

Thank you for choosing SmartBuy AI ❤️

</p>

</div>

<div class="footer">

© 2026 SmartBuy AI

<br>

AI Powered Shopping Assistant

</div>

</div>

</body>

</html>

`;

};

export default otpTemplate;