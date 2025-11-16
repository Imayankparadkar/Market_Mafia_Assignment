export function Card({ children, className = '', ...props }: any) {
  return <div className={'bg-white p-6 rounded shadow ' + className} {...props}>{children}</div>
}
export default Card
