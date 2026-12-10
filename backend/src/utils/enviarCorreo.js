import transporter from "../config/email.js";

const enviarCorreo = async (destinatario, enlace) => {
    const contenidoTexto = `Bienvenido a NOS.

Confirma tu cuenta desde el siguiente enlace:
${enlace}

El enlace vence en 30 minutos.
Si no solicitaste esta cuenta, ignora este mensaje.`;

    const contenidoHtml = `
<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirma tu cuenta de NOS</title>
</head>
<body style="margin:0; padding:0; background:#fefdff; font-family:Arial, Helvetica, sans-serif; color:#111113;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0;">
    Confirma tu cuenta NOS para comenzar a usar nuestros servicios.
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#fefdff;">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%; max-width:600px; background:#ffffff; border-radius:32px; box-shadow:0 16px 40px rgba(17,17,22,0.10); overflow:hidden;">
          <tr>
            <td align="center" style="padding:34px 28px 22px;">
              <div style="font-size:22px; font-weight:800; letter-spacing:5px; color:#111113;">NOS</div>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:18px 28px 8px;">
              <div style="width:72px; height:72px; line-height:72px; border-radius:50%; background:#ffe8dd; color:#10b981; border:2px solid #10b981; font-size:42px; font-weight:bold;">
                ✓
              </div>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:24px 42px 10px;">
              <h1 style="margin:0; font-size:32px; line-height:1.2; color:#111113;">Confirma tu correo</h1>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:8px 42px 28px;">
              <p style="margin:0; font-size:16px; line-height:1.7; color:#4f4f4f;">
                Bienvenido a NOS. Confirma tu dirección de correo electrónico para activar tu cuenta y comenzar a disfrutar de nuestros productos.
              </p>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:0 42px 34px;">
              <a href="${enlace}" target="_blank" style="display:inline-block; min-width:220px; padding:16px 24px; border-radius:999px; background:#111116; color:#ffffff; font-size:16px; font-weight:bold; text-decoration:none; text-align:center;">
                Confirmar mi correo
              </a>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:0 42px 34px;">
              <p style="margin:0; font-size:13px; line-height:1.6; color:#888888;">
                Este enlace vence en 30 minutos.<br>
                Si no solicitaste esta cuenta, puedes ignorar este mensaje.
              </p>
            </td>
          </tr>

          <tr>
            <td style="height:8px; background:#e04622;"></td>
          </tr>
        </table>

        <p style="margin:20px 0 0; font-size:12px; color:#888888;">
          © ${new Date().getFullYear()} NOS. Más que audio.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

    await transporter.sendMail({
        from: `"NOS" <${process.env.EMAIL_USER}>`,
        to: destinatario,
        subject: "Confirma tu cuenta de NOS",
        text: contenidoTexto,
        html: contenidoHtml
    });
};

export default enviarCorreo;