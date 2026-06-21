import { useEffect, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';

function App() {
  const [Num, setNum] = useState(12);
  const [type, setType] = useState("linear");

  const [gradient, setgradient] = useState([])

  const getHexColorCode = () =>{
    const rgb = 255*255*255;
    const random = Math.random() * rgb;
    const int = Math.floor(random);
    const hexCode = int.toString(16);
    const colorHex = hexCode.padEnd(6,'a')
    return `#${colorHex}`
  }

  const generateGradient = () =>{
    const colors = []
    for(let i=0; i<Num; i++){
      const color1 = getHexColorCode();
      const color2 = getHexColorCode();
      const degree = Math.floor(Math.random() * 360);
      const degreeString = `${degree}deg`
      if(type === "linear"){
        colors.push({
          gradient: `linear-gradient(${degreeString}, ${color1}, ${color2})`,
          css: `background: 'linear-gradient(${degreeString}, ${color1}, ${color2})'`
        })
      }else{
        colors.push({
          gradient: `radial-gradient(circle, ${color1}, ${color2})`,
          css: `background: 'radial-gradient(circle, ${color1}, ${color2})'`
        })
      }
      
    }
    setgradient(colors)
  }

  const oncopy = (css) =>{
    navigator.clipboard.writeText(css)
    toast.success('Gradient Code Copied!',{position: "top-center"})
  }

  useEffect(()=>{
    generateGradient()
  },[Num,type]) 

  return (
    <div className="min-h-screen bg-white">
      <div className="w-9/12 mx-auto">
          <div 
            className="flex justify-between p-6 rounded-xl m-2"
            style={{
              background: getHexColorCode()
            }}
          >
            <h1 className="text-3xl font-bold">💥 Gradient Generator - {Num} {type}</h1>
            <div className="flex gap-4">
                <input 
                  type="number"
                  className="border bg-white border-slate-300 rounded-lg w-[100px] p-2" 
                  placeholder="12" 
                  onChange={(e)=> setNum(e.target.value)}
                  value={Num}
                  
                />
                <select 
                  className="border border-slate-300 bg-white rounded-lg w-[100px] p-2" 
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  <option value="linear">Linear</option>
                  <option value="radial">Radial</option>
              </select>
              <button className="px-6 py-2 bg-rose-500 text-white rounded font-medium" 
                onClick={()=>generateGradient()}>Generate</button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {
              gradient.map((item,index)=>(
                <div
                  key={index} 
                    className="h-[180px] rounded-xl relative"
                    style={{
                      background: item.gradient
                    }}
                >
                  <button onClick={()=>oncopy(item.css)} className="bg-black/50 hover:bg-black text-white rounded absolute bottom-3 right-3 py-2 px-1 text-10">Copy</button>
                </div>
              ))
            }
          </div>
      </div>
      <ToastContainer />
    </div>
  )
}

export default App
