import { useState } from 'react'

import preview from '#.storybook/preview'

import { FieldShell } from './field-shell.tsx'
import { TemplateTextarea } from './template-textarea.tsx'

const meta = preview.meta({
  title: 'Formulaires/Saisie/TemplateTextarea',
  component: TemplateTextarea,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

const variables = [
  { name: 'prenom', label: 'Prénom' },
  { name: 'date', label: 'Date' },
  { name: 'lieu', label: 'Lieu' },
]

/**
 * A reminder's text: {prenom} and {date} in blue, {prenon} (a typo) in
 * red; the buttons insert a variable at the caret.
 */
export const Reminder = meta.story({
  render: function Render() {
    const [text, setText] = useState(
      'Bonjour {prenom}, votre visite du {date} approche. À bientôt, {prenon} !',
    )
    return (
      <div className="max-w-xl">
        <FieldShell id="reminder" label="Texte du rappel">
          {(control) => (
            <TemplateTextarea
              {...control}
              value={text}
              onValueChange={setText}
              variables={variables}
              showInsertButtons
            />
          )}
        </FieldShell>
      </div>
    )
  },
})
