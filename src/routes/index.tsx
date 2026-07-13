import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Dashboard,
})

function Dashboard() {
  return (
    <div className="min-h-screen bg-[#f4f7f6] py-12 px-4 flex flex-col items-center">
      <header className="text-center mb-10">
        <h1 className="text-3xl font-extrabold text-[#075e54] mb-2 tracking-tight">
          Reporting System
        </h1>
        <p className="text-gray-600 text-base">
          Silakan pilih format laporan yang diperlukan
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-[800px]">
        {/* Card 1: Deviasi Proses */}
        <Link
          to="/deviasi-proses"
          className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-[#25D366] hover:translate-y-[-4px] hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col"
        >
          <div className="text-3xl mb-3">⚠️</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Deviasi Proses</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Laporan masalah area Proses.
          </p>
        </Link>

        {/* Card 2: Deviasi Filling & Tunnel */}
        <Link
          to="/deviasi-inline"
          className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-[#25D366] hover:translate-y-[-4px] hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col"
        >
          <div className="text-3xl mb-3">🏭</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Deviasi Filling & Tunnel</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Laporan masalah area mesin Hongju, Hassia, dan area Tunnel/Polybag.
          </p>
        </Link>

        {/* Card 3: Sortir Pouch Issue */}
        <Link
          to="/sortir"
          className="bg-white p-6 rounded-2xl shadow-sm border-l-8 border-[#ffcc00] hover:translate-y-[-4px] hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col md:col-span-2 md:max-w-[388px] md:mx-auto md:w-full"
        >
          <div className="text-3xl mb-3">🔍</div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">Sortir Pouch Issue</h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Laporan Sortir Pemakaian Pouch Issue Tunnel E & F.
          </p>
        </Link>
      </div>
    </div>
  )
}
