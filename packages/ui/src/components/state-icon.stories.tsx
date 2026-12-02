import preview from '#.storybook/preview'

import { StateIcon } from './state-icon.tsx'

const meta = preview.meta({
  title: 'Affichage/StateIcon',
  component: StateIcon,
  tags: ['beta'],
  parameters: { layout: 'padded' },
})

/** Each state has its own shape as well as its colour. */
export const States = meta.story({
  render: () => (
    <ul className="flex flex-col gap-3">
      {(['done', 'late', 'todo', 'waiting', 'upcoming'] as const).map(
        (state) => (
          <li key={state} className="flex items-center gap-3">
            <StateIcon state={state} />
            {state}
          </li>
        ),
      )}
    </ul>
  ),
})
