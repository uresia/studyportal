export type Clip = {
  id: string;
  subject: string;
  topic: string;
  lesson: number;
  title: string;
  url: string;
  watched: boolean;
};
export function seconds(value: string) {
  if (/^\d+(?:\:\d{1,2}){1,2}$/.test(value))
    return value.split(":").reduce((a, b) => 60 * a + Number(b), 0);
  const parts = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/i.exec(value);
  if (!parts) return 0;
  return (
    Number(parts[1] || 0) * 3600 +
    Number(parts[2] || 0) * 60 +
    Number(parts[3] || 0)
  );
}
export function stamp(time: number) {
  const s = String(time % 60).padStart(2, "0");
  const m = Math.floor(time / 60);
  return m + ":" + s;
}
// Never embed a user-entered address directly. Extract the public identifier
// and construct the iframe on the fixed privacy-enhanced YouTube origin.
export function youtube(value: string) {
  try {
    const raw = value.trim();
    const u = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
    if (
      u.username ||
      u.password ||
      u.port ||
      ![
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "music.youtube.com",
        "youtu.be",
        "www.youtu.be",
        "www.youtube-nocookie.com",
        "youtube-nocookie.com",
      ].includes(u.hostname)
    )
      return;
    const params = u.searchParams;
    const [kind, key] = u.pathname.slice(1).split("/");
    let id: string | null | undefined;
    if (u.hostname.endsWith("youtu.be")) id = kind;
    else if (kind === "watch") id = params.get("v");
    else if (
      ["shorts", "embed", "live", "v"].includes(kind) &&
      key !== "videoseries"
    )
      id = key;
    const playlist = params.get("list");
    const list = playlist && /^[\w-]{8,100}$/.test(playlist) ? playlist : "";
    if (id && !/^[\w-]{11}$/.test(id)) return;
    if (
      !id &&
      (!list ||
        !(kind === "playlist" || (kind === "embed" && key === "videoseries")))
    )
      return;
    const start = Math.min(
      604800,
      seconds(
        params.get("t") || params.get("start") || u.hash.replace(/^#t=/, ""),
      ),
    );
    const href = (at = start) =>
      "https://www.youtube.com/" +
      (id
        ? "watch?v=" +
          id +
          (list ? "&list=" + list : "") +
          (at ? "&t=" + at + "s" : "")
        : "playlist?list=" + list);
    const embed = (at = start) =>
      "https://www.youtube-nocookie.com/embed/" +
      (id || "videoseries") +
      "?rel=0" +
      (list ? "&list=" + list : "") +
      (at ? "&start=" + at : "");
    return { id, list, start, href, embed };
  } catch {
    return;
  }
}
