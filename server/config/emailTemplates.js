export const EMAIL_VERIFICATION_TEMPLATE = `<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Password Email</title>
  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 0;
      background-color: #091548;
      -webkit-text-size-adjust: none;
      text-size-adjust: none;
    }

    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: inherit !important;
    }

    p {
      line-height: inherit
    }

    @media (max-width:620px) {
      .row-content {
        width: 100% !important;
      }

      .stack .column {
        width: 100%;
        display: block;
      }
    }
  </style>
</head>

<body style="background-color: #091548;">
  <table width="100%" style="background-color:#091548;" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center">

        <table width="600" cellspacing="0" cellpadding="0" style="background-color:#091548; color:white;">
          <tr>
            <td align="center" style="padding:20px;">
              <img src="https://d1oco4z2z1fhwp.cloudfront.net/templates/default/3986/header3.png" width="200" alt="Header">
              <h2 style="color:white;">Verify Your Email</h2>
              <p>Thank you for signing up! Please verify your email to activate your account.</p>
              <p id="sendTimeText" style="color:#ffccff; margin-top:10px;">Sent at: {{sendTime}}</p>
              <p><span style="color:#ff0069;">Your account</span>: <span style="color:#b01edc;">{{email}}</span></p>
              <div href="http://www.example.com/" style="display:inline-block; margin-top:15px; padding:10px 25px; background:#fff; color:#091548; border-radius:20px; text-decoration:none;">{{otp}}</div>

              <hr style="margin:25px 0; border-color:#5A6BA8;">
              <p style="color:#7f96ef;">This OTP is valid for 10 minutes(untile {{expireTime}}).</p>
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>

  <script>
    // Generate current date and time
    const now = new Date();

    // Format date and time in readable form
    const options = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    };

    const formattedTime = now.toLocaleString('en-IN', options);

    // Inject into HTML
    document.getElementById('sendTimeText').innerHTML = "Sent at: " + formattedTime;
  </script>
</body>

</html>`;

export const PASSWORD_RESET_TEMPLATE = `<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Password Email</title>
  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 0;
      background-color: #091548;
      -webkit-text-size-adjust: none;
      text-size-adjust: none;
    }

    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: inherit !important;
    }

    p {
      line-height: inherit
    }

    @media (max-width:620px) {
      .row-content {
        width: 100% !important;
      }

      .stack .column {
        width: 100%;
        display: block;
      }
    }
  </style>
</head>

<body style="background-color: #091548;">
  <table width="100%" style="background-color:#091548;" cellspacing="0" cellpadding="0">
    <tr>
      <td align="center">

        <table width="600" cellspacing="0" cellpadding="0" style="background-color:#091548; color:white;">
          <tr>
            <td align="center" style="padding:20px;">
              <img src="https://d1oco4z2z1fhwp.cloudfront.net/templates/default/3986/header3.png" width="200" alt="Header">
              <h2 style="color:white;">Reset Your Password</h2>
              <p>We received a request to reset your password. Don’t worry, we are here to help you.</p>
              <p id="sendTimeText" style="color:#ffccff; margin-top:10px;">Sent at: {{sendTime}}</p>
              <p><span style="color:#ff0069;">Your account</span>: <span style="color:#b01edc;">{{email}}</span></p>
              <div style="display:inline-block; margin-top:15px; padding:10px 25px; background:#fff; color:#091548; border-radius:20px; text-decoration:none;">{{otp}}</div>

              <hr style="margin:25px 0; border-color:#5A6BA8;">
              <p style="color:#7f96ef;">This OTP is valid for 10 minutes(untile {{expireTime}}).</p>
            </td>
          </tr>
        </table>

      </td>
    </tr>
  </table>

  <script>
    // Generate current date and time
    const now = new Date();

    // Format date and time in readable form
    const options = {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    };

    const formattedTime = now.toLocaleString('en-IN', options);

    // Inject into HTML
    document.getElementById('sendTimeText').innerHTML = "Sent at: " + formattedTime;
  </script>
</body>

</html>
`;