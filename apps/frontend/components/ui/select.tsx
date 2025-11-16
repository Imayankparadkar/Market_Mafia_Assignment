export function Select({ children, value, onChange }: any) {
  return <select className='w-full border rounded px-3 py-2' value={value} onChange={e => onChange(e.target.value)}>{children}</select>
}
export function SelectItem({ children, value }: any) { return <option value={value}>{children}</option> }
export default Select
