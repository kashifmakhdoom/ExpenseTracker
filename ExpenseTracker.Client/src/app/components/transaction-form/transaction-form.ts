import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import { TransactionService } from '../../services/transaction.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-transaction-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './transaction-form.html',
  styleUrl: './transaction-form.css',
})
export class TransactionForm implements OnInit {
  transactionForm: FormGroup;

  incomeCategories = ['Salary', 'Business', 'Investment', 'Freelance', 'Gift', 'Other'];
  expenseCategories = ['Food', 'Rent', 'Utilities', 'Entertainment', 'Travel', 'Other'];
  availableCategories: string[] = [];

  editMode = false;
  transactionId?: number;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private formBuilder: FormBuilder,
    private transactionService: TransactionService,
    private toastr: ToastrService
  ) {
    this.transactionForm = this.formBuilder.group({
      type: ['EXPENSE', Validators.required],
      category: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(0)]],
      createdAt: [new Date(), Validators.required],
    });
  }

  ngOnInit(): void {
    const type = this.transactionForm.get('type')?.value;
    this.updateAvailableCategories(type);

    const id = this.activatedRoute.snapshot.paramMap.get('id');
    if (id) {
      this.editMode = true;
      this.transactionId = +id;

      this.loadTransaction(this.transactionId);
    }
  }

  onTypeChange(): void {
    const type = this.transactionForm.get('type')?.value;
    this.updateAvailableCategories(type);
  }

  onSubmit(): void {
    if (this.transactionForm.valid) {
      const transaction = this.transactionForm.value;

      //console.log('Submitting transaction:', transaction);

      // edit mode
      if (this.editMode && this.transactionId) {
        this.transactionService.update(this.transactionId, transaction).subscribe({
          next: () => {
            this.router.navigate(['/transactions']);
          },
          error: (err) => {
            console.error('error updating transaction:', err);
            this.toastr.error('error updating transaction:', err);
          },
        });
      }
      // create mode
      else {
        this.transactionService.create(transaction).subscribe({
          next: () => {
            this.router.navigate(['/transactions']);
          },
          error: (err) => {
            console.error('error creating transaction:', err);
            this.toastr.error('error creating transaction:', err);
          },
        });
      }
    }
  }

  loadTransaction(id: number): void {
    this.transactionService.getOneById(id).subscribe({
      next: (trx) => {
        //console.log('Loading transaction:', trx);
        this.updateAvailableCategories(trx.type);

        this.transactionForm.patchValue({
          type: trx.type,
          category: trx.category,
          amount: trx.amount,
          createdAt: this.formatDate(trx.createdAt),
        });
      },
      error: (err) => {
        console.error('error loading transaction:', err);
      },
    });
  }

  cancel(): void {
    this.router.navigate(['/transactions']);
  }

  updateAvailableCategories(type: string): void {
    this.availableCategories = type === 'INCOME' ? this.incomeCategories : this.expenseCategories;
    this.transactionForm.patchValue({ category: '' });
  }

  private formatDate(dateString: string): string {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return ''; // Invalid date check
    return date.toISOString().split('T')[0];
  }
}
