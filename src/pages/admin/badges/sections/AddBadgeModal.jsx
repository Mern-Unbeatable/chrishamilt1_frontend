import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ImagePlus, Loader2, X } from 'lucide-react'
import { validateAdminBadgeUpload } from '@/services/adminBadgesApi'

export default function AddBadgeModal({ open, onClose, onSave, initialBadge = null }) {
  const isEdit = Boolean(initialBadge?.id)
  const fileInputRef = useRef(null)
  const [name, setName] = useState('')
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!open) return undefined

    setName(initialBadge?.name ?? '')
    setFile(null)
    setPreviewUrl(initialBadge?.image ?? '')
    setError('')
    setSaving(false)
    if (fileInputRef.current) fileInputRef.current.value = ''

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose, initialBadge])

  useEffect(() => {
    return () => {
      if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
    }
  }, [previewUrl])

  if (!open) return null

  const handleFileChange = (event) => {
    const nextFile = event.target.files?.[0]
    if (!nextFile) return

    const validation = validateAdminBadgeUpload({
      name: name || 'temp',
      file: nextFile,
      requireFile: true,
    })
    if (!validation.ok && validation.message.includes('Image')) {
      setError(validation.message)
      event.target.value = ''
      return
    }

    if (previewUrl?.startsWith('blob:')) URL.revokeObjectURL(previewUrl)
    setFile(nextFile)
    setPreviewUrl(URL.createObjectURL(nextFile))
    setError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    const validation = validateAdminBadgeUpload({
      name,
      file,
      requireFile: !isEdit,
    })
    if (!validation.ok) {
      setError(validation.message)
      return
    }

    if (isEdit && !file && !initialBadge?.image) {
      setError('Please upload a badge image.')
      return
    }

    setSaving(true)
    try {
      const result = await onSave?.({
        id: initialBadge?.id,
        name: name.trim(),
        file,
      })
      if (result?.ok) {
        onClose?.()
        return
      }
      setError(result?.error || (isEdit ? 'Unable to update badge.' : 'Unable to upload badge.'))
    } finally {
      setSaving(false)
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-100 flex items-end justify-center p-0 sm:items-center sm:p-4">
      <button
        type="button"
        aria-label="Close badge dialog"
        className="absolute inset-0 bg-[#111827]/50"
        onClick={() => {
          if (!saving) onClose?.()
        }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="badge-modal-title"
        className="relative flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:max-h-[88vh] sm:rounded-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
          <h2 id="badge-modal-title" className="text-lg font-semibold text-[#111827]">
            {isEdit ? 'Edit Badge' : 'Add New Badge'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close"
            className="inline-flex size-8 items-center justify-center rounded-lg text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#111827] disabled:opacity-50"
          >
            <X className="size-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-5 py-5">
          <label className="block">
            <span className="text-sm font-medium text-[#111827]">Badge name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
                if (error) setError('')
              }}
              placeholder="e.g. Gas Safe Registered"
              className="mt-2 h-11 w-full rounded-lg border border-[#E5E7EB] bg-white px-4 text-sm text-[#111827] outline-none transition-colors placeholder:text-[#94A3B8] focus:border-btn-primary focus:ring-2 focus:ring-btn-primary/15"
              autoFocus
            />
          </label>

          <div className="mt-5">
            <span className="text-sm font-medium text-[#111827]">Badge image</span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="mt-2 flex w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-4 py-8 text-center transition hover:border-btn-primary hover:bg-[#EFF6FF]/60"
            >
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Badge preview"
                  className="h-20 w-20 rounded-xl object-contain"
                />
              ) : (
                <ImagePlus className="h-8 w-8 text-[#94A3B8]" />
              )}
              <span className="text-sm font-medium text-[#111827]">
                {file ? file.name : isEdit ? 'Change image' : 'Choose image'}
              </span>
              <span className="text-xs text-[#64748B]">
                {isEdit
                  ? 'Optional · PNG, JPG, WEBP or AVIF · max 5MB'
                  : 'PNG, JPG, WEBP or AVIF · max 5MB'}
              </span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg,image/webp,image/avif"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {error ? <p className="mt-4 text-sm text-[#DC2626]">{error}</p> : null}

          <div className="mt-5 border-t border-[#E5E7EB] pt-4">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-btn-primary text-sm font-semibold text-white transition-colors hover:bg-[#0150CC] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? <Loader2 className="size-4 animate-spin" /> : null}
              {saving ? (isEdit ? 'Saving…' : 'Uploading…') : isEdit ? 'Save changes' : 'Upload badge'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  )
}
