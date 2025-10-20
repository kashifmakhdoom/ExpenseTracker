import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { TransactionService } from '../../services/transaction.service';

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

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private transactionService: TransactionService
  ) {
    this.transactionForm = this.formBuilder.group({
      type: ['EXPENSE', Validators.required],
      category: ['', Validators.required],
      amount: ['', Validators.required, Validators.min(0)],
      createdAt: [new Date(), Validators.required],
    });
  }

  ngOnInit(): void {
    this.updateAvailableCategories();
  }

  onTypeChange(): void {
    this.updateAvailableCategories();
  }

  onSubmit(): void {
    if (this.transactionForm.valid) {
      const transaction = this.transactionForm.value;
      console.log('Transaction Submitted:', transaction);
      this.transactionService.create(transaction).subscribe((data) => {
        this.router.navigate(['/transactions']);
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/transactions']);
  }

  updateAvailableCategories(): void {
    const type = this.transactionForm.get('type')?.value;
    this.availableCategories = type === 'INCOME' ? this.incomeCategories : this.expenseCategories;
    this.transactionForm.patchValue({ category: '' });
  }
}
