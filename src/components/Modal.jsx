export default function Modal({onClose,children}) {
  return <div className="mod open" role="presentation" onClick={event=>event.target===event.currentTarget&&onClose()}><div className="mb" role="dialog" aria-modal="true">{children}<button className="btn b1" style={{marginTop:12}} onClick={onClose}>Close</button></div></div>;
}
