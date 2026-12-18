---
'@gogoui/ui': patch
---

FoldingSection shows its content at a desk again: folded, its panel is now `hidden="until-found"`, which Tailwind's reset leaves to `content-visibility` instead of an important `display: none` no utility could undo, and find-in-page opens it on a phone.
