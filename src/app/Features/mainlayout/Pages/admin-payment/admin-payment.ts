import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PaymentService } from '../../../../Shared/Service/payment-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-payment',

  standalone: true,

  imports: [CommonModule, FormsModule,],

  templateUrl: './admin-payment.html',

  styleUrl: './admin-payment.css',
})
export class AdminPayment implements OnInit {
  payments = signal<any[]>([]);

  payment = signal<any>({
    paymentId: 0,

    methodName: '',
  });

  showForm = signal(false);

  isEdit = signal(false);

  constructor(private service: PaymentService) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments() {
    this.service.getPayment().subscribe({
      next: (res: any) => {
        this.payments.set(res);
      },

      error: (err) => {
        console.log(err);
      },
    });
  }

  openAdd() {
    this.clear();

    this.showForm.set(true);
  }

  savePayment() {
    if (this.isEdit()) {
      this.service.updatePayment(this.payment()).subscribe({
        next: () => {
          alert('Payment Updated');

          this.loadPayments();

          this.clear();
        },
      });
    } else {
      this.service.addPayment(this.payment()).subscribe({
        next: () => {
          alert('Payment Added');

          this.loadPayments();

          this.clear();
        },
      });
    }
  }

  editPayment(data: any) {
    this.payment.set({ ...data });

    this.isEdit.set(true);

    this.showForm.set(true);
  }

  deletePayment(id: number) {
    if (confirm('Delete this payment method?')) {
      this.service.deletePayment(id).subscribe({
        next: () => {
          alert('Payment Deleted');

          this.loadPayments();
        },

        error: (err) => {
          console.log(err);
        },
      });
    }
  }

  cancel() {
    this.clear();
  }

  clear() {
    this.payment.set({
      paymentId: 0,

      methodName: '',
    });

    this.isEdit.set(false);

    this.showForm.set(false);
  }
}
