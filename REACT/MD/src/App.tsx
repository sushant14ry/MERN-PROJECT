interface CodeInterface{
  code:number,
}

interface StudentInterface extends CodeInterface {
  name:String,
  roll:number,
  subject?:string
  status:'Success' | "failed" | "pending"
}


function App() {
  const Student : StudentInterface = {
    name:"sushant",
    roll:2,
    status: "Success",
    code:200
  }
  console.log(Student)
  return <div>hello</div>;
}

export default App;
