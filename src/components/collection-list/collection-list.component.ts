
import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CollectionItem } from '../../models/collection-item.model';

@Component({
  selector: 'app-collection-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './collection-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CollectionListComponent {
  items = input.required<CollectionItem[]>();
  itemSelected = output<CollectionItem>();

  onItemSelected(item: CollectionItem): void {
    this.itemSelected.emit(item);
  }
}
