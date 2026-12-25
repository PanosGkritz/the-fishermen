import { button } from './story'
import { email, instagramMessage } from './navigation'

const outline = `${button} text-center`

// Για κάθε πακέτο το email ανοίγει με έτοιμο θέμα και τα στοιχεία που χρειαζόμαστε.
export function reportEmail(packageName = 'Scouting report') {
  const body = 'Ηλικία:\nΟμάδα:\nΘέση:\nΒίντεο (link, αν έχεις):\n'

  return `mailto:${email}?subject=${encodeURIComponent(packageName)}&body=${encodeURIComponent(body)}`
}

export function ContactButtons({
  packageName,
  primaryClass = 'bg-chalk text-navy',
}: {
  packageName?: string
  primaryClass?: string
}) {
  const about = packageName && <span className="sr-only"> για {packageName}</span>

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a
        href={instagramMessage}
        target="_blank"
        rel="noopener noreferrer"
        className={`${outline} ${primaryClass}`}
      >
        Μήνυμα στο Instagram{about}
      </a>
      <a href={reportEmail(packageName)} className={outline}>
        Στείλε email{about}
      </a>
    </div>
  )
}
