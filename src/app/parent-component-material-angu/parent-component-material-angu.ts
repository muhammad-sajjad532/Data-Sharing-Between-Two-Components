import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { ChildComponentMaterialAngu } from '../child-component-material-angu/child-component-material-angu';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    ChildComponentMaterialAngu

  ],
  templateUrl: './parent-component-material-angu.html',
  styleUrls: ['./parent-component-material-angu.scss']
})
export class ParentComponentMaterialAngu {
  parentMessage: string = '';
  messageFromChild: string = '';

  receiveMessage($event: string) {
    this.messageFromChild = $event;
  }
}
