'use client'

import { useState, type FormEvent } from 'react'

import { email } from '../components/navigation'
import { button } from '../components/story-styles'

const field =
  'mt-2 block min-h-12 w-full rounded border border-[#4a5a78] bg-raised px-4 py-3 text-[17px] text-chalk'

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')

    const form = event.currentTarget
    const formData = new FormData(form)

    // Το κλειδί του Web3Forms είναι δημόσιο: επιτρέπει μόνο αποστολή προς το email του project.
    formData.append('access_key', '6ff1b060-8e0d-460a-940f-413489c82349')
    formData.append('from_name', 'THE FISHERMEN Website')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const result = await response.json()

      if (response.ok && result.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <label className="block font-medium">
        Όνομα
        <input name="name" type="text" autoComplete="name" required maxLength={100} className={field} />
      </label>
      <label className="block font-medium">
        Email
        <input name="email" type="email" autoComplete="email" required maxLength={254} className={field} />
      </label>
      <label className="block font-medium">
        Θέμα
        <select name="subject" required defaultValue="Γενική ερώτηση" className={field}>
          <option>Γενική ερώτηση</option>
          <option>Scouting report για παίκτη</option>
          <option>Scouting</option>
          <option>Recruitment</option>
          <option>Συνεργασία</option>
        </select>
      </label>
      <label className="block font-medium">
        Μήνυμα
        <textarea name="message" required minLength={10} maxLength={5000} rows={6} className={field} />
      </label>

      <button
        type="submit"
        disabled={status === 'sending'}
        className={`${button} cursor-pointer bg-chalk text-navy disabled:cursor-wait disabled:opacity-60`}
      >
        {status === 'sending' ? 'Στέλνεται' : 'Στείλε το μήνυμα'}
      </button>

      {status === 'success' && <p role="status">Το μήνυμά σου στάλθηκε. Θα σου απαντήσουμε με email.</p>}
      {status === 'error' && (
        <p role="alert">
          Το μήνυμα δεν στάλθηκε. Δοκίμασε ξανά ή γράψε μας στο{' '}
          <a href={`mailto:${email}`} className="underline underline-offset-4">
            {email}
          </a>
          .
        </p>
      )}
    </form>
  )
}
