import dotenv from 'dotenv'
dotenv.config()

import chalk from 'chalk'
import inquirer from 'inquirer'
import fs from 'fs'
import path from 'path'
import process from 'process'
import { AppBoilerplate, routerBoilerPlate } from './util/boilerplate'

const log = console.log

const validateService = (service: string) => {
    if (!service || service.length === 0) {
        throw new Error(chalk.bgRed.white.bold(`🛑 🛑 Service Name is Required`))
    }

    const regex = /^[a-zA-Z0-9]+$/;
    const isValid = regex.test(service)
    if (!isValid) {
        throw new Error('Space or any symbol not allowed in service name you can use - ')
    }

    return service.toLowerCase()
}

const exitApp = (msg: string | null = null) => {
    const message = chalk.bgGreenBright.black.bold(msg || "👌 Good Bye ! 👌")
    log(message)
    process.exit(0)
}

const makeFolder = (path: string) => {
    const isExits = fs.existsSync(path)
    if (isExits) {
        throw new Error(`${path.split("\\").pop()} Service already exists !`)
    }

    fs.mkdirSync(path)
}

const copyFiles = (files: string[], inputPath: string, outputPath: string) => {
    files.forEach((file) => {
        fs.copyFileSync(
            path.join(`${inputPath}`, file),
            path.join(`${outputPath}`, file)
        )
    })
}

const getBoilerPlate = (file:string,service:string) =>{
    if(file === '.router.ts')
        return routerBoilerPlate(service).join("\n")
    
    return ""
}

const CreateFiles = (files: string[], service: string, srcPath: string) => {
    files.forEach((file) => {
        const filename = `${service}${file}`
        const filepath = path.join(srcPath, filename)
        fs.writeFileSync(filepath, getBoilerPlate(file,service))
    })
}

const updateLastPort = (pipelinePath:string,newPort:number) =>{
    const envFilePath = path.join(pipelinePath,".env")
    const envData = fs.readFileSync(envFilePath,"utf-8")
    const updatedPortString = envData.replace(
        /LAST_PORT\s*=\s*\d+/,
        `LAST_PORT=${newPort}`
    )
    fs.writeFileSync(envFilePath, updatedPortString)

    // console.log(updatedPortString)
}

const createEnvForNewService = (pipelinePath:string,servicePath:string, newPort:number) =>{
    const pipelineEnvPath = path.join(pipelinePath,".env")
    const newEnvPath = path.join(servicePath,".env")
    const envData = fs.readFileSync(pipelineEnvPath,"utf-8")
    const stringChangedAfterPort = envData.replace(
        /PORT\s*=\s*\d+/,
        `PORT = ${newPort}`
    )
    const arr = stringChangedAfterPort.split("\n")
    const modifiedData = arr.map((item)=>{
        if(item.startsWith("LAST_PORT"))
            return null

        if(item.startsWith("SERVER"))
            return `http://localhost:${newPort}\r`
        
        return item
    }).filter(Boolean)

    const finalData = modifiedData.join("\n")
    fs.writeFileSync(newEnvPath,finalData)
}

const app = async () => {
    try {
        const WelcomeMessage = chalk.bgMagenta.white.bold("💥💥 Welcome Team ! 💥💥 \n")
        log(WelcomeMessage)

        const { service } = await inquirer.prompt({
            type: 'input',
            name: 'service',
            message: chalk.yellow('Enter Service name || To Exit App Write :q \n')
        })

        if (service === ":q" || service === "pipeline") {
            exitApp()
        }

        if (service === "pipeline") {
            exitApp("Pipeline name Not Allowed")
        }

        const serviceName = validateService(service)
        const appPath = __dirname
        const rootPath = path.resolve(appPath, "../../")
        const pipelinePath = path.resolve(appPath, "../")
        const servicePath = path.join(rootPath, serviceName)

        const srcPath = path.join(servicePath, "src")
        const appFilePath = path.join(srcPath, "app.ts")
        const filesListForCoy = [
            "Dockerfile",
            "package.json",
            "tsconfig.json"
        ]

        const filesListForCreate = [
            ".controller.ts",
            ".service.ts",
            ".interface.ts",
            ".enum.ts",
            ".middleware.ts",
            ".dto.ts",
            ".router.ts"
        ]

        // Service Folder
        makeFolder(servicePath)

        // Src Folder inside Service
        makeFolder(srcPath)

        // Change Last Port in Pipeline
        const lastPort = parseInt(process.env.LAST_PORT!)
        const newPort = lastPort+1

    
        
        // Creating app.ts
        fs.writeFileSync(appFilePath, AppBoilerplate(serviceName, newPort).join("\n"), "utf-8")
        
        // Change Last port in Pipline 
        updateLastPort(pipelinePath,newPort)
        createEnvForNewService(pipelinePath,servicePath,newPort)

        // Copying all required files for typeScript
        copyFiles(filesListForCoy, pipelinePath, servicePath)

        // Creating required files for start coding
        CreateFiles(filesListForCreate, serviceName, srcPath)

        log(chalk.bgYellow.black.bold(`Success - ${serviceName} created Successfully !`))
        exitApp()

    } catch (err) {
        if (err instanceof Error) {
            log(chalk.bgRed.white.bold(`🛑 🛑 Error - ${err.message} \n`))
            app()
        }
    }
}

app()

