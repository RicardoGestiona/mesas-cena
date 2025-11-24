import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

interface Comensal {
  nombre: string;
}

export async function POST(request: NextRequest) {
  try {
    const { email, nombre, mesa, silla, companeros } = await request.json();

    // Configurar transporter (usar variables de entorno en producción)
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const listaCompaneros = companeros
      .map((c: Comensal) => `• ${c.nombre}`)
      .join('\n');

    const htmlContent = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; background: #f5f5f5; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; }
          .content { padding: 30px; }
          .mesa-info { background: #f8f9fa; border-radius: 8px; padding: 20px; text-align: center; margin-bottom: 20px; }
          .mesa-numero { font-size: 48px; font-weight: bold; color: #667eea; }
          .silla { font-size: 18px; color: #666; }
          .companeros { margin-top: 20px; }
          .companeros h3 { color: #333; margin-bottom: 10px; }
          .companero { padding: 8px 0; border-bottom: 1px solid #eee; }
          .footer { text-align: center; padding: 20px; color: #999; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Cena de Gala 2024</h1>
            <p>Tu asignación de mesa</p>
          </div>
          <div class="content">
            <p>Hola <strong>${nombre}</strong>,</p>
            <p>Te confirmamos tu ubicación para la cena:</p>

            <div class="mesa-info">
              <div class="mesa-numero">Mesa ${mesa}</div>
              <div class="silla">Silla ${silla}</div>
            </div>

            <div class="companeros">
              <h3>Tus compañeros de mesa:</h3>
              ${companeros.map((c: Comensal) => `<div class="companero">${c.nombre}</div>`).join('')}
            </div>
          </div>
          <div class="footer">
            <p>Te esperamos con muchas ganas. ¡Nos vemos pronto!</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // En desarrollo, solo logueamos
    if (!process.env.SMTP_USER) {
      console.log('Email que se enviaría a:', email);
      console.log('Mesa:', mesa, 'Silla:', silla);
      return NextResponse.json({ success: true, message: 'Email simulado (configura SMTP)' });
    }

    await transporter.sendMail({
      from: process.env.SMTP_FROM || '"Cena de Gala" <cena@evento.com>',
      to: email,
      subject: `Tu mesa para la Cena de Gala - Mesa ${mesa}`,
      text: `Hola ${nombre}, tu mesa es la ${mesa}, silla ${silla}. Compañeros: ${listaCompaneros}`,
      html: htmlContent,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error enviando email:', error);
    return NextResponse.json(
      { error: 'Error al enviar email' },
      { status: 500 }
    );
  }
}
