import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-component-rules',
  styleUrl: './component-rules.css',
  templateUrl: './component-rules.html',
})
export class ComponentRules {
  // משתנה המציין האם התקנון אושר (מתחיל כ-false ולכן הכפתור נעול)
  isTermsChecked: boolean = false;

  // פונקציה המעודכנת לפי פעולת המשתמש בתיבת הסימון
  onCheckboxChange(event: any): void {
    this.isTermsChecked = event.target.checked;
  }
}