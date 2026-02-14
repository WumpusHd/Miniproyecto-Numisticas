
import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CollectionItem, ExchangeRequest } from '../../models/collection-item.model';

@Component({
  selector: 'app-exchange-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './exchange-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExchangeFormComponent {
  targetItem = input.required<CollectionItem | null>();

  submitRequest = output<ExchangeRequest>();
  cancel = output<void>();

  exchangeForm = this.fb.group({
    userName: ['', Validators.required],
    userEmail: ['', [Validators.required, Validators.email]],
    offeredItemName: ['', Validators.required],
    offeredItemDescription: ['', Validators.required],
    message: [''],
  });

  constructor(private fb: FormBuilder) {}

  onSubmit() {
    if (this.exchangeForm.valid && this.targetItem()) {
      const formValue = this.exchangeForm.getRawValue();
      const request: ExchangeRequest = {
        userName: formValue.userName!,
        userEmail: formValue.userEmail!,
        offeredItemName: formValue.offeredItemName!,
        offeredItemDescription: formValue.offeredItemDescription!,
        message: formValue.message!,
        targetItemId: this.targetItem()!.id,
      };
      this.submitRequest.emit(request);
      this.exchangeForm.reset();
    }
  }

  onCancel() {
    this.cancel.emit();
  }
}
