import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/deviasi-inline')({
  component: DeviasiInline,
})

function DeviasiInline() {
  const [currentMode, setCurrentMode] = useState<'filling' | 'tunnel'>('filling')
  const [tanggal, setTanggal] = useState('')
  const [shift, setShift] = useState('')
  const [varian, setVarian] = useState('')
  const [prod, setProd] = useState('')
  const [ed, setEd] = useState('')
  const [kp, setKp] = useState('')

  // Machine Checkboxes State
  const [selectedMachines, setSelectedMachines] = useState<string[]>([])
  const [selectedNozzles, setSelectedNozzles] = useState<string[]>([])

  const [issue, setIssue] = useState('')
  const [time, setTime] = useState('')
  const [cause, setCause] = useState('')
  const [action, setAction] = useState('')
  const [result, setResult] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]
    setTanggal(today)
  }, [])

  function toggleMachine(mc: string) {
    if (selectedMachines.includes(mc)) {
      setSelectedMachines(selectedMachines.filter((item) => item !== mc))
    } else {
      setSelectedMachines([...selectedMachines, mc])
    }
  }

  function toggleNozzle(nozzle: string) {
    if (selectedNozzles.includes(nozzle)) {
      setSelectedNozzles(selectedNozzles.filter((item) => item !== nozzle))
    } else {
      setSelectedNozzles([...selectedNozzles, nozzle])
    }
  }

  function getIndonesianDay(dateString: string) {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
    const date = new Date(dateString)
    return days[date.getDay()]
  }

  function generateMessage() {
    let formattedDate = '-'
    if (tanggal) {
      const dayName = getIndonesianDay(tanggal)
      const [year, month, day] = tanggal.split('-')
      formattedDate = `${dayName}, ${day}/${month}/${year}`
    }

    const machineString = selectedMachines.length > 0 ? selectedMachines.join(', ') : '-'
    const nozzleString = selectedNozzles.length > 0 ? selectedNozzles.join(', ') : '-'

    const header = currentMode === 'filling' ? 'UPDATE DEVIASI FILLING' : 'UPDATE DEVIASI AREA TUNNEL'

    let msg = `*${header}*`
    msg += `\n${formattedDate}`
    msg += `\nShift : ${shift || '-'}`
    msg += `\n\n*IDENTITAS PRODUK*`
    msg += `\n_Varian_ : ${varian || '-'}`
    msg += `\n_Prod_ : ${prod || '-'}`
    msg += `\n_Expired Date_ : ${ed || '-'}`
    msg += `\n_Kp_ : ${kp || '-'}`
    msg += `\n_Machine_ : ${machineString}`

    if (currentMode === 'filling') {
      msg += `\n_Nozzle_ : ${nozzleString}`
    }

    msg += `\n\n*ISSUE*\n${issue || '-'}`
    msg += `\n\n*TIME*\n${time || '-'}`
    msg += `\n\n*CAUSE*\n${cause || '-'}`
    msg += `\n\n*ACTION*\n${action || '-'}`
    msg += `\n\n*RESULT*\n${result || '-'}`
    msg += `\n\n*NOTE*\n${note || '-'}`
    msg += `\n\ncc: `

    return msg
  }

  function kirimKeWhatsApp() {
    const text = generateMessage()
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  function salinTeks() {
    const text = generateMessage()
    navigator.clipboard.writeText(text).then(() => {
      alert('Laporan berhasil disalin!')
    }).catch(() => {
      alert('Gagal menyalin teks.')
    })
  }

  const machineFillOptions = [
    'Hongju 1',
    'Hongju 2',
    'Hongju 3',
    'Hongju 4',
    'Hongju 5',
    'Hongju 6',
    'Hassia 1',
    'Hassia 2',
    'Hassia 3',
    'Hassia 4',
    'All Hongju',
    'All Hassia',
  ]

  const nozzleOptions = ['1', '2', '3', '4', '5', '6', '7', '8', 'All Nozzle']

  const machineTunnelOptions = [
    'Tunnel D',
    'Tunnel E',
    'Tunnel F',
    'Tunnel G',
    'Polybag 1',
    'Polybag 2',
  ]

  return (
    <div className="min-h-screen bg-[#f0f2f5] py-8 px-4 flex justify-center">
      <div className="bg-white w-full max-w-[550px] p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="mb-6">
          <Link
            to="/"
            className="text-[#075e54] font-bold text-sm tracking-wide hover:text-[#25D366] transition-colors"
          >
            ← KEMBALI KE MENU UTAMA
          </Link>
        </div>

        <h2 className="text-xl md:text-2xl font-extrabold text-center text-gray-800 tracking-tight mb-6">
          {currentMode === 'filling' ? 'UPDATE DEVIASI FILLING' : 'UPDATE DEVIASI AREA TUNNEL'}
        </h2>

        {/* Tab Group */}
        <div className="flex gap-3 mb-8">
          <button
            type="button"
            onClick={() => {
              setCurrentMode('filling')
              setSelectedMachines([])
            }}
            className={`flex-1 py-3 border-2 border-[#25D366] font-bold rounded-xl transition-all text-xs tracking-wider uppercase ${
              currentMode === 'filling'
                ? 'bg-[#25D366] text-white'
                : 'bg-white text-[#25D366]'
            }`}
          >
            AREA FILLING
          </button>
          <button
            type="button"
            onClick={() => {
              setCurrentMode('tunnel')
              setSelectedMachines([])
            }}
            className={`flex-1 py-3 border-2 border-[#25D366] font-bold rounded-xl transition-all text-xs tracking-wider uppercase ${
              currentMode === 'tunnel'
                ? 'bg-[#25D366] text-white'
                : 'bg-white text-[#25D366]'
            }`}
          >
            AREA TUNNEL
          </button>
        </div>

        <form className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              TANGGAL:
            </label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              SHIFT:
            </label>
            <input
              type="text"
              placeholder="Contoh: Shift 1 / A"
              value={shift}
              onChange={(e) => setShift(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div className="bg-gray-100/80 p-3 rounded-lg font-bold text-[#075e54] border-l-4 border-[#25D366] text-xs tracking-wider">
            IDENTITAS PRODUK
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
                VARIAN:
              </label>
              <input
                type="text"
                placeholder="Contoh: Strawberry 100ml"
                value={varian}
                onChange={(e) => setVarian(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
                PROD:
              </label>
              <input
                type="text"
                placeholder="Masukan Kode Produksi"
                value={prod}
                onChange={(e) => setProd(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
                EXPIRED DATE:
              </label>
              <input
                type="text"
                placeholder="Contoh: 20 Des 2025"
                value={ed}
                onChange={(e) => setEd(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
                KP:
              </label>
              <input
                type="text"
                placeholder="Masukan Nomor KP"
                value={kp}
                onChange={(e) => setKp(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
              />
            </div>
          </div>

          {currentMode === 'filling' && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
                  MACHINE (AREA FILLING):
                </label>
                <div className="grid grid-cols-2 gap-3 bg-gray-50/50 p-4 border border-gray-150 rounded-xl">
                  {machineFillOptions.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={selectedMachines.includes(opt)}
                        onChange={() => toggleMachine(opt)}
                        className="w-4.5 h-4.5 rounded border-gray-300 text-[#25D366] focus:ring-[#25D366]"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
                  NOZZLE (AREA FILLING):
                </label>
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3 bg-[#f0fff4]/50 p-4 border border-[#c3e6cb]/60 rounded-xl">
                  {nozzleOptions.map((opt) => (
                    <label key={opt} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={selectedNozzles.includes(opt)}
                        onChange={() => toggleNozzle(opt)}
                        className="w-4.5 h-4.5 rounded border-gray-300 text-[#25D366] focus:ring-[#25D366]"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {currentMode === 'tunnel' && (
            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
                MACHINE/AREA (AREA TUNNEL):
              </label>
              <div className="grid grid-cols-2 gap-3 bg-gray-50/50 p-4 border border-gray-150 rounded-xl">
                {machineTunnelOptions.map((opt) => (
                  <label key={opt} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={selectedMachines.includes(opt)}
                      onChange={() => toggleMachine(opt)}
                      className="w-4.5 h-4.5 rounded border-gray-300 text-[#25D366] focus:ring-[#25D366]"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <hr className="border-gray-100" />

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              ISSUE:
            </label>
            <textarea
              rows={3}
              placeholder="Jelaskan masalahnya..."
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              TIME:
            </label>
            <input
              type="text"
              placeholder="Contoh: 09:00 - 10:15 WIB"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              CAUSE:
            </label>
            <textarea
              rows={3}
              placeholder="Penyebab masalah..."
              value={cause}
              onChange={(e) => setCause(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              ACTION:
            </label>
            <textarea
              rows={8}
              placeholder="Tulis langkah perbaikan..."
              value={action}
              onChange={(e) => setAction(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              RESULT:
            </label>
            <textarea
              rows={8}
              placeholder="Tulis hasil perbaikan..."
              value={result}
              onChange={(e) => setResult(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              NOTE:
            </label>
            <textarea
              rows={3}
              placeholder="Catatan tambahan..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={kirimKeWhatsApp}
              className="flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-xl font-bold tracking-wider transition-colors uppercase text-sm shadow-sm"
            >
              Kirim ke WhatsApp
            </button>
            <button
              type="button"
              onClick={salinTeks}
              className="flex-1 bg-[#008CBA] hover:bg-[#007096] text-white p-4 rounded-xl font-bold tracking-wider transition-colors uppercase text-sm shadow-sm"
            >
              Salin Teks
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
