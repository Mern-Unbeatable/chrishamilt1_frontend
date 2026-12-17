import fmb from '@/assets/badges/fmb.png'
import trustmark from '@/assets/badges/trustmark.png'
import chasAccredited from '@/assets/badges/chas-accredited.png'
import citb from '@/assets/badges/citb.png'
import cscs from '@/assets/badges/cscs.png'
import ebc from '@/assets/badges/ebc.png'
import nhbc from '@/assets/badges/nhbc.png'
import gasSafe from '@/assets/badges/gas-safe.png'
import niceic from '@/assets/badges/niceic.png'
import nfrc from '@/assets/badges/nfrc.png'
import chas from '@/assets/badges/chas.png'
import constructionline from '@/assets/badges/constructionline.png'
import isoCerts from '@/assets/badges/iso-certs.png'
import competentRoofer from '@/assets/badges/competent-roofer.png'
import acclaim from '@/assets/badges/acclaim.png'
import constructionlineGold from '@/assets/badges/constructionline-gold.png'
import fors from '@/assets/badges/fors.png'
import britishSafetyCouncil from '@/assets/badges/british-safety-council.png'
import achilles from '@/assets/badges/achilles.png'
import cpa from '@/assets/badges/cpa.png'
import ssip from '@/assets/badges/ssip.png'

const ADMIN_CATALOG_KEY = 'tradetrust_admin_badge_catalog'

function readAdminCatalog() {
  try {
    const raw = localStorage.getItem(ADMIN_CATALOG_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed
      .map((item) => ({
        id: String(item.id ?? ''),
        name: String(item.name ?? '').trim(),
        image: item.image || item.imageUrl || item.url || item.src || '',
      }))
      .filter((item) => item.id && item.name && item.image)
  } catch {
    return []
  }
}

/**
 * Starter badge options. Admin uploads become the live catalog; these are fallback.
 */
export const BADGE_OPTIONS = [
  { id: 'gas-safe', name: 'Gas Safe Register', image: gasSafe },
  { id: 'niceic', name: 'NICEIC', image: niceic },
  { id: 'nfrc', name: 'NFRC', image: nfrc },
  { id: 'chas', name: 'CHAS', image: chas },
  { id: 'chas-accredited', name: 'CHAS Accredited Contractor', image: chasAccredited },
  { id: 'constructionline', name: 'Constructionline', image: constructionline },
  { id: 'constructionline-gold', name: 'Constructionline Gold', image: constructionlineGold },
  { id: 'cscs', name: 'CSCS', image: cscs },
  { id: 'citb', name: 'CITB', image: citb },
  { id: 'fmb', name: 'Federation of Master Builders', image: fmb },
  { id: 'trustmark', name: 'TrustMark', image: trustmark },
  { id: 'nhbc', name: 'NHBC', image: nhbc },
  { id: 'competent-roofer', name: 'CompetentRoofer', image: competentRoofer },
  { id: 'iso-certs', name: 'ISO 9001 & 14001', image: isoCerts },
  { id: 'ssip', name: 'SSIP', image: ssip },
  { id: 'fors', name: 'FORS', image: fors },
  { id: 'acclaim', name: 'Acclaim Accreditation', image: acclaim },
  { id: 'british-safety-council', name: 'British Safety Council', image: britishSafetyCouncil },
  { id: 'achilles', name: 'Achilles', image: achilles },
  { id: 'cpa', name: 'CPA', image: cpa },
  { id: 'ebc', name: 'European Builders Confederation', image: ebc },
]

export function getBadgeOption(badgeId) {
  if (!badgeId) return null
  const id = String(badgeId)
  return (
    BADGE_OPTIONS.find((item) => item.id === id) ||
    readAdminCatalog().find((item) => item.id === id) ||
    null
  )
}

export function resolveBadgeDisplay(badge) {
  const option = getBadgeOption(badge?.badgeId || badge?.id)
  if (!option) return null

  return {
    id: badge.id || option.id,
    badgeId: option.id,
    name: option.name,
    image: option.image,
    registrationNumber: badge.registrationNumber || '',
  }
}
