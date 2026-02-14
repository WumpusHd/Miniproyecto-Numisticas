
import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CollectionItem } from '../../models/collection-item.model';

@Component({
  selector: 'app-item-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './item-detail.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemDetailComponent {
  item = input.required<CollectionItem | null>();
  isAdmin = input<boolean>(false);
  
  close = output<void>();
  edit = output<CollectionItem>();
  delete = output<CollectionItem>();
  requestExchange = output<CollectionItem>();

  onClose() {
    this.close.emit();
  }

  onEdit() {
    if (this.item()) {
      this.edit.emit(this.item()!);
    }
  }

  onDelete() {
    if (this.item()) {
      this.delete.emit(this.item()!);
    }
  }

  onRequestExchange() {
    if (this.item()) {
      this.requestExchange.emit(this.item()!);
    }
  }
}
