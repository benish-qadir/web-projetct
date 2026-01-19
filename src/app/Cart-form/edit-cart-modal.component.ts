import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiSharedService } from '../Shared/api-shared.service';

@Component({
  selector: 'app-edit-cart-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-cart-modal.component.html',
  styleUrls: ['./edit-cart-modal.component.css']
})
export class EditCartModalComponent implements OnChanges {

  @Input() showCartForm = false;
  @Input() selectedProduct: any = null;

  @Output() close = new EventEmitter<void>();
  @Output() update = new EventEmitter<any>();
  @Output() delete = new EventEmitter<any>();

  currentProduct: any = this.getEmptyProduct();

  constructor(private apiService: ApiSharedService) {}

  ngOnChanges() {
    if (this.selectedProduct) {
      this.currentProduct = { ...this.selectedProduct };
    }
  }

  getEmptyProduct() {
    return {
      id: null,
      name: '',
      description: '',
      price: 0,
      image: ''
    };
  }

  closeForm() {
    this.close.emit();
    this.currentProduct = this.getEmptyProduct();
  }

  updateProduct() {
    if (this.currentProduct.id) {
      this.update.emit(this.currentProduct);
    }
  }

  deleteProduct() {
    if (confirm('Are you sure you want to delete this product?')) {
      this.delete.emit(this.currentProduct);
    }
  }
}
