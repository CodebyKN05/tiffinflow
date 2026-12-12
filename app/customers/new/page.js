'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Shell from '../../../components/Shell';
import { saveCustomer } from '../../../lib/customer-store';
import { normalizePhone, parseBill, validateCustomer } from '../../../lib/validation';

const initial = {name:'', phone:'', bill:'', area:'', address:'', plan:'Monthly', meal:'Lunch', status:'Active', days:'Monday – Saturday', note:''};
const fields = [
  {name:'name', label:'Customer name', placeholder:'e.g. Asha Singh', autoComplete:'name'},
  {name:'phone', label:'Mobile number', placeholder:'10-digit Indian mobile number', type:'tel', autoComplete:'tel', inputMode:'numeric'},
  {name:'bill', label:'Plan bill (₹)', placeholder:'Amount per selected plan', inputMode:'decimal'},
  {name:'area', label:'Delivery area', placeholder:'e.g. Indiranagar'},
  {name:'address', label:'Delivery address', placeholder:'Street and building details', autoComplete:'street-address'},
  {name:'days', label:'Delivery days', placeholder:'e.g. Monday – Saturday'},
];

export default function NewCustomer() {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [touched, setTouched] = useState({});
  const [saveError, setSaveError] = useState('');
  const errors = validateCustomer(values);
  function update(e) { setValues({...values, [e.target.name]: e.target.value}); }
  function submit(e) {
    e.preventDefault();
    setTouched(Object.fromEntries(Object.keys(values).map(key => [key, true])));
    if (Object.keys(errors).length) return;
    const name = values.name.trim();
    const customer = {
      ...values, name, phone:normalizePhone(values.phone), bill:parseBill(values.bill).amount,
      area:values.area.trim(), address:values.address.trim(), days:values.days.trim(), note:values.note.trim(),
      id: `customer-${crypto.randomUUID()}`, initials:name.split(/\s+/).slice(0,2).map(part=>part[0]).join('').toUpperCase(), color:'mint'
    };
    try { saveCustomer(customer); router.push(`/customers/${customer.id}`); }
    catch { setSaveError('Could not save this customer in your browser. Check that browser storage is available and try again.'); }
  }
  function control(name, label, children) {
    const error = touched[name] && errors[name];
    return <div className="form-field" key={name}><label htmlFor={name}>{label}</label>{children(error)}{error && <span className="field-error" id={`${name}-error`}>{error}</span>}</div>;
  }
  const props = (name, error) => ({id:name, name, value:values[name], onChange:update, onBlur:()=>setTouched({...touched,[name]:true}), 'aria-invalid':!!error, 'aria-describedby':error ? `${name}-error` : undefined});
  return <Shell><main className="content detail-content"><Link href="/" className="back"><ArrowLeft size={16}/> Back to customers</Link><div className="detail-heading"><div className="eyebrow"><span/> CUSTOMER DETAILS</div><h1>Add a customer</h1><p>Enter their delivery and meal plan details. Required fields are marked with an asterisk.</p></div><form className="customer-form" onSubmit={submit} noValidate><div className="form-grid">{fields.map(field=>control(field.name, `${field.label} *`, error=><input {...props(field.name,error)} type={field.type || 'text'} placeholder={field.placeholder} autoComplete={field.autoComplete} inputMode={field.inputMode}/>))}{[['plan','Plan',['Monthly','Weekly']],['meal','Meal',['Lunch','Dinner','Lunch & dinner']],['status','Status',['Active','Paused']]].map(([name,label,options])=>control(name,`${label} *`,error=><select {...props(name,error)}>{options.map(option=><option key={option}>{option}</option>)}</select>))}{control('note','Kitchen note (optional)',error=><textarea {...props('note',error)} rows={3} placeholder="Preferences or delivery instructions"/>)}</div>{saveError && <p className="save-error" role="alert">{saveError}</p>}<div className="form-actions"><button type="submit" className="primary-button">Save customer</button><Link href="/" className="cancel-button">Cancel</Link></div><p className="storage-note">New customers are saved in this browser on this device.</p></form></main></Shell>;
}
