const welcomeTemplate = (user) => {

const websiteUrl = process.env.CLIENT_URL || process.env.FRONTEND_URL || "http://localhost:5173";

return `

<!DOCTYPE html>

<html>

<head>

<meta charset="UTF-8">

<title>Welcome</title>

</head>

<body style="font-family:Arial;background:#f5f5f5;padding:40px;">

<div style="max-width:600px;margin:auto;background:white;padding:30px;border-radius:10px;">

<h1 style="color:#2196F3;">

Welcome ${user.fullName} 🎉

</h1>

<p>

Thank you for joining

<b>SmartBuy AI</b>.

</p>

<p>

Your account has been created successfully.

</p>

<hr>

<h3>Your Account</h3>

<p>

<b>Name :</b> ${user.fullName}

</p>

<p>

<b>Email :</b> ${user.email}

</p>

<br>

<p>

Start shopping with AI recommendations.

</p>

<p style="text-align:center;margin:30px 0;">

<a href="${websiteUrl}" style="background:#2196F3;color:white;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;display:inline-block;">

Open SmartBuy AI

</a>

</p>

<br>

<h2>

❤️ SmartBuy AI Team

</h2>

</div>

</body>

</html>

`;

};

export default welcomeTemplate;
