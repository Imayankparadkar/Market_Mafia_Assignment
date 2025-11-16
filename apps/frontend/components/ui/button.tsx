export function Button({ children, className = '', variant = 'default', ...props }: any) {
  let base = 'px-4 py-2 rounded font-medium'
  if (variant === 'destructive') base += ' bg-red-600 text-white'
  else if (variant === 'ghost') base += ' bg-transparent border'
  else base += ' bg-blue-600 text-white'
  return <button className={base + ' ' + className} {...props}>{children}</button>
}
export default Button
