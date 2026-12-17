import { useEffect, useState } from 'react'
import { Award, Loader2, Pencil, Plus, Trash2 } from 'lucide-react'
import DashboardPageHeader from '@/components/dashboard/DashboardPageHeader'
import { showApiErrorFromError, showConfirmAlert, showSuccessAlert } from '@/helpers/showAppAlert'
import AddBadgeModal from '@/pages/admin/badges/sections/AddBadgeModal'
import {
  createAdminBadge,
  deleteAdminBadge,
  fetchAdminBadges,
  updateAdminBadge,
} from '@/services/adminBadgesApi'

function formatDate(value) {
  if (!value) return '—'
  try {
    return new Date(value).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return '—'
  }
}

export default function AdminBadgesPage() {
  const [badges, setBadges] = useState([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingBadge, setEditingBadge] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      try {
        const data = await fetchAdminBadges()
        if (!cancelled) setBadges(data)
      } catch (err) {
        if (!cancelled) {
          setBadges([])
          await showApiErrorFromError(err, 'Unable to load badges')
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  const openCreateModal = () => {
    setEditingBadge(null)
    setModalOpen(true)
  }

  const openEditModal = (badge) => {
    setEditingBadge(badge)
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    setEditingBadge(null)
  }

  const handleSaveBadge = async ({ id, name, file }) => {
    try {
      if (id) {
        const updated = await updateAdminBadge(id, { name, file })
        setBadges((prev) => prev.map((item) => (item.id === id ? updated : item)))
        await showSuccessAlert({
          title: 'Badge updated',
          text: `"${updated.name}" has been saved.`,
        })
      } else {
        const created = await createAdminBadge({ name, file })
        setBadges((prev) => [created, ...prev.filter((item) => item.id !== created.id)])
        await showSuccessAlert({
          title: 'Badge uploaded',
          text: 'Tradesmen can now select it on their profile.',
        })
      }
      return { ok: true }
    } catch (err) {
      await showApiErrorFromError(err, id ? 'Unable to update badge' : 'Unable to upload badge')
      return {
        ok: false,
        error: err?.message || (id ? 'Unable to update badge.' : 'Unable to upload badge.'),
      }
    }
  }

  const handleDelete = async (badge) => {
    const confirmation = await showConfirmAlert({
      title: 'Delete badge?',
      text: `"${badge.name}" will be removed from the catalog.`,
      confirmButtonText: 'Delete badge',
      cancelButtonText: 'Keep badge',
    })
    if (!confirmation.isConfirmed) return

    try {
      await deleteAdminBadge(badge.id)
      setBadges((prev) => prev.filter((item) => item.id !== badge.id))
      await showSuccessAlert({
        title: 'Badge deleted',
        text: `"${badge.name}" has been removed.`,
      })
    } catch (err) {
      await showApiErrorFromError(err, 'Unable to delete badge')
    }
  }

  return (
    <>
      <div className="space-y-4">
        <DashboardPageHeader
          title="Badges"
          description="Upload badge name and image once. Tradesmen pick from this catalog on their profile."
        />

        <section className="rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#111827]">Badge catalog</h2>
              <p className="mt-0.5 text-xs text-[#64748B]">
                {loading ? 'Loading…' : `${badges.length} badge${badges.length === 1 ? '' : 's'}`}
              </p>
            </div>
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-btn-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0150CC]"
            >
              <Plus className="size-4" strokeWidth={2.25} />
              Add New
            </button>
          </div>

          <div className="my-4 border-t border-[#E5E7EB]" aria-hidden />

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-16 text-sm text-[#64748B]">
              <Loader2 className="h-4 w-4 animate-spin" />
              Loading badges…
            </div>
          ) : badges.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#E5E7EB] bg-[#F8FAFC] px-4 py-12 text-center">
              <Award className="mx-auto mb-3 h-8 w-8 text-[#CBD5E1]" />
              <p className="text-sm font-medium text-[#111827]">No badges uploaded yet</p>
              <p className="mt-1 text-xs text-[#64748B]">
                Click Add New to upload a badge name and image.
              </p>
            </div>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {badges.map((badge) => (
                <li
                  key={badge.id}
                  className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]/70 p-3"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-[#E5E7EB]">
                    <img
                      src={badge.image}
                      alt={badge.name}
                      className="h-full w-full object-contain p-1.5"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#111827]">{badge.name}</p>
                    <p className="mt-0.5 text-xs text-[#64748B]">{formatDate(badge.createdAt)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(badge)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] transition hover:bg-[#EFF6FF] hover:text-btn-primary"
                      aria-label={`Edit ${badge.name}`}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(badge)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#94A3B8] transition hover:bg-rose-50 hover:text-rose-600"
                      aria-label={`Delete ${badge.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      <AddBadgeModal
        open={modalOpen}
        initialBadge={editingBadge}
        onClose={closeModal}
        onSave={handleSaveBadge}
      />
    </>
  )
}
