import { format } from "date-fns";
import Controlflow from "./controlFlow.js";
import "./style.css";




function UI(){
    const app= new Controlflow();
    
    

    renderApp(app);
}

function renderApp(app){
    
    setupEventListeners(app);  
    renderProjects(app);
    
    
}

function renderProjects(app){
    const homePage= document.getElementById("home-page");
    const projectList=document.getElementById("project-list");
    
    projectList.innerHTML=""; 
    
    //showing each ProjectCard
    app.getProjects().forEach(( project, index) => {
        const projectCard=createProjectCard(app, project, index);
        
        projectList.appendChild(projectCard);
    });
}

function createProjectCard(app, project, index){
    
    const projectCard= document.createElement("div");
    
    projectCard.dataset.index=index;
    projectCard.classList.add("project-card");

    //message Card
    const msg= document.createElement("div");
         

    //projectPageButton
    const projectBtn = document.createElement("button");
    projectBtn.textContent=project.getName();
    projectBtn.classList.add("my-btn");

    // delete Project Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent="Delete Project";
    deleteBtn.classList.add("my-btn");
    

    //project PageButton Event Listener
    projectBtn.addEventListener("click" , ()=>{
        const homePage= document.getElementById("home-page");
        renderProjectPage(app,project);
    });



    //delete button event Listener
    deleteBtn.addEventListener("click", ()=>{
        if(index===0){
            msg.textContent="Default Project cant't be deleted ";
            setTimeout(()=>{
                msg.textContent="";
            }, 1000);
            return ;

        }
        const ans = confirm("Do you really want to delete ?");

        if(ans){
            app.removeProject(index);

            //Saving The State of the Project
            app.saveProjects();


            renderProjects(app);
        }
    });


    projectCard.appendChild(projectBtn);
    projectCard.appendChild(deleteBtn);
    projectCard.appendChild(msg);

    return projectCard;
}

function renderProjectPage(app, project){

    //hiding the homepage
    const homePage= document.getElementById("home-page");
    homePage.classList.add("hidden");

    


    // accessing the Project Page Div tag from the html
    const projectPage = document.getElementById("project-page");
    projectPage.innerHTML="";
    

    //making the project page visible
    projectPage.classList.remove("hidden");
    
    //All todos in nested div tags
    const todos= createTodosCard(project, app);

    //form container
    const formContainer=document.getElementById("todo-creation");
    formContainer.project=project;

    //add Todo's Button
    const addTodoBtn=document.createElement("button");
    addTodoBtn.classList.add("my-btn");
    addTodoBtn.textContent="ADD Tasks";
    addTodoBtn.addEventListener("click", ()=>{
        formContainer.classList.remove("hidden");

    });

    //back Button

    const backBtn = document.createElement("button");
    backBtn.textContent="Back to Home Page";
    backBtn.classList.add("my-btn");
    

    backBtn.addEventListener("click",()=>{
        homePage.classList.remove("hidden");
        projectPage.classList.add("hidden");
        renderProjects(app);
       

    });

    projectPage.appendChild(todos);
    projectPage.appendChild(addTodoBtn);
    projectPage.appendChild(backBtn);

    


}




function createTodosCard(project, app){
    const todoContainer= document.createElement("div");
    todoContainer.classList.add("todo-container");

    todoContainer.innerHTML="";
    if(project.getTodos().length===0){
        todoContainer.textContent="NO WORK";
    }
    project.getTodos().forEach((todo, index)=>{
        const todoCard=createTodoCard(todo, index,project,app);
        todoContainer.appendChild(todoCard);
    });
    
    return todoContainer;
}

function createTodoCard(todo , index, project, app){
    
    const todoCard = document.createElement("div");

    //todos Info card
    const todoInfoCard=document.createElement("div");
    todoInfoCard.innerHTML=`<p>${todo.getTitle()}</p><p>${todo.getDescription()}</p>
    <p>Days Remaining : ${todo.getDaysRemaining()}</p>`

    
    //Items card to display all checklist items
    const itemsCard=document.createElement("div");

    //initially hidden 
    itemsCard.classList.add("hidden");
    
    //add input in itemscard

    const checklistInput =document.createElement("input");

    //add checklist buttton in itemscard
    const addChecklistBtn= document.createElement("button");
    addChecklistBtn.textContent="Add Checklist ";

    addChecklistBtn.addEventListener("click", ()=>{

        const newChecklist = checklistInput.value;

        if(newChecklist.trim()==="")return;
        todo.addItemCheckList(newChecklist);

        //Saving The State of the Project
        app.saveProjects();


        renderProjectPage(app, project);
    });

    itemsCard.appendChild(checklistInput);
    itemsCard.appendChild(addChecklistBtn);

    
    // all item elements appended to the items card

    todo.getItems().forEach((CheckListItem, itemIdx)=>{
        const itemCard = createItemCard(CheckListItem,todo,app);
        itemsCard.appendChild(itemCard);
    });
    

    //all buttons
    const expandBtn = document.createElement("button");
    expandBtn.textContent="See Checklists";
    expandBtn.classList.add("my-btn");

    const deleteBtn =document.createElement("button");
    deleteBtn.textContent="Delete this task";
    deleteBtn.classList.add("my-btn");

    
    //event listener of expandBtn
    expandBtn.addEventListener("click" , ()=>{
        itemsCard.classList.toggle("hidden");
    });

    //event listener of delete btn
    deleteBtn.addEventListener("click", ()=>{
        project.deleteTodo(todo.getId());
        todoCard.remove();
        

        //Saving The State of the Project
        app.saveProjects();
        
    }); 

    todoCard.appendChild(todoInfoCard);
    todoCard.appendChild(itemsCard);
    todoCard.appendChild(expandBtn);
    todoCard.appendChild(deleteBtn);
    

    return todoCard;

}

function createItemCard(CheckListItem, todo ,  app){
    //the div card to be returned
    const itemCard = document.createElement("div");
    
    //coantains the itemCard Info
    const itemCardInfo= document.createElement("div");
    itemCardInfo.innerHTML=`${CheckListItem.getText()}`;

    //Check box for toggling 
    const checkbox= document.createElement("input");
    checkbox.type="checkbox";

    //checkbox eventlistener
    checkbox.addEventListener("change",()=>{
        CheckListItem.toggle();

        //Saving The State of the Project
        app.saveProjects();
    });

    //cross button for deleting  the item
    const delBtn= document.createElement("button");
    delBtn.textContent="X";

    //event Listener
    delBtn.addEventListener("click", ()=>{
        todo.getChecklist().removeItem(CheckListItem.getId());
        itemCard.remove();

        //Saving The State of the Project
        app.saveProjects();
    });

    itemCard.appendChild(itemCardInfo);
    itemCard.appendChild(checkbox);
    itemCard.appendChild(delBtn);

    return itemCard;
}


function setupEventListeners(app){


    
    // add project Button 
    const addProjectBtn=document.getElementById("add-project-btn");
    const input = document.getElementById("add-project-input");
    //Event Listener for Project Button
    addProjectBtn.addEventListener("click", ()=>{
       
       if(input.value.trim()==="")return;
       app.addProject(input.value);
       renderProjects(app);

       //Saving The State of the Project
        app.saveProjects();

       input.value="";
    });
    
    




    //form container
    const formContainer = document.getElementById("todo-creation");
    formContainer.classList.add("hidden");

    //form contents 
    const form=document.getElementById("todo-form");
    const title=document.getElementById("todo-title");
    const description = document.getElementById("todo-description");
    const date= document.getElementById("todo-date");
    const priority= document.getElementById("todo-priority");

    //cancel Button that I made here,  instead in the HTML Template
    const cancelBtn=document.createElement("button");
    cancelBtn.classList.add("my-btn");
    cancelBtn.textContent="Cancel";
    formContainer.appendChild(cancelBtn);
    cancelBtn.type="button";


    //Form Submission Listener
    form.addEventListener("submit", (e)=>{
        e.preventDefault();
        const project=formContainer.project;
        project.addTodo(title.value, description.value, date.value, priority.value);
        
        //Saving The State of the Project
        app.saveProjects();


        formContainer.classList.add("hidden");
        form.reset();
        renderProjectPage(app,project);
        
        
    });
     
    //cancel button Listener
    cancelBtn.addEventListener("click" ,()=>{
        formContainer.classList.add("hidden");
        form.reset();
        
    });


    
}



export default UI;


