import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiSharedService } from '../Shared/api-shared.service';

@Component({
  selector: 'app-edit-article-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-article-modal.component.html',
  styleUrls: ['./edit-article-modal.component.css']
})
export class EditArticleModalComponent {
  @Input() article: any;
  @Output() close = new EventEmitter<void>();
  @Output() updated = new EventEmitter<void>();

  constructor(private apiService: ApiSharedService) {}

  updateArticle() {
    debugger
    this.apiService.updateArticle(this.article).subscribe({
      next: () => {
        alert('Article updated successfully');
        this.close.emit();
        this.updated.emit();
      },
      error: err => console.error('Update error', err)
    });
  }

  cancelEdit() {
    this.close.emit();
  }
}
