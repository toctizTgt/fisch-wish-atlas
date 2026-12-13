import fs from "node:fs";
import path from "node:path";
import { FISHING_RODS } from "../src/data/rods";
import { ENCHANTMENTS } from "../src/data/enchants";
import { FishingRodSchema, EnchantmentSchema } from "../src/lib/schema";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const ARCHIVE_DIR = path.join(process.cwd(), "media-archive");

let errors = 0;

console.log(`Validating ${FISHING_RODS.length} fishing rods...`);
const seenSlugs = new Set<string>();

for (const rod of FISHING_RODS) {
  if (seenSlugs.has(rod.slug)) {
    console.error(`DUPLICATE SLUG: ${rod.slug}`);
    errors++;
  }
  seenSlugs.add(rod.slug);

  const parsed = FishingRodSchema.safeParse(rod);
  if (!parsed.success) {
    console.error(`SCHEMA ERROR on rod "${rod.slug}":`, parsed.error.flatten());
    errors++;
  }

  // Verify local image exists on disk
  const imgFile = path.join(PUBLIC_DIR, rod.image.localPath);
  if (!fs.existsSync(imgFile)) {
    console.error(`MISSING PUBLIC IMAGE for ${rod.slug}: ${imgFile}`);
    errors++;
  }

  for (const g of rod.gallery) {
    const gFile = path.join(PUBLIC_DIR, g.localPath);
    if (!fs.existsSync(gFile)) {
      console.error(`MISSING GALLERY IMAGE for ${rod.slug}: ${gFile}`);
      errors++;
    }
  }
}

console.log(`Validating ${ENCHANTMENTS.length} enchantments...`);
const seenEnchants = new Set<string>();
for (const ench of ENCHANTMENTS) {
  if (seenEnchants.has(ench.id)) {
    console.error(`DUPLICATE ENCHANT ID: ${ench.id}`);
    errors++;
  }
  seenEnchants.add(ench.id);

  const parsed = EnchantmentSchema.safeParse(ench);
  if (!parsed.success) {
    console.error(`SCHEMA ERROR on enchant "${ench.id}":`, parsed.error.flatten());
    errors++;
  }

  if (ench.relicIcon) {
    const iconFile = path.join(PUBLIC_DIR, ench.relicIcon);
    if (!fs.existsSync(iconFile)) {
      console.error(`MISSING RELIC ICON for ${ench.id}: ${iconFile}`);
      errors++;
    }
  }
}

// Verify media-archive integrity
for (const reqFile of ["README.md", "manifest.json", "videos/catalog.json", "videos/CATALOG.md"]) {
  if (!fs.existsSync(path.join(ARCHIVE_DIR, reqFile))) {
    console.error(`MISSING MEDIA ARCHIVE FILE: ${reqFile}`);
    errors++;
  }
}

if (errors > 0) {
  console.error(`\nVALIDATION FAILED with ${errors} error(s).`);
  process.exit(1);
}

console.log(
  `\nVALIDATION PASSED: ${FISHING_RODS.length} rods, ${ENCHANTMENTS.length} enchants, all local images & media-archive verified!`
);
