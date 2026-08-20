/** Join a path onto the configured base, without double slashes. */
export function href(path = ""): string {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}/${path}`.replace(/\/{2,}/g, "/");
}
