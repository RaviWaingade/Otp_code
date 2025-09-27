import { useRef } from "react"

export function GiveOtp(){

    const ref1 = useRef();
    const ref2 = useRef();
    const ref3 = useRef();
    const ref4 = useRef();
    const ref5 = useRef();
    const ref6 = useRef();
      
    return <div className="flex justify-center ">
        <SetBox refer={ref1} onDone={()=>{ ref2.current.focus()}}></SetBox>
        <SetBox refer={ref2} onDone={()=>{ ref3.current.focus()}}></SetBox>
        <SetBox refer={ref3} onDone={()=>{ ref4.current.focus()}}></SetBox>
        <SetBox refer={ref4} onDone={()=>{ ref5.current.focus()}}></SetBox>
        <SetBox refer={ref5} onDone={()=>{ ref6.current.focus()}}></SetBox>
        <SetBox refer={ref6} onDone={()=>{ ref6.current.focus()}}></SetBox>
    </div>
    
}

function SetBox(
    {
        refer, onDone
    }
){

    function Change(e){
         onDone();
    }
    
  return (<div>
          <input  ref ={refer} onChange={Change} type="text" className="w-[40px] h-[50px] bg-blue-600 rounded-2xl m-2 focus:outline-none text-white px-3"></input>
    </div>)
}