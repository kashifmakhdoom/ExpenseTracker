import { Component, OnInit } from '@angular/core';
import { Transaction } from '../../models/transaction';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../services/transaction.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-transaction-list',
  imports: [CommonModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css',
})
export class TransactionList implements OnInit {
  transactions: Transaction[] = [];
  showLoader: boolean = false;

  constructor(
    private transactionService: TransactionService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadAllTransactions();
  }

  loadAllTransactions(): void {
    this.showLoader = true;
    this.transactionService.getAll().subscribe({
      next: (data) => {
        this.transactions = data;
      },
      error: (err) => {
        console.error('error loading transactions:', err);
        this.toastr.error('error loading transactions:', err);
      },
      complete: () => {
        this.showLoader = false;
      },
    });
  }

  getTotalIncome(): number {
    return this.transactions
      .filter((t) => t.type.toUpperCase() === 'INCOME')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  getTotalExpense(): number {
    return this.transactions
      .filter((t) => t.type.toUpperCase() === 'EXPENSE')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  getNetBalance(): number {
    return this.getTotalIncome() - this.getTotalExpense();
  }

  editTransaction(transaction: Transaction): void {
    if (transaction && transaction.id) {
      this.router.navigate(['/transactions/edit/', transaction.id]);
    }
  }

  deleteTransaction(transaction: Transaction): void {
    if (transaction && transaction.id) {
      if (confirm(`Are you sure you want to delete this transaction?`)) {
        this.transactionService.delete(transaction.id).subscribe({
          next: () => {
            this.loadAllTransactions();
          },
          error: (err) => {
            console.error('error deleting transaction:', err);
            this.toastr.error('error deleting transactions:', err);
          },
        });
      }
    }
  }
}
