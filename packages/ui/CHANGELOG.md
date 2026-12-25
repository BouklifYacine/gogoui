# @gogoui/ui

## 0.6.0

19 components are gone: read « Removed » before updating. Every new prop is optional.

### Removed

- ActivityHeatmap, Treemap, Streamgraph, Ridgeline, SlopeChart and BrushChart: use `LineChart`, `BarChart`, `DonutChart` or `WaffleChart`.
- Heading: use `PageHeading` or `TitledSection`.
- Text, Stack and AspectRatio: use the `text-*`, `flex` and `aspect-*` classes.
- FoldingSection: use `Collapsible`.
- MobileSettingsSection: use `SettingsSection`.
- Menubar: use `DropdownMenu`.
- TextMorph: use `RollingLine`.
- BillingPrice, SettingDetail, Resizable, ShortcutRecorder and ShortcutField have no replacement. `react-resizable-panels` is no longer a peer dependency.

### No longer deprecated

- ColorPicker, ColorPickerField, ExpandingButtonGroup, GuideOffer, InputWithIcon, MentionInput and MentionField stay in the library.

### Changelog

- ChangelogFeed names the month in sight on one button that opens the list of every month, instead of a row of months.
- ChangelogEntry takes `continued`, so a release's day and version are drawn once.

### Fixes

- ColorField draws its tiles square and starts them on the edge of the legend: the hidden radio took room in the row and squeezed them.
- BarChart no longer cuts its average's label.
- GuideOffer's « Non merci » is outlined, and its icon sits on the first line.
- d166260: CopyLinkField no longer announces a copy twice to screen readers: only its own status line reads the result.

### Forms

- 59eaed8: NumberField takes `aria-invalid` and `aria-describedby` and hands them to its input, so in a FieldShell it turns red on an error and a screen reader hears its help and its error.
- 68c4aaf: ColorField gains `hideLegend`, a `custom` slot under the tiles and a per-option `swatch`, so a project can store an id while painting another colour, or add its own picker.
- 68c4aaf: DateRangePicker gains `applyOn="confirm"` (the period is sent only when « Valider » is pressed) and `timeZone` (which day is today), for a screen that reloads on each change.
- 68c4aaf: FilterCheckboxGroup gains `multiple` (several boxes ticked, in two columns) and a `mark` slot before each name.

### Records and lists

- 59eaed8: StateLine takes `element="div"` for a line inside a list item that already holds it, so no list item sits inside another.
- e187743: FactsStrip gains a `FactRow` that spans the whole band and an `as` prop (`dl`, `div` or `section`), for notes under the cells or cells that are links.
- 747c67c: RowActionsMenu lines can be real links (`href` or a router `render`) and the menu's button is reachable with `triggerRef`, so focus can return to it.
- 747c67c: QuickAction accepts `render`, so an action can be a router link instead of a plain anchor.

### Navigation and search

- 747c67c: PeriodNav takes `variant="grouped"`: outline arrows joined with « Aujourd'hui » between them, the title optional.
- e187743: WeekStrip takes `dayLabel`, the words a screen reader reads for each day (such as its number of items) instead of the fixed « avec des dates ».
- e187743: ExpandingSearch takes `compact`: below a wide screen the closed pill shows its glass alone, so a crowded toolbar keeps one line on a laptop.

### Blog

- 747c67c: BlogCard takes a `headingLevel` and a responsive cover (`srcSet`, `sizes`, `loading`, `fetchPriority`), for right-sized images and a correct heading outline.

## 0.5.0

### Minor Changes

- 197f2f2: New TemplateTextarea (a text whose {variables} are coloured as typed, with buttons to insert them), CountdownRing, UnsavedChangesDialog, SignatureView, DeviceToggle and DevicePreview (a page drawn at a computer's, tablet's or phone's width).
- 50bd7a5: New PeriodNav (a period between two arrows and « Aujourd'hui »), WeekStrip (a week's days to pick one on a phone) and JumpNav (links to each part of a long page). PeriodNav and WeekStrip take router links.
- b4b4657: New PhoneNumber: an international number written the country's way, its flag before it and a `tel:` link.
- 519a3f9: StatCard takes a `hint` under its figure. DetailsList rows take an icon in front of the term, the term then read by screen readers only. CheckboxField keeps its box on the first line of a long label. CodeField takes `align="center"`. On a phone, Dialog and AlertDialog open as a sheet from the bottom with full-width footer buttons. The data table's sort chip asks the way (« Plus récent », « Plus grand », « Croissant ») apart from the column. ListTabs takes `phoneChip`: from three tabs, one chip opening them in a drawer on a phone.
- 04f3817: New PhotoGallery (a mosaic at a desk, a carousel on a phone), PhotoLightbox and SortablePhotoGrid (photos put in order by dragging, with the keyboard too). SortablePhotoGrid needs the optional `@dnd-kit/core`, `@dnd-kit/sortable` and `@dnd-kit/utilities`.
- 97e9ea2: New ResourceTimeline: one line per resource and one column per day, each booking a bar across its days, how many are taken above them, a free day a button to hold it.
- 5c50d17: New StateIcon, StateLines and StateLine (a schedule or a to-do list, each line its state, title, amount and buttons), FactsStrip and FactCell, NextStepCard, FoldingSection (open at a desk, folded on a phone), QuickActions, PageBanner and CookieBanner.
- FilterChips takes an optional decorative icon before each filter label.

### Patch Changes

- 36524c6: DateField keeps spaces in the day written in words.
- ea644d3: RadioCardField takes `radioEnd` to place the radio at the right end of stacked cards.
- HoldToConfirm updates its visible label immediately when motion is reduced, keeping it in sync with its accessible name.

## 0.4.2

### Patch Changes

- 9fbcd9e: Calendar given its own `labels.labelDayButton` names its days with it again (« samedi 12 juin 2027, encore libre »), instead of GoGoUI's own words.

## 0.4.1

### Patch Changes

- f5eb574: Menus (DropdownMenu, ContextMenu, Menubar, Select, Combobox, MentionInput): the row reached with the arrow keys wears a focus ring you can see; under the pointer the highlight stays light.
  UserMenu: the theme choices show the focus outline from the keyboard, and are 44 px on a phone.
  PasswordField: a new password is read with its list of conditions, after its help and its error.
  ActionSwap: a screen reader hears « Envoi… » and « Envoyé » once each, the return to rest is silent, and the button keeps its name meanwhile; disabled while focused, it keeps the focus.
  Carousel: with reduced motion the arrows jump to the slide; each slide is a « diapositive » named « 2 sur 5 »; at either end the disabled arrow keeps the focus.
  PhoneField: the country list opens with the focus in its search (a phone's keyboard up), the arrows, Enter and a tap pick a country, Escape gives the focus back to the button, and a press outside closes it; its close and clear buttons are 44 px on a phone.
  SlideToConfirm: a single tap or click on the thumb confirms too, so sliding is never the only way; a `confirmingLabel` ending with « … » no longer gets a second set of dots.
  HoldToConfirm: new `srLabel` (or `aria-label`) to name each of several « Retirer » buttons; a `confirmingLabel` ending with « … » keeps its own dots; VoiceOver's double tap confirms instead of filling and emptying.
- 1023806: PasswordStrength (and PasswordField) with its own `rules` draws one bar per condition, filled as they are met, so the bars and the ticks always agree. RadioCardField: a choice without a description has its label on the middle line of its radio and icon, not at the top of the card. Form posts (`method="post"`): sent before the page's script is ready, a password no longer lands in the address.

## 0.4.0

### Minor Changes

#### The phone is responsive CSS

One threshold for the whole system: `md` (48rem, 768px). Nothing changes at 768px and wider.

- **Menus, Select and Popover rise from the bottom edge as a sheet on a phone**, by default; `phoneSheet={false}` keeps one floating. The menus' sheet now starts under 768px instead of 640px. Combobox stays anchored, so the phone's keyboard cannot cover it.
- **FilterMenu** is one popover, a sheet on a phone, instead of a Drawer chosen in JavaScript.
- **DataTable** draws its phone cards and its table from the same rows, each shown by CSS: a phone gets its cards from the first paint, without the table first and a jump.
- **New `SettingsSection`**: folds on a phone and stays open from 768px, in CSS. `MobileSettingsSection` becomes its deprecated alias.
- **ExpandingButtonGroup** takes its 44px phone height from CSS, with the same animation.
- **GuidedTour** reads the phone threshold safely on the server.

#### Lighter

- Only French is built into `GoGoUIProvider`: English comes in with `messages={en}` from `@gogoui/ui/locales/en`, so a French app never downloads it. `locale="en"` now falls back to French.
- New entry `@gogoui/ui/tanstack-form/core`: `bindField`, the contexts and `formComponents` without the 22 fields, for an app that binds only its own. `@gogoui/ui/tanstack-form` is unchanged.

### Patch Changes

- A bound `Form` focuses its own error summary, so two forms on a page no longer share one.

## 0.3.1

### Patch Changes

- 303b776: Fixed: 0.3.0 broke any app importing the bound fields (`@gogoui/ui/tanstack-form`) or ColorPicker, with « motion/react-m does not provide an export named Reorder ». ColorPicker takes `Reorder` from motion/react again, and the package check now imports every built file in Node, so such an import cannot ship again.

## 0.3.0

### Minor Changes

#### Accessibility, tested on every story

- Every story is now a test: it must render and pass axe (WCAG 2.2 AA) in light and dark, and CI blocks on any violation.
- What the first run found is fixed: the Combobox chip's × has a name (`removeLabel`); a slider inside `FieldShell` is named by its label; `FileDrop` holds no control inside its button; `MentionInput` drops a role a textarea cannot take; `RichTextEditor` takes `aria-labelledby`; skeletons are hidden from screen readers, with one « Chargement » instead; chart texts reach 4.5:1; Calendar days and other buttons say what they show; the Calendar no longer adds an unnamed navigation landmark.

#### Fields, controlled or not

- Every field works controlled (`value` + `onValueChange`) or uncontrolled (`defaultValue`).
- `FileUpload` takes `items` / `defaultItems`.

#### A brand colour in one variable

- Set `--brand` and the primary, its hover, pressed, tints and focus follow, in light and dark, with a `--brand-50…950` scale.
- Or import a ready palette: `@gogoui/ui/themes/bleu.css`, `vert`, `violet`, `ambre`, `rose`, `ardoise`.
- Or generate one with `createTheme('#1a66fe')` from `@gogoui/ui/theme`.

#### Words and languages

- Every component that writes words takes a `labels` prop for its own words.
- `GoGoUIProvider` takes a whole language in `messages`, and the languages are published apart (`@gogoui/ui/locales/fr`, `@gogoui/ui/locales/en`): an app in French never loads English.

#### Lighter

- Motion's features load once, after the page, so each component costs 15 to 27 kB less up front (Button 67 → 40 kB).

#### API

- `ExpandableText` takes `open`, `defaultOpen` and `onOpenChange`.
- Deprecated, removed in 0.4.0: `InputWithIcon`, `TextMorph`, `ShortcutRecorder`, `ShortcutField`, `MentionInput`, `MentionField`, `ExpandingButtonGroup`, `Menubar`, `Resizable`, `ColorPicker`, `ColorPickerField`, `GuideOffer`, and ExpandableText's `expanded`, `defaultExpanded`, `onExpandedChange`.

### Patch Changes

- The Sidebar skeleton and the Calendar's « Aujourd'hui » no longer differ between server and browser.
- `Heading` takes its parent's colour, so it reads on a dark band.
- PhoneField shows each country's flag as a small picture (country-flag-icons, MIT) instead of an emoji: Windows has no flag emoji and drew two letters (« FR ») off the line of the dialling code.

## 0.2.4

### Patch Changes

- fe11861: PillTabsList's tray keeps a hairline edge in dark mode.

## 0.2.3

### Patch Changes

- PillTabsList tabs take a `note` (« 1 en retard », « À signer »). PageHeader takes a `guide` target and `descriptionOnPhone`, and keeps its buttons beside the title on a phone when they fit.

## 0.2.2

Not published on npm: it shipped inside 0.2.3.

### Patch Changes

- UserMenu rises from the bottom edge as a sheet on a phone (`phoneSheet`, also on `DropdownMenuContent`), takes a router link on its rows (`render`), and its chevron sits at the far end of a wide trigger. ActionSwap states take an `srLabel` for screen readers, and SplitButton an `id` on its main action.

## 0.2.1

### Patch Changes

- 72c1f6d: Fixed: an AlertDialog opened over a sheet or another dialog draws its veil again, so the panel under it no longer answers a tap. A TitledSection's aside goes under its title on a phone instead of squeezing it. PageHeading takes its parent's colour, so a title on a dark header stays legible. FixedActionBar no longer adds the home indicator's space twice when the project's offset already counts it (`--fixed-bar-safe-area: 0px`). New: `arrowClassName` on TooltipContent, and `announce={false}` on CopyButton where the page already says the result.

## 0.2.0

### Minor Changes

- 4a3ed50: One package: the design tokens now ship inside `@gogoui/ui` (`@gogoui/ui/tokens.css`, `@gogoui/ui/theme.css`, still imported for you by `@gogoui/ui/styles.css`); `@gogoui/tokens` is no longer needed. Twelve charts drawn in SVG with motion, adapted from Arc UI: Sparkline, Gauge, BarChart, LineChart, DonutChart, ActivityHeatmap, Streamgraph, BrushChart, RidgelineChart, Treemap, WaffleChart and SlopeChart, each with a text alternative and keyboard reading. Fixed: the Calendar no longer breaks when it changes month.

## 0.1.0

### Minor Changes

- c56ca43: Arc UI's free components, in GoGoUI's API and tokens. New: SplitButton, ExpandingButtonGroup, ActionSwap, HoldToConfirm, SwipeActions, UserMenu, ShortcutRecorder and ShortcutField, TagInput and TagField, MentionInput and MentionField, ExpandableText, MultiSelectField, BillingToggle and BillingPrice, RollingNumber, Rating and RatingField, PhoneField, ColorPicker and ColorPickerField, TextMorph, SignaturePad and SignatureField, FileUpload, ChangelogFeed and ChangelogEntry, BlogGrid and BlogCard, SiteHeader. New variants: ButtonGroup `surface`, ThemeToggle `button`, Select `multiple` chips and `morph`, ToggleGroup `chips`, Slider `elastic`, RangeSlider `histogram`. Animated: Checkbox, RadioGroup, RadioCardField (with `description`, `meta`, `disabledReason`), Select, Combobox, CopyButton, Input and Textarea messages, PasswordStrength, NumberField, MoneyField, Calendar (Arc's look, 44px days, six weeks), DateField, DateRangePicker, Dialog, ScrollArea edge fades, Resizable, Kbd keycaps. The new fields are bound in `@gogoui/ui/tanstack-form`. SlideToConfirm's `destructive` becomes `color`.
- c56ca43: Keyboard focus now shows on every control: a softened 2px outline at 2px, and fields darken their edge without a halo (the outline used to stay invisible on buttons, tabs, toggles and links). Menus (DropdownMenu, its sub-menus, ContextMenu, Menubar) grow from their button, their rows following one after another; one highlight glides from row to row under the pointer; panels are rounder, rows airier, separators quieter, and the floating shadow is softer and wider. A button squeezes quickly when pressed and its words crossfade when they change. GoGoUIProvider takes `motion="off"` to still every animation for everyone. New tokens: motion durations and curves (`--motion-*`, `ease-enter`, `ease-standard`, `ease-spring`), `--focus-outline`, `--menu-highlight`, `--line-subtle` and `--radius-menu`. The focus shadows `shadow-focus`, `shadow-focus-primary` and `shadow-focus-danger` are gone.
- f33c2c9: About seventy new components: toasts, a confirmation dialog, form fields bound or not to TanStack Form, a data table with search, sort, selection and pages, list filters, page layout, settings rows, slide to confirm, file and photo drops, and a guided tour. Also Alert, Accordion, Toggle, ToggleGroup, NumberField, ScrollArea, StatCard and a ThemeToggle that keeps the theme on the device. A `color` prop (neutral, primary, info, success, warning, danger) on Button, Badge, Alert, Progress, Spinner, Switch, Checkbox, Radio, Slider, RangeSlider, Toggle, ToggleGroup, Avatar, StatCard, PillTabsList, StepBars and EmptyState; Button and Badge gain the solid and subtle shapes. New tokens give readable words on each colour's fill. Table pieces without logic (sort header, row and page boxes, toolbar, pagination, empty and loading rows), calendar colour and period shortcuts, a size prop on inputs, selects, fields, NumberField and Tabs, and icons: GoGoUIProvider takes icons (any library) and iconWeight, Button takes iconStart and iconEnd. SimpleTooltip, HoverCard, ContextMenu, NavigationMenu, Timeline and Item; Dialog and Sheet sizes; a character counter on TextareaField; a spinner on promise toasts. Heading, Text, Stack, AspectRatio, Meter, Menubar, Carousel, Resizable and a RichTextEditor.

### Patch Changes

- Updated dependencies [c56ca43]
- Updated dependencies [f33c2c9]
  - @gogoui/tokens@0.1.0
