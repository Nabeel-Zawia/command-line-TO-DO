const fs = require('fs')
const { json } = require('stream/consumers')
const filePath = "./tasks.json"

const loadTasks = ()=>{
    try {
        const dataBuffer = fs.readFileSync(filePath)
        const dataJson = dataBuffer.toString()
        return JSON.parse(dataJson)
    } catch (error) {
        return []
    }
}

const saveTasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks)
    fs.writeFileSync(filePath, dataJSON)
}

const addTask = (task)=>{
    const tasks = loadTasks()
    tasks.push({task})
    saveTasks(tasks)
    console.log("Task added", task)
}

const listTasks = ()=>{
    try {
        const tasks = loadTasks()
        if(tasks.length === 0){
            console.log("No tasks yet! Add one with 'add <task>'")
        }
        else{
        tasks.forEach((task,index) => {
            console.log(`${index + 1}.📃 ${task.task}`)
        });
        }
    } catch (error) {
        return `something went wrong ${error}`
    }
}

const removeTask= (taskNum)=>{
    try {
        const tasks = loadTasks()
        if(tasks.length === 0){
            console.log("There is no tasks to remove")
        }
        else{

       if(taskNum < 1 || taskNum > tasks.length){
        console.log("Invalid task number!")
        return
        }

        const filteredTask = tasks.filter((task,index)=>{
            if(taskNum === index+1){
                return false
            }
            else{
                return true
            }
        })
        console.log(`Task Removed: 🗑️ ${tasks[taskNum-1].task}`)
        saveTasks(filteredTask)
         }
    } catch (error) {
        return `something went wrong ${error}`
    }
}

const command = process.argv[2]
const argument = process.argv[3]


if(command === 'add'){
    addTask(argument)
}else if(command === 'list'){
    listTasks()
}else if(command === 'remove'){
    removeTask(parseInt(argument))
}else{
    console.log("Command not found !")
}