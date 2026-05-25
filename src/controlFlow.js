import Project from "./project.js";

class Controlflow {
    
    constructor(){
        this.projects=[];
        
        //loading Previously Stored State
        this.loadProjects();

        if(this.projects.length===0){

            const defaultProject = new Project("Default Project");
            this.projects.push(defaultProject);

        }
        

    }

    addProject(name){
        const newProject=new Project(name);
        this.projects.push(newProject);
    }
  
    removeProject(index){
        //adding condition to make sure default project is always available

        if(index>0){
            this.projects.splice(index,1);
        }
    }

    getProject(index){
        return this.projects[index];
    }

    getProjects(){
        return this.projects;
    }

    //State Saving Function for working with web Storage API
    saveProjects(){
        
        localStorage.setItem(
            "projects", 
             JSON.stringify(this.projects)
        );
    }


    //loading Storage
    loadProjects(){

        const data=localStorage.getItem("projects");
        if(!data)return;

        const parsedData = JSON.parse(data);

        this.projects=[];

        parsedData.forEach(projectData => {

            const project = new Project(projectData.name);

            this.projects.push(project);

           /* projectData.forEach(todoData=>{
                project.addTodo(
                    todoData.title,
                    todoData.description,
                    todoData.dueDate.dueDate,
                    todoData.priority

                );
            });*/
            
        });


    }

    
};

export default Controlflow;