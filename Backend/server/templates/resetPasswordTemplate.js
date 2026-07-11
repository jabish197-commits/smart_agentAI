const resetPasswordTemplate = (resetLink) => {

    return `

<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<title>Reset Password</title>

<style>

body{

    margin:0;

    padding:0;

    background:#f4f6f9;

    font-family:Arial,Helvetica,sans-serif;

}

.container{

    max-width:650px;

    margin:40px auto;

    background:#ffffff;

    border-radius:12px;

    overflow:hidden;

    box-shadow:0 5px 20px rgba(0,0,0,.12);

}

.header{

    background:#dc2626;

    color:#ffffff;

    text-align:center;

    padding:35px;

}

.content{

    padding:40px;

}

.button{

    display:inline-block;

    background:#2563eb;

    color:#ffffff !important;

    text-decoration:none;

    padding:16px 30px;

    border-radius:8px;

    font-size:18px;

    font-weight:bold;

    margin:30px 0;

}

.warning{

    background:#fff3cd;

    border-left:5px solid #ffc107;

    padding:20px;

    margin-top:30px;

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

<h1>🔒 SmartBuy AI</h1>

<h2>Password Reset Request</h2>

</div>

<div class="content">

<h2>Hello,</h2>

<p>

We received a request to reset your password.

</p>

<p>

Click the button below to create a new password.

</p>

<center>

<a href="${resetLink}" class="button">

Reset Password

</a>

</center>

<p>

If the button doesn't work, copy and paste this link into your browser:

</p>

<p>

${resetLink}

</p>

<div class="warning">

<b>Security Notice</b>

<ul>

<li>This reset link expires in <b>15 minutes</b>.</li>

<li>If you didn't request a password reset, ignore this email.</li>

<li>Never share this link with anyone.</li>

</ul>

</div>

<p>

Thank you,

<br>

<b>SmartBuy AI Team</b>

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

export default resetPasswordTemplate;