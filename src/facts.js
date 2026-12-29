// Facts about the business, in one place. The page reads from here.
// Sources: University of Maryland Extension FS-1059 (Nov 16, 2026) and the
// Delaware Department of Agriculture consulting foresters directory (2025).
export const facts = {
  name: 'DiPaolo Forestry',
  person: 'Tony DiPaolo',
  phone: '443-523-2951',
  phoneLink: 'tel:+14435232951',
  email: 'tonyd02@comcast.net',
  town: 'Snow Hill, Maryland',
  licenseNumber: '309',
  licensedSince: '1987',
  directoryUrl:
    'https://extension.umd.edu/resource/maryland-consulting-industrial-foresters-directory-university-maryland-extension-fact-sheet-1059',
  delawareUrl:
    'https://agriculture.delaware.gov/wp-content/uploads/sites/108/2025/11/2025-Consulting-Foresters-Directory_Listing.pdf',
  taxProgramUrl: 'https://dnr.maryland.gov/forests/Pages/programapps/fcmp.aspx',

  // GAP: set to digits with country code (e.g. '14435232951') once Tony confirms
  // he uses WhatsApp on that number. The button stays hidden until then.
  whatsapp: null,

  // GAP: how Tony is paid (hourly, flat fee or a share of the sale) and whether the first
  // conversation is free. Every test reader asked. Write the answer here and it becomes the
  // first of the common questions.
  payment: null,

  // GAP: Tony's memberships and awards. The old site mentioned both without
  // naming any. Add real names here and they appear beside his license.
  memberships: [],
  awards: [],
};
