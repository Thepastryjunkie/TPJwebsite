export function mediaRows(assets) {
  return assets
    .filter((a) => !a.archived_at)
    .map((a) => {
      if (typeof a.id !== 'string' || typeof a.name !== 'string') throw Error('Invalid asset');
      let src = '';
      if (typeof a.existing_src === 'string' && a.existing_src.startsWith('/images/')) {
        try {
          const parts = a.existing_src.slice(8).split('/').map(decodeURIComponent);
          if (
            parts.every((s) => /^[\p{L}\p{N} _(),'’.-]+$/u.test(s) && s !== '.' && s !== '..') &&
            /\.(png|jpe?g|webp|gif)$/i.test(parts.at(-1))
          )
            src = '/images/' + parts.map(encodeURIComponent).join('/');
        } catch {
          // Invalid legacy paths remain visible as metadata only.
        }
      }
      const preview =
        typeof a.thumbnail === 'string' && /^[a-z0-9+/]+=*$/i.test(a.thumbnail)
          ? 'data:image/jpeg;base64,' + a.thumbnail
          : '';
      return {
        id: a.id,
        name: a.name,
        src,
        preview,
        crop: a.crop,
        stored: !a.existing_src && /^[a-f0-9-]{36}$/.test(a.id),
        sourceId: a.source_asset_id,
        cropped: !!a.crop,
      };
    });
}
