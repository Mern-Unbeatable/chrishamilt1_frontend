import { useEffect, useMemo, useState } from 'react'
import { Award, Check, Plus, Trash2, X } from 'lucide-react'
import { cn } from '@/helpers/cn'
import {
  showConfirmAlert,
  showErrorAlert,
  showSuccessAlert,
} from '@/helpers/showAppAlert'
import {
  fetchBadgeCatalog,
  fetchTradesmanBadges,
  mapBadgesForDisplay,
  saveTradesmanBadges,
} from '@/services/tradesmanBadgesApi'

function EmptyBadges({ editable, onAdd }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-12 text-center">
      <div className="flex size-12 items-center justify-center rounded-full bg-white text-btn-primary shadow-sm ring-1 ring-[#E5E7EB]">
        <Award className="size-5" strokeWidth={1.75} />
      </div>
      <p className="mt-4 text-sm font-semibold text-[#111827]">No badges added yet</p>
      <p className="mt-1.5 max-w-sm text-sm leading-6 text-[#64748B]">
        Select your trade accreditations from the list. Logos are added automatically — no image
        upload needed.
      </p>
      {editable ? (
        <button
          type="button"
          onClick={onAdd}
          className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-btn-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0150CC]"
        >
          <Plus className="size-4" />
          Add badges
        </button>
      ) : null}
    </div>
  )
}

function BadgePickerModal({ open, options, selectedIds, onClose, onSave, saving }) {
  const [draftIds, setDraftIds] = useState(selectedIds)
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) return
    setDraftIds(selectedIds)
    setQuery('')
  }, [open, selectedIds])

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && !saving) onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose, saving])

  const filteredOptions = useMemo(() => {
    const value = query.trim().toLowerCase()
    if (!value) return options
    return options.filter(
      (item) =>
        item.name.toLowerCase().includes(value) || item.id.toLowerCase().includes(value),
    )
  }, [options, query])

  if (!open) return null

  const toggleBadge = (badgeId) => {
    setDraftIds((current) =>
      current.includes(badgeId)
        ? current.filter((id) => id !== badgeId)
        : [...current, badgeId],
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Select badges"
      onClick={() => {
        if (!saving) onClose()
      }}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-xl sm:rounded-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] px-5 py-4 sm:px-6">
          <div>
            <h3 className="text-lg font-bold text-[#111827]">Select badges</h3>
            <p className="mt-1 text-sm text-[#64748B]">
              Choose the accreditations you hold. Logos will show automatically.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="inline-flex size-9 items-center justify-center rounded-full text-[#64748B] transition-colors hover:bg-[#F1F5F9] hover:text-[#111827]"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="border-b border-[#E5E7EB] px-5 py-3 sm:px-6">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search badges…"
            className="h-11 w-full rounded-lg border border-[#E5E7EB] px-3 text-sm text-[#111827] outline-none transition-colors placeholder:text-[#94A3B8] focus:border-btn-primary focus:ring-2 focus:ring-btn-primary/20"
          />
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 sm:px-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filteredOptions.map((badge) => {
              const selected = draftIds.includes(badge.id)

              return (
                <button
                  key={badge.id}
                  type="button"
                  onClick={() => toggleBadge(badge.id)}
                  className={cn(
                    'relative flex flex-col items-center rounded-xl border p-3 text-center transition-colors',
                    selected
                      ? 'border-btn-primary bg-[#EFF6FF] ring-1 ring-btn-primary/30'
                      : 'border-[#E5E7EB] bg-white hover:border-btn-primary/40 hover:bg-[#F8FAFC]',
                  )}
                >
                  <span
                    className={cn(
                      'absolute top-2 right-2 flex size-5 items-center justify-center rounded-full',
                      selected ? 'bg-btn-primary text-white' : 'bg-[#E5E7EB] text-transparent',
                    )}
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <div className="flex h-16 w-full items-center justify-center rounded-lg bg-white p-2">
                    <img
                      src={badge.image}
                      alt=""
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <span className="mt-2 line-clamp-2 text-xs font-semibold text-[#111827]">
                    {badge.name}
                  </span>
                </button>
              )
            })}
          </div>

          {filteredOptions.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#64748B]">
              {options.length === 0
                ? 'No badges are available yet. Ask an admin to upload the catalog.'
                : 'No badges match your search.'}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] px-5 py-4 sm:px-6">
          <p className="text-sm text-[#64748B]">
            <span className="font-semibold text-[#111827]">{draftIds.length}</span> selected
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="inline-flex h-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-4 text-sm font-semibold text-[#374151] transition-colors hover:bg-[#F8FAFC] disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => onSave(draftIds)}
              disabled={saving}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-btn-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0150CC] disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Save badges'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function BadgesSection({
  editable = true,
  className = '',
  title = 'Badges',
  description = 'Select your trade accreditations. Logos are shown automatically.',
}) {
  const [badges, setBadges] = useState([])
  const [catalog, setCatalog] = useState([])
  const [loading, setLoading] = useState(true)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  const selectedIds = useMemo(() => badges.map((item) => item.badgeId), [badges])
  const displayBadges = useMemo(() => mapBadgesForDisplay(badges), [badges])

  useEffect(() => {
    let cancelled = false

    async function loadBadges() {
      setLoading(true)
      try {
        const [itemsResult, catalogResult] = await Promise.allSettled([
          fetchTradesmanBadges(),
          fetchBadgeCatalog(),
        ])

        if (cancelled) return

        if (itemsResult.status === 'fulfilled') {
          setBadges(itemsResult.value)
        } else {
          setBadges([])
          await showErrorAlert({
            title: 'Unable to load badges',
            text: itemsResult.reason?.message || 'Please try again.',
          })
        }

        if (catalogResult.status === 'fulfilled') {
          setCatalog(catalogResult.value)
        } else {
          setCatalog([])
          await showErrorAlert({
            title: 'Unable to load badge catalog',
            text: catalogResult.reason?.message || 'Please try again.',
          })
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    loadBadges()
    return () => {
      cancelled = true
    }
  }, [])

  const handleSave = async (nextIds) => {
    setSaving(true)
    try {
      const saved = await saveTradesmanBadges(nextIds)
      setBadges(saved)
      setPickerOpen(false)
      await showSuccessAlert({
        title: 'Badges updated',
        text:
          saved.length === 0
            ? 'All badges were removed from your profile.'
            : `${saved.length} badge${saved.length === 1 ? '' : 's'} saved to your profile.`,
      })
    } catch (error) {
      await showErrorAlert({
        title: 'Unable to save badges',
        text: error?.message || 'Please try again.',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleRemove = async (badgeId) => {
    const result = await showConfirmAlert({
      title: 'Remove badge?',
      text: 'This badge will be removed from your profile.',
      confirmButtonText: 'Remove',
    })
    if (!result?.isConfirmed) return

    const nextIds = selectedIds.filter((id) => id !== badgeId)
    await handleSave(nextIds)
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
          {editable ? (
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 text-sm font-semibold text-[#111827] transition-colors hover:border-btn-primary hover:text-btn-primary"
            >
              <Plus className="size-4" />
              {displayBadges.length ? 'Edit badges' : 'Add badges'}
            </button>
          ) : null}
        </div>
      </div>

      <div className="p-5 sm:p-6">
        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={`badge-skeleton-${index}`}
                className="h-28 animate-pulse rounded-xl bg-[#F1F5F9]"
              />
            ))}
          </div>
        ) : displayBadges.length === 0 ? (
          <EmptyBadges editable={editable} onAdd={() => setPickerOpen(true)} />
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {displayBadges.map((badge) => (
              <article
                key={badge.badgeId}
                className="group relative flex flex-col items-center rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3"
              >
                <div className="flex h-20 w-full items-center justify-center rounded-lg bg-white p-2">
                  <img
                    src={badge.image}
                    alt={badge.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <p className="mt-2 line-clamp-2 text-center text-xs font-semibold text-[#111827]">
                  {badge.name}
                </p>
                {editable ? (
                  <button
                    type="button"
                    onClick={() => handleRemove(badge.badgeId)}
                    className="absolute top-2 right-2 inline-flex size-7 items-center justify-center rounded-full bg-white text-[#DC2626] opacity-100 shadow-sm ring-1 ring-[#E5E7EB] transition-opacity sm:opacity-0 sm:group-hover:opacity-100"
                    aria-label={`Remove ${badge.name}`}
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </div>

      {editable ? (
        <BadgePickerModal
          open={pickerOpen}
          options={catalog}
          selectedIds={selectedIds}
          onClose={() => {
            if (!saving) setPickerOpen(false)
          }}
          onSave={handleSave}
          saving={saving}
        />
      ) : null}
    </section>
  )
}
