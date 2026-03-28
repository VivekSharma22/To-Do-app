import { Component } from '@angular/core';
import { FormsModule} from '@angular/forms';
import { NgFor , NgIf, NgClass} from '@angular/common';

@Component({
  selector: 'app-input-form',
  standalone: true, 
  imports: [FormsModule, NgFor, NgIf, NgClass], 
  templateUrl: './input-form.component.html',
  styleUrls: ['./input-form.component.css']
})
export class InputFormComponent {
  tasks :string[] = [];
  completedTasksList :string[] = [];
  currTask :string = '';

  addTask(){
    if(this.currTask.trim()){
      this.tasks.push(this.currTask);
      this.currTask = "";
    }
  }
  deleteTask(i:number){
      this.completedTasksList.splice(i,1);
  }
  completeTask(i:number){
    this.completedTasksList.push(this.tasks[i]);
    this.tasks.splice(i,1);
  }
}
