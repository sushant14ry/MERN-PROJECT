import type { FC, FormEvent, ReactNode } from "react"

export type FormDataType = Record<string,string>

interface FormInterface {
  children: ReactNode
  className:string
  reset?: boolean
  onValue?: (val:FormDataType)=>void
}

const Form:FC<FormInterface> = ({children,className,onValue,reset=false}) => {
  const handleForm = (e:FormEvent<HTMLFormElement>)=>{
    e.preventDefault()
    const form =  e.currentTarget
    const formdata = new FormData(form)
    const data:FormDataType = {}

    formdata.forEach((val,name)=>(
      data[name] = val.toString()
    ))
    if(onValue){
      onValue(data)
      reset && form.reset();
    }

  }

  return (
    <form className={className} onSubmit={handleForm}>
      {children}
    </form>
  )
}

export default Form
