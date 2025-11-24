import { NextRequest, NextResponse } from 'next/server';
import { buscarPorNombreYEmail } from '@/lib/sorteo';

export async function POST(request: NextRequest) {
  try {
    const { nombre, email } = await request.json();

    if (!nombre || !email) {
      return NextResponse.json(
        { error: 'Nombre y email son requeridos' },
        { status: 400 }
      );
    }

    const resultado = buscarPorNombreYEmail(nombre, email);

    if (!resultado) {
      return NextResponse.json(
        { error: 'No se encontró ningún comensal con esos datos. Verifica tu nombre y email.' },
        { status: 404 }
      );
    }

    return NextResponse.json(resultado);
  } catch (error) {
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}
