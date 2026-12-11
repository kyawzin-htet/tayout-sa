import Pick from './Pick.jsx'
import Study from './Study.jsx'
import Type from './Type.jsx'
import Write from './Write.jsx'

// Practice modes in tab order. Add a mode by creating a component, listing it here,
// and adding its key to the strings files (the key is also its label).
export const MODES = [
  { key: 'learn', View: Study },
  { key: 'type', View: Type },
  { key: 'pick', View: Pick },
  { key: 'write', View: Write },
]

export const modeByKey = (key) => MODES.find((m) => m.key === key) || MODES[0]
