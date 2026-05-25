//imports from data-fn
import {differenceInDays ,isPast ,addDays ,isToday} from "date-fns";

class Project {

    constructor(name){
        this.name=name;
        this.todos=[];
    }

    addTodo(title, description, dueDate,  priority){
        const todo = new Todo(title, description, dueDate,  priority);
        this.todos.push(todo);
    }

    deleteTodo(id){
        this.todos= this.todos.filter(
            todo=>todo.getId() !==id
        );
    }
    // getters

    getName(){
        return this.name;
    }

    getTodo(index){
        return this.todos[index];
    }

    getTodos(){
        return this.todos;
    }
};



class Todo{

    constructor(title, description, dueDate,  priority){

        this.id=crypto.randomUUID();

        this.title=title;
        this.description=description;
        this.dueDate= new DateHandler(dueDate);
        this.priority=priority;
        this.checkList= new CheckList();
    }
    //methods for editing the todo's members
    editTitle(newTitle){
        this.title=newTitle
    }

    editDescription(newDescription){
        this.description=newDescription;
    }

    editPriority(newPriority){
        this.priority=newPriority;
    }

    //dueDate Method
    increaseDays(days){
        this.dueDate.increaseDays(days);
    }

    //checkList methods
    addItemCheckList(text){
        this.checkList.addItem(text);
    }

    removeItemCheckList(index){
        this.checkList.removeItem(index);
    }

    toggleItemCheckList(index){
        this.checkList.toggleItem(index);
    }
    
    //getters

    getId(){
    return this.id;
    }

    getTitle(){
        return this.title;
    }

    getDescription(){
        return this.description;
    }

    getPriority(){
        return this.priority;
    }

    //getters for checklist
    getChecklist(){
        return this.checkList;
    }

    getItems(){
    return this.checkList.getItems();
    }

    
    
    //getters for dueDate
    getExpirationStatus(){
        return this.dueDate.getExpirationStatus();
    }

    getDaysRemaining(){
        return this.dueDate.getDaysRemaining();
    }

};


class DateHandler{
    constructor(dueDate){
        this.dueDate=new Date(dueDate);
    }
    
    increaseDays(days){
        this.dueDate=addDays(this.dueDate,days);
    }
    
    //getters
    getExpirationStatus(){
        return isPast(this.dueDate);
    }

    getDaysRemaining(){
        const today=new Date();
        return differenceInDays(this.dueDate,today);
    }

};


class CheckList {

    constructor(){
        this.items=[];
        
    }
    
    addItem(text){
        const item = new CheckListItem(text);
        this.items.push(item);
    }

    removeItem(id){
       
        
        this.items= this.items.filter(
            items=>items.getId() !==id
        );
    
    }

    toggleItem(index){
        this.items[index].toggle();
        
    }
    
    //getters
    getItems(){
        return this.items;
    }
    
};

class CheckListItem {
    constructor(text){
        this.id=crypto.randomUUID();

        this.text=text;
        this.completed=false;
    }

    toggle(){
        this.completed = !this.completed;
    }

    //getters
    getId(){
        return this.id;
    }

    getText(){
        return this.text;
    }

    isCompleted(){
        return this.completed;
    }


};


//export code
export default Project;