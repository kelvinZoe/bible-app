import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges} from '@angular/core';
import { FormsModule } from '@angular/forms';
export interface DropdownConfig {
  name:string;
  id:string;
  tracker:string
}
@Component({
  selector: 'app-select',
  imports: [FormsModule, CommonModule],
  templateUrl: './select.html',
  styleUrl: './select.scss',
})
export class Select {
  @Input() icon: string = 'bi bi-list-ul';
  @Input() label: string = 'item';
  @Input() disabled:boolean = true;
  @Input() config:DropdownConfig[] = []
  @Output() optionSelected = new EventEmitter()
  clicked:boolean =false;
  fullLabel: string =` Please select from ${this.label}`
  selectedValue:string = 'dfsdfs';
  options!:any


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['label']) {
      const curr = changes['label'].currentValue as string;
        this.fullLabel = `Please select from ${curr}`
      }

    if(changes['config'])
    {
      const curr = changes['config'].currentValue
      this.options = curr
      console.log(this.options)
    }
  }


  toggleDropdown(){
    if(this.disabled){
      return
    }
    else{
      this.clicked= !this.clicked
    }
  }

  select(value:DropdownConfig){
    this.fullLabel = value.name
    this.optionSelected.emit(value)
  }}
