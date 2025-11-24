'use client';

import { useState } from 'react';
import MesaVisualizacion from '@/components/MesaVisualizacion';
import CroquisSala from '@/components/CroquisSala';

interface Comensal {
  id: number;
  nombre: string;
  email: string;
}

interface Resultado {
  asignacion: {
    comensal: Comensal;
    mesa: number;
    silla: number;
  };
  companeros: Comensal[];
}

export default function Home() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailEnviado, setEmailEnviado] = useState(false);

  const buscar = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResultado(null);
    setEmailEnviado(false);

    try {
      const res = await fetch('/api/buscar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email })
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Error al buscar');
        return;
      }

      setResultado(data);

      // Enviar email automáticamente
      try {
        const emailRes = await fetch('/api/enviar-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: data.asignacion.comensal.email,
            nombre: data.asignacion.comensal.nombre,
            mesa: data.asignacion.mesa,
            silla: data.asignacion.silla,
            companeros: data.companeros
          })
        });

        if (emailRes.ok) {
          setEmailEnviado(true);
        }
      } catch (emailErr) {
        console.error('Error enviando email automático');
      }
    } catch (err) {
      setError('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Cena de Gala 2024
          </h1>
          <p className="text-lg text-gray-600">
            Encuentra tu mesa y conoce a tus compañeros de cena
          </p>
        </div>

        {/* Formulario */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <form onSubmit={buscar} className="space-y-6">
            <div>
              <label htmlFor="nombre" className="block text-sm font-medium text-gray-700 mb-2">
                Tu nombre
              </label>
              <input
                type="text"
                id="nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="Ej: María García"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email de registro
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Ej: maria.garcia@email.com"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Buscando...' : 'Buscar mi mesa'}
            </button>
          </form>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}
        </div>

        {/* Resultado */}
        {resultado && (
          <div className="space-y-8 animate-fade-in">
            {/* Info principal */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-xl p-8 text-white">
              <div className="text-center">
                <p className="text-indigo-100 mb-2">Hola, {resultado.asignacion.comensal.nombre}</p>
                <p className="text-5xl font-bold mb-2">Mesa {resultado.asignacion.mesa}</p>
                <p className="text-xl">Silla {resultado.asignacion.silla}</p>
              </div>
            </div>

            {/* Croquis de la sala */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                Ubicación en la sala
              </h2>
              <CroquisSala mesaResaltada={resultado.asignacion.mesa} />
            </div>

            {/* Visualización de la mesa */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">
                Tu mesa
              </h2>
              <MesaVisualizacion
                mesa={resultado.asignacion.mesa}
                sillaUsuario={resultado.asignacion.silla}
                companeros={resultado.companeros}
              />
            </div>

            {/* Lista de compañeros */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Tus compañeros de mesa
              </h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {resultado.companeros.map((comp) => (
                  <li
                    key={comp.id}
                    className="flex items-center p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                      <span className="text-indigo-600 font-semibold">
                        {comp.nombre.charAt(0)}
                      </span>
                    </div>
                    <span className="text-gray-700">{comp.nombre}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mensaje de confirmación de email */}
            {emailEnviado && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-6 text-center">
                <div className="flex items-center justify-center mb-2">
                  <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-green-800 font-semibold text-lg">Email enviado correctamente</span>
                </div>
                <p className="text-green-700">
                  Hemos enviado toda la información a tu correo: {resultado.asignacion.comensal.email}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </main>
  );
}
