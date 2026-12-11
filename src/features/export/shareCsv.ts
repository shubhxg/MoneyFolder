/**
 * Hands a CSV to the user: the iOS share sheet when files can be shared, otherwise a download.
 * Resolves to how it was delivered, or `cancelled` if the user dismissed the share sheet.
 */
export async function shareCsv(
  text: string,
  filename: string,
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  const file = new File([text], filename, { type: 'text/csv' });
  try {
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file], title: filename });
      return 'shared';
    }
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') return 'cancelled';
    // Any other share failure falls through to a plain download.
  }
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Give the browser a moment to start the download before releasing the blob.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'downloaded';
}
