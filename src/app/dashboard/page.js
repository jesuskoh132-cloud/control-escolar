export default function Dashboard() {
    return (
        <div className="bg-white p-8 rounded-xll shadow-sm border border-gray-200">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Panel Principal
            </h1>
            <p className="text-gray-600 mb-6">
                Bienvenido al Sistema Integral de Control Escolar. Selecciona un módulo del menú lateral para comenzar.
            </p>

            {/* Tarjetas de resumen rápido */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                    <h3 className="text-blue-800 font-bold text-lg">Alumnos Activos</h3>
                    <p className="text-3xl font-black text-blue-600 mt-2">--</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg border border-green-100">
                    <h3 className="text-green-800 font-bold text-lg">Asignaturas</h3>
                    <p className="text-3xl font-black text-green-600 mt-2">--</p>
                </div>
                <div className="bg-orange-50 p-6 rounded-lg border border-orange-100">
                    <h3 className="text-orange-800 font-bold text-lg">Periodo Actual</h3>
                    <p className="text-xl font-bold text-orange-600 mt-2">2026-1</p>
                </div>
            </div>
        </div>
    );
}