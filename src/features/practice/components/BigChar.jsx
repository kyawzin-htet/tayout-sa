import { scriptByKey } from '@/data'

// lang lets the browser pick simplified or traditional glyph shapes.
const langOf = (item) => scriptByKey(item.script).lang

export default function BigChar({ item }) {
  return (
    <div className="big hz" lang={langOf(item)}>
      {item.j}
    </div>
  )
}

// Faint character behind the drawing canvas, for tracing.
export function GuideChar({ item, hidden }) {
  return (
    <div className="guide hz" lang={langOf(item)} hidden={hidden}>
      {item.j}
    </div>
  )
}
