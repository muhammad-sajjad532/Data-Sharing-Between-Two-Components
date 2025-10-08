import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-child-component-material-angu',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './child-component-material-angu.html',
  styleUrls: ['./child-component-material-angu.scss']
})
export class ChildComponentMaterialAngu {
  @Input() childMessage!: string;
  @Output() messageEvent = new EventEmitter<string>();

  messageToParent: string = '';

  sendMessage() {
    // ✅ Emit string, not Event
    this.messageEvent.emit(this.messageToParent);
  }
}
