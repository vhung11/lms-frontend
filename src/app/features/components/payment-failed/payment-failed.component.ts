import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-payment-failed',
  standalone: true,
  imports: [],
  templateUrl: './payment-failed.component.html',
  styleUrl: './payment-failed.component.scss'
})
export class PaymentFailedComponent implements OnInit {
  public errorCode = signal<string | null>(null);
  public currentYear = new Date().getFullYear();

  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    // Lấy mã lỗi từ VNPay trả về (nếu có) để hiển thị cho người dùng hoặc debug
    // Ví dụ: vnp_ResponseCode = 24 (Người dùng hủy giao dịch)
    const code = this.route.snapshot.queryParamMap.get('vnp_ResponseCode');
    this.errorCode.set(code);
  }
}
