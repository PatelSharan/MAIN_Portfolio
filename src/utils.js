/** Builds a link that opens Gmail's compose window in the browser (instead of Outlook / the default mail app). */
export function gmailLink(to, subject = "", body = "") {
  const params = new URLSearchParams({ view: "cm", fs: "1", to })
  if (subject) params.set("su", subject)
  if (body) params.set("body", body)
  return `https://mail.google.com/mail/?${params.toString()}`
}
