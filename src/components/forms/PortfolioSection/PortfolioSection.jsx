import { useEffect, useId, useRef, useState } from 'react'
import { Eye, Images, Trash2, Upload, X } from 'lucide-react'
import { cn } from '@/helpers/cn'
import { showConfirmAlert, showErrorAlert, showSuccessAlert } from '@/helpers/showAppAlert'
import {
  deleteTradesmanPortfolioPhoto,
  fetchTradesmanPortfolio,
  PORTFOLIO_LIMITS,
  uploadTradesmanPortfolioPhotos,
  validatePortfolioFiles,
} from '@/services/tradesmanPortfolioApi'

function PortfolioLightbox({ photo, onClose }) {
  if (!photo) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio photo preview"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 inline-flex size-10 items-center justify-center rounded-full bg-white/90 text-[#111827] transition-colors hover:bg-white"
        aria-label="Close preview"
      >
        <X className="size-5" />
      </button>
      <img
        src={photo.url}
        alt={photo.alt || 'Portfolio photo'}
        className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      />
    </div>
  )
}

function EmptyPortfolio({ editable }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-white text-btn-primary shadow-sm ring-1 ring-[#E5E7EB]">
        <Images className="size-5" strokeWidth={1.75} />
      </div>
      <p className="mt-4 text-sm font-semibold text-[#111827]">No portfolio photos yet</p>
      <p className="mt-1.5 max-w-sm text-sm leading-6 text-[#64748B]">
        {editable
          ? 'Upload photos of your completed work so customers can see your quality before hiring.'
          : 'This tradesman has not uploaded any portfolio photos yet.'}
      </p>
    </div>
  )
}

export default function PortfolioSection({
  editable = true,
  tradesmanId,
  forSelf = false,
  className = '',
  title = 'Portfolio',
  description = 'Showcase your completed work with clear project photos.',
}) {
  const inputId = useId()
  const inputRef = useRef(null)
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [previewPhoto, setPreviewPhoto] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function loadPortfolio() {
      setLoading(true)
      try {
        const items = await fetchTradesmanPortfolio({ tradesmanId, forSelf })
        if (!cancelled) setPhotos(items)
      } catch (error) {
        if (!cancelled) {
          setPhotos([])
          // 404 = API not implemented yet; keep empty state without blocking the page.
          if (error?.status !== 404) {
            await showErrorAlert({
              title: 'Unable to load portfolio',
              text: error?.message || 'Please try again.',
            })
          }
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadPortfolio()

    return () => {
      cancelled = true
    }
  }, [tradesmanId, forSelf])

  useEffect(() => {
    if (!previewPhoto) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setPreviewPhoto(null)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [previewPhoto])

  const remainingSlots = Math.max(PORTFOLIO_LIMITS.maxImages - photos.length, 0)

  const handleFiles = async (fileList) => {
    if (!editable || uploading) return

    const validation = validatePortfolioFiles(fileList, photos.length)
    if (!validation.ok) {
      await showErrorAlert({ title: 'Upload not allowed', text: validation.message })
      return
    }

    setUploading(true)
    try {
      const uploaded = await uploadTradesmanPortfolioPhotos(validation.files)
      setPhotos((current) => [...uploaded, ...current].slice(0, PORTFOLIO_LIMITS.maxImages))
      await showSuccessAlert({
        title: 'Photos uploaded',
        text:
          uploaded.length === 1
            ? '1 portfolio photo was added.'
            : `${uploaded.length} portfolio photos were added.`,
      })
    } catch (error) {
      await showErrorAlert({
        title: 'Upload failed',
        text: error?.message || 'Unable to upload portfolio photos.',
      })
    } finally {
      setUploading(false)
    }
  }

  const handleDelete = async (photo) => {
    if (!editable || !photo?.id || deletingId) return

    const result = await showConfirmAlert({
      title: 'Remove photo?',
      text: 'This portfolio photo will be removed from your profile.',
      confirmButtonText: 'Remove',
    })

    if (!result?.isConfirmed) return

    setDeletingId(photo.id)
    try {
      await deleteTradesmanPortfolioPhoto(photo.id)
      if (photo.local && photo.url?.startsWith('blob:')) {
        URL.revokeObjectURL(photo.url)
      }
      setPhotos((current) => current.filter((item) => item.id !== photo.id))
      if (previewPhoto?.id === photo.id) setPreviewPhoto(null)
    } catch (error) {
      await showErrorAlert({
        title: 'Delete failed',
        text: error?.message || 'Unable to remove this photo.',
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section
      className={cn(
        'overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm',
        className,
      )}
    >
      <div className="border-b border-[#E5E7EB] bg-[#F9FAFB] px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold tracking-wide text-[var(--primary-text)] uppercase">
              {title}
            </h3>
            <p className="mt-1 text-sm text-[#64748B]">{description}</p>
          </div>
          <span className="inline-flex items-center rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#374151] ring-1 ring-[#E5E7EB]">
            {photos.length}/{PORTFOLIO_LIMITS.maxImages} photos
          </span>
        </div>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        {editable ? (
          <div
            role="button"
            tabIndex={0}
            aria-disabled={uploading || remainingSlots === 0}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                if (!uploading && remainingSlots > 0) inputRef.current?.click()
              }
            }}
            onClick={() => {
              if (!uploading && remainingSlots > 0) inputRef.current?.click()
            }}
            onDragOver={(event) => {
              event.preventDefault()
              if (remainingSlots > 0) setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault()
              setDragging(false)
              if (remainingSlots > 0) handleFiles(event.dataTransfer.files)
            }}
            className={cn(
              'flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed px-4 py-8 text-center transition-colors',
              uploading || remainingSlots === 0
                ? 'cursor-not-allowed border-[#E5E7EB] bg-[#F8FAFC] opacity-70'
                : dragging
                  ? 'border-btn-primary bg-[#EFF6FF]'
                  : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-btn-primary/60 hover:bg-[#F8FAFC]',
            )}
          >
            <div className="flex size-11 items-center justify-center rounded-full bg-white text-btn-primary shadow-sm ring-1 ring-[#E5E7EB]">
              <Upload className="size-5" strokeWidth={1.75} />
            </div>
            <p className="mt-3 text-sm font-semibold text-btn-primary">
              {uploading ? 'Uploading photos…' : 'Click to upload or drag and drop'}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">
              PNG, JPG, WEBP or AVIF up to 5MB · {remainingSlots} slots left
            </p>
            <input
              ref={inputRef}
              id={inputId}
              type="file"
              multiple
              accept="image/png,image/jpeg,image/jpg,image/webp,image/avif"
              className="sr-only"
              disabled={uploading || remainingSlots === 0}
              onChange={(event) => {
                handleFiles(event.target.files)
                event.target.value = ''
              }}
            />
          </div>
        ) : null}

        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={`skeleton-${index}`}
                className="aspect-square animate-pulse rounded-xl bg-[#F1F5F9]"
              />
            ))}
          </div>
        ) : photos.length === 0 ? (
          <EmptyPortfolio editable={editable} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {photos.map((photo) => {
              const isDeleting = deletingId === photo.id

              return (
                <article
                  key={photo.id}
                  className="group relative aspect-square overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]"
                >
                  <img
                    src={photo.url}
                    alt={photo.alt || 'Portfolio photo'}
                    className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />

                  <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/55 via-black/10 to-transparent p-2 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => setPreviewPhoto(photo)}
                      className="inline-flex size-8 items-center justify-center rounded-full bg-white/95 text-[#111827] shadow-sm transition-colors hover:bg-white"
                      aria-label="Preview photo"
                    >
                      <Eye className="size-4" />
                    </button>

                    {editable ? (
                      <button
                        type="button"
                        disabled={isDeleting}
                        onClick={() => handleDelete(photo)}
                        className="inline-flex size-8 items-center justify-center rounded-full bg-white/95 text-[#DC2626] shadow-sm transition-colors hover:bg-white disabled:opacity-60"
                        aria-label="Delete photo"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    ) : null}
                  </div>

                  {isDeleting ? (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/35 text-xs font-semibold text-white">
                      Removing…
                    </div>
                  ) : null}
                </article>
              )
            })}
          </div>
        )}
      </div>

      <PortfolioLightbox photo={previewPhoto} onClose={() => setPreviewPhoto(null)} />
    </section>
  )
}
