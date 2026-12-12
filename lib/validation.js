const MAX_BILL = 1_000_000_000;
const nameSegmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });

export function normalizePhone(value) {
  if (/[^0-9+ ]/.test(value)) return null;
  const compact = value.replace(/ /g, '');
  const digits = compact.startsWith('+91') ? compact.slice(3) :
    compact.startsWith('0') ? compact.slice(1) : compact;
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export function parseBill(value) {
  const input = String(value ?? '').trim();
  const pattern = /^(?:(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})*,\d{3})(?:\.\d{1,2})?|\.\d{1,2})$/;
  if (!pattern.test(input)) return { error: 'Enter an amount such as 1200, 1,200.50 or .50' };
  const amount = Number(input.replace(/,/g, ''));
  if (amount <= 0) return { error: 'Bill must be more than ₹0' };
  if (!Number.isFinite(amount) || amount > MAX_BILL) return { error: 'Bill must not exceed ₹1,00,00,00,000' };
  return { amount };
}

export function validateCustomer(values) {
  const errors = {};
  const name = (values.name || '').trim();
  if (!name) errors.name = 'Name is required';
  else if ([...nameSegmenter.segment(name)].length > 50) errors.name = 'Name must be 50 characters or fewer';
  else if (!/\p{L}/u.test(name)) errors.name = 'Name must include at least one letter';
  if (!normalizePhone(values.phone || '')) errors.phone = 'Enter a 10-digit Indian mobile number, optionally starting with +91 or 0';
  const bill = parseBill(values.bill);
  if (bill.error) errors.bill = bill.error;
  for (const [field, label, limit] of [['area','Area',100], ['address','Address',200], ['days','Delivery days',100]]) {
    const value = (values[field] || '').trim();
    if (!value) errors[field] = `${label} is required`;
    else if (value.length > limit) errors[field] = `${label} must be ${limit} characters or fewer`;
  }
  if (!['Weekly','Monthly'].includes(values.plan)) errors.plan = 'Select a plan';
  if (!['Lunch','Dinner','Lunch & dinner'].includes(values.meal)) errors.meal = 'Select a meal';
  if (!['Active','Paused'].includes(values.status)) errors.status = 'Select a status';
  if ((values.note || '').trim().length > 300) errors.note = 'Note must be 300 characters or fewer';
  return errors;
}
