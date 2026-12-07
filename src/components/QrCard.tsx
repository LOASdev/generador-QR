import { QRCodeSVG } from 'qrcode.react'

type QrCardProps = {
  link: string | null
}

function QrCard({ link }: QrCardProps) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-md">
      {link === null ? (
        <QRCodeSVG
          value="https://example.com"
          size={200}
          role="img"
          aria-label="QR de ejemplo"
          className="blur-sm"
        />
      ) : (
        <QRCodeSVG value={link} size={200} role="img" aria-label={`QR de ${link}`} />
      )}
    </div>
  )
}

export default QrCard
