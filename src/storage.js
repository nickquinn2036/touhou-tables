const SAVE_KEY = 'touhou_tables_save_v1';

// What a brand new player starts with
const DEFAULT_SAVE = {
  heroSpriteId: 'reimu',
  customHeroName: '',
  heroCustomImage: null,
  bgm: true,
  sfx: true,
  beatenTables: [],
};

export function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_SAVE };

    return {
      ...DEFAULT_SAVE,
      ...parsed,
      heroSpriteId: typeof parsed.heroSpriteId === 'string' ? parsed.heroSpriteId : DEFAULT_SAVE.heroSpriteId,
      customHeroName: typeof parsed.customHeroName === 'string' ? parsed.customHeroName : '',
      heroCustomImage:
        typeof parsed.heroCustomImage === 'string' && parsed.heroCustomImage.startsWith('data:image/png;base64,')
          ? parsed.heroCustomImage
          : null,
      bgm: typeof parsed.bgm === 'boolean' ? parsed.bgm : DEFAULT_SAVE.bgm,
      sfx: typeof parsed.sfx === 'boolean' ? parsed.sfx : DEFAULT_SAVE.sfx,
      beatenTables: Array.isArray(parsed.beatenTables) ? parsed.beatenTables : [],
    };
  } catch {
    return { ...DEFAULT_SAVE };
  }
}

export function updateSave(newFields) {
  const updated = { ...loadSave(), ...newFields };
  localStorage.setItem(SAVE_KEY, JSON.stringify(updated));
  return updated;
}

export function clearCustomHero() {
  return updateSave({
    customHeroName: '',
    heroCustomImage: null,
    heroSpriteId: 'reimu',
  });
}

export function resetAllSave() {
  localStorage.removeItem(SAVE_KEY);
  return { ...DEFAULT_SAVE };
}

export function markTableBeaten(tableMode) {
  const current = loadSave();
  if (!current.beatenTables.includes(tableMode)) {
    updateSave({ beatenTables: [...current.beatenTables, tableMode] });
  }
}

export function resizeImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const size = 192;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        const scale = Math.min(size / img.width, size / img.height);
        const w = img.width * scale;
        const h = img.height * scale;
        const x = (size - w) / 2;
        const y = (size - h) / 2;

        ctx.drawImage(img, x, y, w, h);
        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = reject;
      img.src = event.target.result;
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
