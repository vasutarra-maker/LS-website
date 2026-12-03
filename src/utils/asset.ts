/**
 * Resolves public/ asset paths cleanly for both root deployments (/)
 * and subpath deployments such as GitHub Pages (/repo-name/).
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  const clean = path.startsWith('/') ? path.slice(1) : path;
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}
