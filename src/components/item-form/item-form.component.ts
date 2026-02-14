
import { Component, ChangeDetectionStrategy, input, output, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CollectionItem } from '../../models/collection-item.model';

@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './item-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemFormComponent {
  itemToEdit = input<CollectionItem | null>(null);

  save = output<Omit<CollectionItem, 'id'> | CollectionItem>();
  cancel = output<void>();

  itemForm = this.fb.group({
    denomination: ['', Validators.required],
    description: ['', Validators.required],
    year: [new Date().getFullYear(), [Validators.required, Validators.min(1)]],
    country: ['', Validators.required],
    type: ['coin' as 'coin' | 'bill', Validators.required],
    imageUrl: ['', Validators.required],
    isForExchange: [false, Validators.required],
  });

  isEditing = false;
  
  constructor(private fb: FormBuilder) {
      effect(() => {
        const item = this.itemToEdit();
        if (item) {
          this.isEditing = true;
          this.itemForm.patchValue(item);
        } else {
          this.isEditing = false;
          this.itemForm.reset({
            denomination: '',
            description: '',
            year: new Date().getFullYear(),
            country: '',
            type: 'coin',
            imageUrl: '',
            isForExchange: false
          });
        }
      });
  }

  onSave() {
    if (this.itemForm.valid) {
      const formValue = this.itemForm.getRawValue();
      if (this.isEditing && this.itemToEdit()) {
        this.save.emit({ ...this.itemToEdit()!, ...formValue });
      } else {
        this.save.emit(formValue as Omit<CollectionItem, 'id'>);
      }
    }
  }

  onCancel() {
    this.cancel.emit();
  }
}
