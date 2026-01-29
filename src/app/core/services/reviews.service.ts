import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Review } from '../../shared/interfaces/review';
import { ReviewPost } from '../../shared/interfaces/reviewPost';

@Injectable({
  providedIn: 'root'
})
export class ReviewsService {
  // 1. Khai báo URL gốc để dễ quản lý
  private readonly apiUrl = 'https://api.hungvv215588.id.vn/api/Reviews';
  
  // 2. Sử dụng inject để lấy HttpClient
  private readonly http = inject(HttpClient);

  /**
   * Lấy danh sách đánh giá theo ID khóa học
   * @param courseId ID của khóa học
   */
  getReviewsByCourseId(courseId: number): Observable<Review[]> {
    return this.http.get<{ data: Review[] }>(`${this.apiUrl}/Course/${courseId}`).pipe(
      map(res => res.data)
    );
  }

  /**
   * Gửi một đánh giá mới
   * @param data Dữ liệu đánh giá (ReviewPost)
   */
  postReview(data: ReviewPost): Observable<any> {
    return this.http.post(this.apiUrl, data);
  }
}