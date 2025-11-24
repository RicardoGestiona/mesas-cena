'use client';

interface Props {
  mesaResaltada: number;
}

export default function CroquisSala({ mesaResaltada }: Props) {
  // 40 mesas distribuidas en 8 filas x 5 columnas
  const filas = 8;
  const columnas = 5;

  return (
    <div className="flex flex-col items-center">
      {/* Escenario */}
      <div className="w-full bg-gray-800 text-white text-center py-3 rounded-t-lg mb-4">
        ESCENARIO
      </div>

      {/* Sala con mesas */}
      <div className="bg-gray-50 p-6 rounded-lg border-2 border-gray-200 w-full">
        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${columnas}, 1fr)` }}>
          {Array.from({ length: filas * columnas }, (_, i) => {
            const mesa = i + 1;
            const isResaltada = mesa === mesaResaltada;

            return (
              <div
                key={mesa}
                className={`aspect-square rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  isResaltada
                    ? 'bg-indigo-600 text-white ring-4 ring-indigo-300 scale-110 z-10'
                    : 'bg-white text-gray-600 border-2 border-gray-200 hover:border-gray-300'
                }`}
              >
                {mesa}
              </div>
            );
          })}
        </div>
      </div>

      {/* Leyenda */}
      <div className="mt-4 flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-indigo-600"></div>
          <span>Tu mesa</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-white border-2 border-gray-200"></div>
          <span>Otras mesas</span>
        </div>
      </div>

      {/* Indicadores de salida */}
      <div className="mt-4 flex justify-between w-full text-xs text-gray-500">
        <span>← Salida</span>
        <span>Entrada →</span>
      </div>
    </div>
  );
}
