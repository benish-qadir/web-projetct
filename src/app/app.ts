import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterOutlet } from '@angular/router';
import { EditArticleModalComponent } from './Edit-Articles/edit-article-modal.component';
import { ApiSharedService } from './Shared/api-shared.service';
import { EditCartModalComponent } from './Cart-form/edit-cart-modal.component'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule,
    EditArticleModalComponent,
    RouterOutlet,
    EditCartModalComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  articles: any[] = [];
  products: any[] = [];
  editingArticle: any = null;
  user = { userName: '', Email: '', Password: '' };
   showCartForm: boolean = false;
  selectedProduct: any = null;

  constructor(private apiService: ApiSharedService) {}

  ngOnInit() {
    this.loadArticles();
    this.loadProducts();
  }

  // ARTICLES
  loadArticles() {
    this.apiService.getArticles().subscribe(res => {
      this.articles = res.data.map((item: any) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        slug: item.slug,
        createdAt: item.createdAt
      }));
    });
  }

  editArticle(article: any) {
    this.editingArticle = { ...article };
  }

  updateArticle() {
    this.apiService.updateArticle(this.editingArticle).subscribe({
      next: () => {
        alert('Article updated successfully');
        this.editingArticle = null;
        this.loadArticles();
      },
      error: err => console.error('Update error', err)
    });
  }

  deleteArticle(article: any) {
    if (!confirm(`Are you sure you want to delete "${article.title}"?`)) return;

    this.apiService.deleteArticle(article.id).subscribe(() => {
      this.loadArticles();
    });
  }

  // PRODUCTS
  loadProducts() {
    this.apiService.getProducts().subscribe(res => {
      this.products = res.data.map((item: any) => ({
        id: item.id,
        name: item.Name,
        type: item.Type,
        createdAt: item.createdAt,
        image: 'http://localhost:1337/uploads/11473559_547afded64.png',
        price: item.Price || 0,
        description: item.Type
      }));
    });
  }

  // USER REGISTRATION
  register() {
    this.apiService.registerUser(this.user).subscribe({
      next: res => {
        alert('Registration successful!');
        this.user = { userName: '', Email: '', Password: '' };
      },
      error: err => alert('Registration failed. Check console.')
    });
  }

  cancelEdit() {
    this.editingArticle = null;
  }
   addToCart(product: any) {
    this.selectedProduct = { ...product };
    this.showCartForm = true;
  }

  closeCartForm() {
    this.showCartForm = false;
    this.selectedProduct = null;
  }

  // In app.component.ts

updateProductInCart(updatedProduct: any) {
  // Map frontend fields to Strapi fields
  const strapiProduct = {
    id: updatedProduct.id,
    Name: updatedProduct.name,
    Type: updatedProduct.description,
    Price: updatedProduct.price
  };

  this.apiService.updateProduct(strapiProduct.id, strapiProduct).subscribe({
    next: (res) => {
      alert('Product updated successfully!');
      this.loadProducts();
      this.closeCartForm();
    },
    error: (err) => {
      console.error('Update error', err);
      alert('Failed to update product');
    }
  });
}

deleteProductFromCart(product: any) {
  this.apiService.deleteProduct(product.id).subscribe({
    next: () => {
      alert('Product deleted successfully!');
      this.loadProducts();
      this.closeCartForm();
    },
    error: (err) => {
      console.error('Delete error', err);
      alert('Failed to delete product');
    }
  });
}
}
