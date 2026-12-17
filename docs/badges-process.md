# Tradesman Badges — Process

## Client decision

- Tradesman **selects badges themselves**
- **No admin verification** is required
- Selected badges show immediately on the profile
- Tradesman does **not** upload badge images
- Badge logos are fixed options provided by the platform

---

## How it works (step by step)

1. Tradesman opens **My Profile** (`/tradesman/profile`)
2. Opens the **Badges** section
3. Clicks **Add badges** / **Edit badges**
4. Selects one or more badges from the fixed list (e.g. Gas Safe, NICEIC, CHAS)
5. Clicks **Save badges**
6. The matching logo appears automatically on the profile
7. Tradesman can remove a badge later if needed

No certificate check and no admin approve/reject step.

---

## Frontend design

### Where

- Tradesman Profile page → **Badges** card
  - Between Change Password and Portfolio

### UI behaviour

- Empty state when no badges are selected
- Modal picker with searchable badge grid
- Multi-select badges
- Auto logo display after save
- Remove badge from profile grid

### Key files

- `src/components/forms/BadgesSection/BadgesSection.jsx` — UI
- `src/data/badgesData.js` — fixed badge options + logos
- `src/services/tradesmanBadgesApi.js` — save/load helpers
- `src/assets/badges/` — badge logo images
- `src/pages/tradesman/profile/TradesmanProfilePage.jsx` — page integration

### Current storage (temporary)

- If backend badge API is not ready, selected badges are saved in browser `localStorage`
- Key: `tradetrust_tradesman_badges`

---

## Backend work needed

When backend is ready, these APIs should exist:

### 1. Get tradesman badges

- `GET /api/tradesman/badges`
- Returns the list of selected badge IDs for the logged-in tradesman

### 2. Save tradesman badges

- `PUT /api/tradesman/badges`
- Body example:

```json
{
  "badges": [
    { "badgeId": "gas-safe" },
    { "badgeId": "niceic" }
  ]
}
```

### Notes for backend

- Master badge list can stay in frontend for now (`badgesData.js`)
- Or backend can also store a master list later
- No verification status fields needed (`pending` / `approved` / `rejected` not required)
- Optional later: admin can view/remove badges from tradesman details

---

## Admin badge upload (frontend done)

Admin can upload badges for a tradesman from:

`/admin/tradesmen/:id`

### Admin flow

1. Open tradesman details
2. Open **Badges** section
3. Click **Upload badge**
4. Enter **badge name**
5. Upload **badge image**
6. Save — badge shows for that tradesman
7. Admin can remove badges later

### Admin frontend files

- `src/pages/admin/tradesmen/sections/AdminTradesmanBadgesPanel.jsx`
- `src/services/adminTradesmanBadgesApi.js`

### Admin backend APIs needed

- `GET /api/admin/tradesmen/:id/badges`
- `POST /api/admin/tradesmen/:id/badges` (multipart: `name`, `image`)
- `DELETE /api/admin/tradesmen/:id/badges/:badgeId`

Until APIs are ready, admin uploads are stored in localStorage.

## Where badges will also show (next)

1. Customer Quote cards / Quote details
2. Sync admin-uploaded badges to tradesman profile public view

---

## Badge options (current list)

- Gas Safe Register
- NICEIC
- NFRC
- CHAS
- CHAS Accredited Contractor
- Constructionline
- Constructionline Gold
- CSCS
- CITB
- Federation of Master Builders
- TrustMark
- NHBC
- CompetentRoofer
- ISO 9001 & 14001
- SSIP
- FORS
- Acclaim Accreditation
- British Safety Council
- Achilles
- CPA
- European Builders Confederation

---

## Asset note

Current logo files were cropped from client screenshots, so quality is limited.

When client sends clean separate PNG/SVG files, replace files in:

`src/assets/badges/`

No UI logic change should be needed if filenames stay the same.

---

## Summary

**Select badge name → logo shows automatically → no upload → no admin verification.**
