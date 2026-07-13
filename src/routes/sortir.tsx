import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/sortir')({
  component: SortirPouchIssue,
})

function SortirPouchIssue() {
  const [tanggal, setTanggal] = useState('')
  const [shift, setShift] = useState('')
  const [varian, setVarian] = useState('')
  const [prod, setProd] = useState('')
  const [ed, setEd] = useState('')
  const [kp, setKp] = useState('')

  const [selectedMachines, setSelectedMachines] = useState<string[]>([])
  const [selectedTunnels, setSelectedTunnels] = useState<string[]>([])

  const [identitasE, setIdentitasE] = useState('')
  const [identitasF, setIdentitasF] = useState('')

  const [issue, setIssue] = useState('')
  const [time, setTime] = useState('')
  const [hasilSortir, setHasilSortir] = useState('')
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

  function toggleTunnel(tun: string) {
    if (selectedTunnels.includes(tun)) {
      setSelectedTunnels(selectedTunnels.filter((item) => item !== tun))
    } else {
      setSelectedTunnels([...selectedTunnels, tun])
    }
  }

  function getIndonesianDay(dateString: string) {
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
    const date = new Date(dateString)
    return days[date.getDay()]
  }

  function formatMessage() {
    let formattedDate = '-'
    if (tanggal) {
      const dayName = getIndonesianDay(tanggal)
      const [year, month, day] = tanggal.split('-')
      formattedDate = `${dayName}, ${day}/${month}/${year}`
    }

    const machineString = selectedMachines.length > 0 ? selectedMachines.join(', ') : '-'
    const tunnelString = selectedTunnels.length > 0 ? selectedTunnels.join(', ') : '-'

    let msg = `*UPDATE HASIL SORTIR PEMAKAIAN POUCH ISSUE*`
    msg += `\n${formattedDate}`
    msg += `\nShift : ${shift || '-'}`

    msg += `\n\n*IDENTITAS PRODUK*`
    msg += `\n_Varian_ : ${varian || '-'}`
    msg += `\n_Prod_ : ${prod || '-'}`
    msg += `\n_Expired Date_ : ${ed || '-'}`
    msg += `\n_KP_ : ${kp || '-'}`
    msg += `\n_Machine_ : ${machineString}`
    msg += `\n_Tunnel_ : ${tunnelString}`

    msg += `\n\n*IDENTITAS POUCH ISSUE*`
    if (selectedTunnels.includes('Tunnel E')) {
      msg += `\n*Tunnel E*\n${identitasE || '-'}`
    }
    if (selectedTunnels.includes('Tunnel F')) {
      msg += `\n*Tunnel F*\n${identitasF || '-'}`
    }
    if (selectedTunnels.length === 0) {
      msg += `\n-`
    }

    msg += `\n\n*ISSUE*\n${issue || '-'}`
    msg += `\n\n*TIME*\n${time || '-'}`
    msg += `\n\n*HASIL SORTIR CONVEYOR PENGHUBUNG*\n${hasilSortir || '-'}`
    msg += `\n\n*NOTE*\n${note || '-'}`
    msg += `\n\ncc: `

    return msg
  }

  function kirimWA() {
    const text = formatMessage()
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank')
  }

  function copyText() {
    const text = formatMessage()
    navigator.clipboard.writeText(text).then(() => {
      alert('Laporan berhasil disalin!')
    }).catch(() => {
      alert('Gagal menyalin teks.')
    })
  }

  const machineOptions = [
    'Hongju 1',
    'Hongju 2',
    'Hongju 3',
    'Hongju 4',
    'Hongju 5',
    'Hongju 6',
    'All Hongju',
  ]

  const tunnelOptions = ['Tunnel E', 'Tunnel F']

  return (
    <div className="min-h-screen bg-[#f0f2f5] py-8 px-4 flex justify-center">
      <div className="bg-white w-full max-w-[600px] p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
        <div className="mb-6">
          <Link
            to="/"
            className="text-[#075e54] font-bold text-sm tracking-wide hover:text-[#25D366] transition-colors"
          >
            ← KEMBALI KE MENU UTAMA
          </Link>
        </div>

        <h2 className="text-xl md:text-2xl font-extrabold text-center text-gray-800 tracking-tight mb-8">
          UPDATE HASIL SORTIR POUCH ISSUE
        </h2>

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
              placeholder="Contoh: Shift 2"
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
                value={kp}
                onChange={(e) => setKp(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
                MACHINE (BISA PILIH &gt;1):
              </label>
              <div className="grid grid-cols-2 gap-3 bg-gray-50/50 p-4 border border-gray-150 rounded-xl">
                {machineOptions.map((opt) => (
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
                TUNNEL (BISA PILIH &gt;1):
              </label>
              <div className="grid grid-cols-2 gap-3 bg-gray-50/50 p-4 border border-gray-150 rounded-xl">
                {tunnelOptions.map((opt) => (
                  <label key={opt} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={selectedTunnels.includes(opt)}
                      onChange={() => toggleTunnel(opt)}
                      className="w-4.5 h-4.5 rounded border-gray-300 text-[#25D366] focus:ring-[#25D366]"
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-gray-100/80 p-3 rounded-lg font-bold text-[#075e54] border-l-4 border-[#25D366] text-xs tracking-wider">
            IDENTITAS POUCH ISSUE
          </div>

          {selectedTunnels.includes('Tunnel E') && (
            <div className="bg-[#fff9e6] p-4 rounded-xl border-l-4 border-[#ffcc00] space-y-2">
              <label className="block text-xs font-bold text-gray-700 tracking-wider">
                Identitas Pouch - Tunnel E:
              </label>
              <textarea
                rows={2}
                placeholder="Masukkan detail pouch Tunnel E..."
                value={identitasE}
                onChange={(e) => setIdentitasE(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] bg-white"
              />
            </div>
          )}

          {selectedTunnels.includes('Tunnel F') && (
            <div className="bg-[#fff9e6] p-4 rounded-xl border-l-4 border-[#ffcc00] space-y-2">
              <label className="block text-xs font-bold text-gray-700 tracking-wider">
                Identitas Pouch - Tunnel F:
              </label>
              <textarea
                rows={2}
                placeholder="Masukkan detail pouch Tunnel F..."
                value={identitasF}
                onChange={(e) => setIdentitasF(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] bg-white"
              />
            </div>
          )}

          <div className="bg-gray-100/80 p-3 rounded-lg font-bold text-[#075e54] border-l-4 border-[#25D366] text-xs tracking-wider">
            DETAIL LAPORAN
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              ISSUE:
            </label>
            <textarea
              rows={3}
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
              placeholder="Contoh: 10.00 - 11.30 WIB"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              HASIL SORTIR CONVEYOR PENGHUBUNG:
            </label>
            <textarea
              rows={6}
              placeholder="Masukkan hasil sortir secara detail di sini..."
              value={hasilSortir}
              onChange={(e) => setHasilSortir(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              NOTE:
            </label>
            <textarea
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={kirimWA}
              className="flex-1 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-xl font-bold tracking-wider transition-colors uppercase text-sm shadow-sm"
            >
              Kirim WA
            </button>
            <button
              type="button"
              onClick={copyText}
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
