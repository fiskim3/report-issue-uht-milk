import { createFileRoute, Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'

export const Route = createFileRoute('/deviasi-proses')({
  component: DeviasiProses,
})

function DeviasiProses() {
  const [tanggal, setTanggal] = useState('')
  const [shift, setShift] = useState('')
  const [varian, setVarian] = useState('')
  const [pro, setPro] = useState('')
  const [batch, setBatch] = useState('')
  const [tanki, setTanki] = useState('')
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

    let msg = `*UPDATE DEVIASI PROSES*`
    msg += `\n${formattedDate}`
    msg += `\nShift : ${shift || '-'}`

    msg += `\n\n*IDENTITAS PRODUK*`
    msg += `\n_Varian_ : ${varian || '-'}`
    msg += `\n_Pro_ : ${pro || '-'}`
    msg += `\n_Batch_ : ${batch || '-'}`
    msg += `\n_Tanki_ : ${tanki || '-'}`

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
      alert('Laporan Proses berhasil disalin!')
    }).catch(() => {
      alert('Gagal menyalin teks.')
    })
  }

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

        <h2 className="text-xl md:text-2xl font-extrabold text-center text-gray-800 tracking-tight mb-8">
          UPDATE DEVIASI PROSES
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
                placeholder="Contoh: Bites Strawberry"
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
                placeholder="Masukan Tanggal produksi"
                value={pro}
                onChange={(e) => setPro(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
                BATCH:
              </label>
              <input
                type="text"
                placeholder="Contoh: 4"
                value={batch}
                onChange={(e) => setBatch(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
                TANKI:
              </label>
              <input
                type="text"
                placeholder="Contoh: Mixing Tank 1"
                value={tanki}
                onChange={(e) => setTanki(e.target.value)}
                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 bg-gray-50/50"
              />
            </div>
          </div>

          <hr className="border-gray-100" />

          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-2">
              ISSUE:
            </label>
            <textarea
              rows={3}
              placeholder="Jelaskan masalah proses..."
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
              placeholder="Contoh: 13:00 - 14:00 WIB"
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
