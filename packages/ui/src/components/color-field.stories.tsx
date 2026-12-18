import { useState } from 'react'

import preview from '#.storybook/preview'

import { ColorField } from './color-field.tsx'

const meta = preview.meta({
  title: 'Formulaires/Champs prêts/ColorField',
  component: ColorField,
  decorators: [(Story) => <div className="w-96">{Story()}</div>],
})

/**
 * A colour for a room in the calendar, its name written under the tiles.
 */
export const Basic = meta.story({
  args: {
    name: 'color',
    legend: 'Couleur dans le calendrier',
    description: '',
    error: '',
    options: [
      { value: '#2563eb', label: 'Bleu' },
      { value: '#059669', label: 'Vert' },
      { value: '#d97706', label: 'Ambre' },
      { value: '#dc2626', label: 'Rouge' },
      { value: '#7c3aed', label: 'Violet' },
      { value: '#475569', label: 'Ardoise' },
    ],
    value: '#2563eb',
    onValueChange: () => {},
  },
  render: function Render(args) {
    const [value, setValue] = useState(args.value)
    return (
      <ColorField
        {...args}
        description={args.description || undefined}
        error={args.error || undefined}
        value={value}
        onValueChange={setValue}
      />
    )
  },
})

/**
 * Tiles that paint a shade of the stored value (`swatch`), a hidden legend
 * (the section title already says it) and a `custom` slot under the tiles
 * for any other colour, with its own words.
 */
export const SwatchAndCustom = meta.story({
  render: function Render() {
    const [value, setValue] = useState('blue')
    return (
      <ColorField
        name="shade"
        legend="Couleur"
        hideLegend
        options={[
          { value: 'blue', label: 'Bleu', swatch: '#2563eb' },
          { value: 'green', label: 'Vert', swatch: '#059669' },
          { value: 'red', label: 'Rouge', swatch: '#dc2626' },
        ]}
        value={value}
        onValueChange={setValue}
        custom={
          <label className="flex items-center gap-2 text-sm">
            <input
              type="color"
              onChange={(event) => setValue(event.target.value)}
            />
            Une autre couleur
          </label>
        }
      />
    )
  },
})
