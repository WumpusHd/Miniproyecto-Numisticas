
import { Component, ChangeDetectionStrategy, inject, signal, WritableSignal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { CollectionItem, ExchangeRequest } from './models/collection-item.model';
import { CollectionService } from './services/collection.service';
import { AuthService } from './services/auth.service';
import { CollectionListComponent } from './components/collection-list/collection-list.component';
import { ItemDetailComponent } from './components/item-detail/item-detail.component';
import { ItemFormComponent } from './components/item-form/item-form.component';
import { ExchangeFormComponent } from './components/exchange-form/exchange-form.component';
import { LoginFormComponent } from './components/login-form/login-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    CollectionListComponent,
    ItemDetailComponent,
    ItemFormComponent,
    ExchangeFormComponent,
    LoginFormComponent
  ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private collectionService = inject(CollectionService);
  private authService = inject(AuthService);
  
  collection = this.collectionService.collection$;
  exchangeableItems = computed(() => this.collection().filter(item => item.isForExchange));
  
  isAdmin = this.authService.isAdmin$;

  // State signals for UI visibility and data
  selectedItem: WritableSignal<CollectionItem | null> = signal(null);
  itemToEdit: WritableSignal<CollectionItem | null> = signal(null);
  itemForExchange: WritableSignal<CollectionItem | null> = signal(null);

  isItemFormVisible = signal(false);
  isLoginVisible = signal(false);

  // View state
  activeView = signal<'exchange' | 'collection'>('exchange');

  setView(view: 'exchange' | 'collection') {
    this.activeView.set(view);
  }

  // HU-05: View item details
  onItemSelected(item: CollectionItem) {
    this.selectedItem.set(item);
  }

  closeDetailView() {
    this.selectedItem.set(null);
  }

  // HU-01: Register coin or bill
  showAddItemForm() {
    this.itemToEdit.set(null);
    this.isItemFormVisible.set(true);
  }

  // HU-02: Edit collection item
  showEditItemForm(item: CollectionItem) {
    this.selectedItem.set(null); // Close detail view
    this.itemToEdit.set(item);
    this.isItemFormVisible.set(true);
  }

  // Handles both create and update
  saveItem(itemData: Omit<CollectionItem, 'id'> | CollectionItem) {
    if ('id' in itemData) {
      // This is an update
      this.collectionService.updateItem(itemData);
    } else {
      // This is a new item
      this.collectionService.addItem(itemData);
    }
    this.isItemFormVisible.set(false);
    this.itemToEdit.set(null);
  }

  cancelItemForm() {
    this.isItemFormVisible.set(false);
    this.itemToEdit.set(null);
  }

  // HU-03: Delete item
  deleteItem(item: CollectionItem) {
    if (confirm(`Are you sure you want to delete "${item.denomination}"?`)) {
      this.collectionService.deleteItem(item.id);
      this.selectedItem.set(null); // Close detail view
    }
  }

  // HU-07: Request exchange
  showExchangeForm(item: CollectionItem) {
    this.selectedItem.set(null); // Close detail view
    this.itemForExchange.set(item);
  }

  submitExchangeRequest(request: ExchangeRequest) {
    console.log('Exchange Request Submitted:', request);
    // In a real app, this would send data to a backend.
    // For now, we'll just show an alert.
    alert(`Your exchange offer for ${this.itemForExchange()?.denomination} has been sent!`);
    this.itemForExchange.set(null);
  }

  cancelExchangeForm() {
    this.itemForExchange.set(null);
  }

  // Auth methods
  showLogin() {
    this.isLoginVisible.set(true);
  }

  hideLogin() {
    this.isLoginVisible.set(false);
  }

  logout() {
    this.authService.logout();
  }
}
