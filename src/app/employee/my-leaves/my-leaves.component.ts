import { Component, OnInit } from '@angular/core';
import { LeaveService } from '../../core/services/leave.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-leaves',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './my-leaves.component.html'
})
export class MyLeavesComponent implements OnInit {
  leaves: any[] = [];
  loading = true;

  constructor(private leaveService: LeaveService) {}

  ngOnInit(): void {
    this.loadLeaves();
  }

  loadLeaves() {
    this.leaveService.getMyLeaves().subscribe({
      next: (res: any) => {
        this.leaves = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
