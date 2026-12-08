/** Date the site was built, cached so pages can stay fully static. */
export async function getBuildDate() {
  "use cache";
  return new Date().toISOString();
}
