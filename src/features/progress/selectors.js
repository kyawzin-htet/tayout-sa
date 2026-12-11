export const scriptOf = (st) => st.script || 'simp'

// Mastery level 0–5 for one character.
export const level = (st, j) => st.s[j]?.b || 0
