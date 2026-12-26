// Renders a text string with framework names and clause numbers kept left-to-right and unbroken.
// Without this, a clause such as 2-5-3-1 or 4-2 is shown reversed inside Arabic text,
// and a name such as ECC-2:2024 can be split across two lines.
const TOKEN = /(NCA ECC-2:2024|ECC-2:2024|CCC-2:2024|DCC-1:2022|PCI DSS v4\.0\.1|ISO\/IEC 27001:2022|NIST CSF 2\.0|\d+(?:-\d+)+|\d+(?:\.\d+){2,})/g

// The same for text inside a drawing, where only characters can say it: isolate, left to right.
export const drawnText = (text) => text.replace(TOKEN, '\u2066$1\u2069')

export default function Tx({ children }) {
  const parts = String(children ?? '').split(TOKEN)
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <bdi key={i} dir="ltr" className="whitespace-nowrap">{part}</bdi>
    ) : (
      part
    )
  )
}
