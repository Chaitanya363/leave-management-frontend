import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeaveService } from '../../core/services/leave.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-leaves',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-leaves.component.html'
})
export class ManageLeavesComponent implements OnInit {
  leaves: any[] = [];
  commentMap: { [key: number]: string } = {};

  constructor(private leaveService: LeaveService) {}

  ngOnInit(): void {
    this.loadLeaves();
  }

  loadLeaves() {
    this.leaveService.getAllLeaves().subscribe((res: any) => {
      this.leaves = res;
    });
  }

  updateStatus(id: number, status: string) {
    const payload = {
      status,
      manager_comment: this.commentMap[id] || ''
    };

    this.leaveService.updateLeaveStatus(id, payload).subscribe(() => {
      this.loadLeaves();
    });
  }

  downloadExcel() {
  this.leaveService.exportLeaves().subscribe((blob: Blob) => {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leave_report.xlsx';
    a.click();
    window.URL.revokeObjectURL(url);
  });
}
}