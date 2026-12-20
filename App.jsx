import React,{useState} from 'react';
export function Disclosure({label,children}){
 const [open,set]=useState(false);
 const id=React.useId();
 return <section><button aria-controls={id} aria-expanded={open} onClick={()=>set(!open)}>{label}</button>
 <div id={id} hidden={!open}>{children}</div></section>
}
export function Status({children}){return <p role="status">{children}</p>}
function App(){return <Disclosure label="Order"><Status>Ready for collection</Status></Disclosure>}
export default App;
