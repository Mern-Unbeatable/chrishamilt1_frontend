import sharp from 'sharp'
import fs from 'fs'
import path from 'path'

const outDir = path.join('src', 'assets', 'badges')
fs.mkdirSync(outDir, { recursive: true })

const sheet1 =
  'C:/Users/rakib/.cursor/projects/c-Users-rakib-chrishamilt1-frontend/assets/c__Users_rakib_AppData_Roaming_Cursor_User_workspaceStorage_fafa14076c8b3febeace3edc034db841_images_image-40cb1c22-e701-4ad6-9090-8be90a14ca1e.png'
const sheet3 =
  'C:/Users/rakib/.cursor/projects/c-Users-rakib-chrishamilt1-frontend/assets/c__Users_rakib_AppData_Roaming_Cursor_User_workspaceStorage_fafa14076c8b3febeace3edc034db841_images_image-02f572f3-1169-4143-8d01-4d2c3f60469e.png'
const sheet4 =
  'C:/Users/rakib/.cursor/projects/c-Users-rakib-chrishamilt1-frontend/assets/c__Users_rakib_AppData_Roaming_Cursor_User_workspaceStorage_fafa14076c8b3febeace3edc034db841_images_image-ba22ff72-9074-4782-b951-01d938efbb3d.png'

async function crop(src, name, left, top, width, height) {
  const file = path.join(outDir, `${name}.png`)
  await sharp(src)
    .extract({
      left: Math.max(0, Math.round(left)),
      top: Math.max(0, Math.round(top)),
      width: Math.round(width),
      height: Math.round(height),
    })
    .resize({ width: 320, height: 200, fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .png()
    .toFile(file)
  console.log('wrote', file)
}

// sheet1 585x337 — clean 2x3
{
  const w = 585 / 3
  const h = 337 / 2
  const items = [
    ['fmb', 0, 0],
    ['trustmark', 1, 0],
    ['chas-accredited', 2, 0],
    ['citb', 0, 1],
    ['cscs', 1, 1],
    ['ebc', 2, 1],
  ]
  for (const [name, col, row] of items) {
    await crop(sheet1, name, col * w + 8, row * h + 6, w - 16, h - 12)
  }
}

// sheet4 1024x309 — manual boxes for cleaner cuts
const sheet4Boxes = [
  ['nhbc', 10, 8, 240, 140],
  ['gas-safe', 270, 8, 230, 140],
  ['niceic', 520, 8, 230, 140],
  ['nfrc', 770, 8, 240, 140],
  ['chas', 10, 160, 240, 140],
  ['constructionline', 270, 160, 230, 140],
  ['iso-certs', 520, 160, 230, 140],
  ['competent-roofer', 770, 160, 240, 140],
]
for (const [name, left, top, width, height] of sheet4Boxes) {
  await crop(sheet4, name, left, top, width, height)
}

// sheet3 565x317
await crop(sheet3, 'acclaim', 10, 8, 170, 95)
await crop(sheet3, 'constructionline-gold', 190, 8, 195, 95)
await crop(sheet3, 'fors', 400, 6, 155, 140)
await crop(sheet3, 'british-safety-council', 10, 112, 275, 85)
await crop(sheet3, 'achilles', 300, 120, 245, 75)
await crop(sheet3, 'cpa', 10, 212, 265, 90)
await crop(sheet3, 'ssip', 290, 212, 255, 90)

console.log('done')
