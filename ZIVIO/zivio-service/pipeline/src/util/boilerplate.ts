const getServiceInPascalCase = (service:string) =>{
  const arr = service.split("-")
  const tmp = arr.map((item) =>{
    const firstLetter = item[0].toUpperCase()
    const restLetter = item.slice(1)
    return firstLetter + restLetter
  })
  return tmp.join("")
}

export const AppBoilerplate = (service:string, port:number) =>{
  return[
    `import dotenv from "dotenv";`,
    `dotenv.config();`,
    ``,
    `import mongoose from "mongoose";`,
    ``,
    `mongoose`,
    `\t.connect(process.env.DB!)`,
    `\t.then(() => console.log("${service} - Database is running"))`,
    `\t.catch(() => console.log("${service} - Failed to connect with database"));`,
    ``,
    `import express, { Request, Response } from "express";`,
    `import morgan from "morgan";`,
    `import cors from "cors";`,
    ``,
    `const app = express();`,
    ``,
    `app.listen(process.env.PORT, () =>`,
    `\tconsole.log(\`${service} service running on http://localhost:${port}\`)`,
    `);`,
    ``,
    `app.use(`,
    `\tcors({`,
    `\t\torigin: process.env.CLIENT,`,
    `\t\tcredentials: true,`,
    `\t})`,
    `);`,
    ``,
    `app.use(express.json())`,
    `app.use(express.urlencoded({extends:false}))`,
    `app.use(morgan("dev"));`,
   
  ]
}

export const routerBoilerPlate = (service:string) =>{
  return [
     ` import { Router,Request,Response } from "express";`,
     ` const ${getServiceInPascalCase(service)}Router = Router()\n`,

     ` ${getServiceInPascalCase(service)}Router.get("/",(req:Request,res:Response)=>{`,
          `\t res.send("Auth ${service} is running")`,
     ` })\n`,
     `export default ${getServiceInPascalCase(service)}Router`
  ]
}

