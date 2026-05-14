import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  template: `
    <div class="container mt-4">
      <nav class="navbar navbar-expand-lg navbar-dark bg-primary mb-4">
        <div class="container">
          <a class="navbar-brand" href="#">Warehouse Management</a>
        </div>
      </nav>

      <div class="row">
        <div class="col-md-12">
          <div class="card">
            <div class="card-header bg-success text-white">
              <h4 class="mb-0">Health Check</h4>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-4">
                  <div class="alert alert-{{health.statusClass}} mb-0">
                    <h5>{{health.statusText}}</h5>
                    <p class="mb-1"><strong>Service:</strong> {{health.service}}</p>
                    <p class="mb-1"><strong>Database:</strong> {{health.databaseMessage}}</p>
                    <p class="mb-0"><strong>Time:</strong> {{health.time}}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-4">
        <div class="col-md-12">
          <div class="card">
            <div class="card-header bg-info text-white">
              <h4 class="mb-0">Items Management</h4>
            </div>
            <div class="card-body">
              <form (ngSubmit)="createItem()" class="mb-4 p-3 border rounded">
                <div class="row">
                  <div class="col-md-3 mb-3">
                    <input type="text" class="form-control" [(ngModel)]="newItem.name" name="name" placeholder="Item Name" required>
                  </div>
                  <div class="col-md-3 mb-3">
                    <input type="text" class="form-control" [(ngModel)]="newItem.sku" name="sku" placeholder="SKU" required>
                  </div>
                  <div class="col-md-2 mb-3">
                    <input type="number" class="form-control" [(ngModel)]="newItem.quantity" name="quantity" placeholder="Quantity" min="0" required>
                  </div>
                  <div class="col-md-2 mb-3">
                    <input type="number" class="form-control" [(ngModel)]="newItem.unitPrice" name="unitPrice" placeholder="Unit Price" min="0" step="0.01" required>
                  </div>
                  <div class="col-md-2 mb-3">
                    <button type="submit" class="btn btn-success w-100">Add Item</button>
                  </div>
                </div>
              </form>

              <div class="table-responsive">
                <table class="table table-striped table-hover">
                  <thead class="table-dark">
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      <th>SKU</th>
                      <th>Quantity</th>
                      <th>Unit Price</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let item of items">
                      <td>{{item.id}}</td>
                      <td>{{item.name}}</td>
                      <td>{{item.sku}}</td>
                      <td>{{item.quantity}}</td>
                      <td>${{item.unitPrice | number:'1.2-2'}}</td>
                      <td>{{item.description || '-'}}</td>
                    </tr>
                    <tr *ngIf="items.length === 0">
                      <td colspan="6" class="text-center">No items found</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .container { max-width: 1200px; }
    .alert { padding: 20px; font-size: 16px; }
    .alert-success { background-color: #d4edda; border-color: #c3e6cb; color: #155724; }
    .alert-danger { background-color: #f8d7da; border-color: #f5c6cb; color: #721c24; }
    .alert-warning { background-color: #fff3cd; border-color: #ffeeba; color: #856404; }
  `]
})
export class AppComponent implements OnInit {
  health: any = {
    statusClass: 'warning',
    statusText: 'Checking...',
    service: '',
    databaseMessage: '',
    time: ''
  };

  items: any[] = [];
  newItem = {
    name: '',
    sku: '',
    description: '',
    quantity: 0,
    unitPrice: 0
  };

  private apiUrl = 'http://localhost:8080';

  ngOnInit() {
    this.checkHealth();
    this.getItems();
  }

  checkHealth() {
    fetch(`${this.apiUrl}/health`)
      .then(response => response.json())
      .then(data => {
        this.health.statusText = data.status === 'ok' ? 'System Healthy' : 'System Degraded';
        this.health.statusClass = data.status === 'ok' ? 'success' : 'warning';
        this.health.service = data.service;
        this.health.databaseMessage = data.database.message;
        this.health.time = data.time;
      })
      .catch(() => {
        this.health.statusText = 'Cannot Connect';
        this.health.statusClass = 'danger';
        this.health.databaseMessage = 'Backend not running';
      });
  }

  getItems() {
    fetch(`${this.apiUrl}/api/items`)
      .then(response => response.json())
      .then(data => this.items = data)
      .catch(() => console.error('Failed to load items'));
  }

  createItem() {
    if (!this.newItem.name || !this.newItem.sku) {
      alert('Please fill in all required fields');
      return;
    }

    fetch(`${this.apiUrl}/api/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(this.newItem)
    })
      .then(response => response.json())
      .then(() => {
        this.getItems();
        this.newItem = { name: '', sku: '', description: '', quantity: 0, unitPrice: 0 };
        alert('Item created successfully!');
      })
      .catch(() => alert('Failed to create item'));
  }
}
