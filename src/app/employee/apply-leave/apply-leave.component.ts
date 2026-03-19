import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LeaveService } from '../../core/services/leave.service';

@Component({
  selector: 'app-apply-leave',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './apply-leave.component.html'
})
export class ApplyLeaveComponent {
  message = '';

  leaveForm = this.fb.group({
    leave_type_id: ['', Validators.required],
    start_date: ['', Validators.required],
    end_date: ['', Validators.required],
    reason: ['']
  });

  constructor(private fb: FormBuilder, private leaveService: LeaveService) {}

  submitLeave() {
    if (this.leaveForm.invalid) return;

    this.leaveService.applyLeave(this.leaveForm.value).subscribe({
      next: () => {
        this.message = 'Leave applied successfully';
        this.leaveForm.reset();
      },
      error: (err) => {
        this.message = err.error?.message || 'Failed to apply leave';
      }
    });
  }
}