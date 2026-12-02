import { useState } from 'react'

import preview from '#.storybook/preview'

import { Button } from './button.tsx'
import { ListTabs } from './list-tabs.tsx'

const meta = preview.meta({
  title: 'Navigation/ListTabs',
  component: ListTabs,
  parameters: { layout: 'padded' },
})

/**
 * Two sets of rows of one list, a tool on the tabs' line.
 */
export const Basic = meta.story({
  render: function Render() {
    const [tab, setTab] = useState<'active' | 'archived'>('active')
    return (
      <ListTabs
        label="Clients à afficher"
        value={tab}
        onValueChange={setTab}
        tabs={[
          { value: 'active', label: 'Clients', count: 42 },
          { value: 'archived', label: 'Archivés', count: 7 },
        ]}
        toolbar={
          <Button variant="outline" size="sm" className="ms-auto">
            Exporter
          </Button>
        }
      >
        <p className="text-fg-muted">
          {tab === 'active'
            ? 'Les 42 clients en cours.'
            : 'Les 7 clients archivés.'}
        </p>
      </ListTabs>
    )
  },
})

/**
 * Five tabs: on a phone, one chip opening them in a drawer (try the phone
 * viewport); at a desk, the row of tabs.
 */
export const PhoneChip = meta.story({
  tags: ['beta'],
  render: function Render() {
    const [tab, setTab] = useState('new')
    return (
      <ListTabs
        label="Étape des demandes"
        value={tab}
        onValueChange={setTab}
        phoneChip
        tabs={[
          { value: 'new', label: 'À traiter', count: 22 },
          { value: 'replied', label: 'Répondues', count: 8 },
          { value: 'option', label: 'En option', count: 3 },
          { value: 'won', label: 'Gagnées', count: 14 },
          { value: 'lost', label: 'Perdues', count: 5 },
        ]}
      >
        <p className="text-fg-muted">Les demandes de l’onglet choisi.</p>
      </ListTabs>
    )
  },
})
