import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../core/services/dashboard.service';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './admin.component.html'
})
export class AdminComponent implements OnInit {
  stats: any = null;
  loading = true;

  pieChartLabels = ['Pending', 'Approved', 'Rejected'];

  pieChartOptions: any = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      }
    }
  };
  pieChartData: any = {
    labels: this.pieChartLabels,
    datasets: [
      {
        data: [0, 0, 0]
      }
    ]
  };

  pieChartType: any = 'pie';

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats() {
    this.loading = true;

    this.dashboardService.getStats().subscribe({
      next: (res: any) => {
        this.stats = res;
        this.loading = false;

        // update chart safely
        this.pieChartData = {
          labels: this.pieChartLabels,
          datasets: [
            {
              data: [
                Number(res.pendingLeaves),
                Number(res.approvedLeaves),
                Number(res.rejectedLeaves)
              ]
            }
          ]
        };
      },
      error: (err) => {
        console.error('Dashboard error:', err);
        this.loading = false;
      }
    });
  }
}