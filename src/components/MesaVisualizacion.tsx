'use client';

interface Comensal {
  id: number;
  nombre: string;
  email: string;
}

interface Props {
  mesa: number;
  sillaUsuario: number;
  companeros: Comensal[];
}

export default function MesaVisualizacion({ mesa, sillaUsuario, companeros }: Props) {
  // Crear array de 10 sillas
  const sillas = Array.from({ length: 10 }, (_, i) => i + 1);

  // Obtener nombre para cada silla
  const getNombreSilla = (silla: number): string => {
    if (silla === sillaUsuario) return 'Tú';
    const companeroIndex = silla > sillaUsuario ? silla - 2 : silla - 1;
    return companeros[companeroIndex]?.nombre.split(' ')[0] || '';
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-80 h-80">
        {/* Mesa circular */}
        <div className="absolute inset-12 bg-amber-100 rounded-full border-4 border-amber-300 flex items-center justify-center">
          <span className="text-amber-700 font-bold text-lg">Mesa {mesa}</span>
        </div>

        {/* Sillas alrededor */}
        {sillas.map((silla) => {
          const angle = ((silla - 1) * 36 - 90) * (Math.PI / 180);
          const radius = 130;
          const x = 160 + radius * Math.cos(angle) - 24;
          const y = 160 + radius * Math.sin(angle) - 24;

          const isUser = silla === sillaUsuario;

          return (
            <div
              key={silla}
              className={`absolute w-12 h-12 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                isUser
                  ? 'bg-indigo-600 text-white ring-4 ring-indigo-300 scale-110'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={{ left: x, top: y }}
              title={getNombreSilla(silla)}
            >
              {silla}
            </div>
          );
        })}
      </div>

      {/* Leyenda */}
      <div className="mt-4 flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-indigo-600"></div>
          <span>Tu silla</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-gray-100 border"></div>
          <span>Compañeros</span>
        </div>
      </div>
    </div>
  );
}
