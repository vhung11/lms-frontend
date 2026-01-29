import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-payment-success',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './payment-success.component.html',
  styleUrl: './payment-success.component.scss'
})
export class PaymentSuccessComponent implements OnInit {
  public orderId = signal<string | null>(null);
  public currentYear = new Date().getFullYear();

  // Inject các dependencies
  private route = inject(ActivatedRoute);
  private _cartService = inject(CartService);

  ngOnInit(): void {
    // 1. Lấy mã đơn hàng từ URL
    const id = this.route.snapshot.queryParamMap.get('orderId');
    this.orderId.set(id);

    // 2. Xử lý làm sạch giỏ hàng trên UI
    // Vì Backend đã xóa giỏ hàng trong DB sau khi thanh toán, 
    // ta cần gọi clear ở Frontend để Header ko hiển thị số cũ.
    this._cartService.clearCartItems();
  }
}
