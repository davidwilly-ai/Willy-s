// Single source of truth for legal/company data (Impressum, Datenschutz, Footer).
// Values wrapped in [[…]] are still missing and MUST be filled in before going live.
export const COMPANY = {
  name: "Willy's GmbH",
  street: 'Max Eyth Straße 35',
  city: '72116 Mössingen',
  country: 'Deutschland',
  managingDirector: 'David Willy',
  email: 'info@willys.de',
  phone: '[[Telefonnummer]]',
  register: '[[Handelsregister: Amtsgericht … HRB …]]',
  vatId: '[[USt-IdNr. gemäß § 27a UStG]]',
}

export const isPlaceholder = (v: string) => v.startsWith('[[')
