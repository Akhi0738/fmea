import { Component, OnInit } from '@angular/core';
import { ItemService } from '../../item.service';
import { Item } from '../../models/item';

@Component({
  selector: 'app-category-dashboard',
  templateUrl: './category-dashboard.component.html',
  styleUrl: './category-dashboard.component.css'
})
export class CategoryDashboardComponent implements OnInit {
  categoryData: any = {};
  categoryOptions: any = {};
  data:any;
  constructor(private itemService: ItemService) { }
  ngOnInit() {
    this.itemService.getMonthlyRPNData().subscribe(data => {
      this.data = data;
      this.processData();
    });
  
   
    this.setChartOptions();
  }

  processData() {

    const counts :any= {};

    // Initialize counts for each category
    Object.keys(this.data).forEach(key => {
      this.data[key].forEach((item: Item) => {
        if (!counts[item.category]) {
          counts[item.category] = { '>= 400': 0, '>= 150': 0, '>= 50': 0, '< 50': 0 };
        }

        if (item.risk_priority_number >= 400) {
          counts[item.category]['>= 400']++;
        } else if (item.risk_priority_number >= 150) {
          counts[item.category]['>= 150']++;
        } else if (item.risk_priority_number >= 50) {
          counts[item.category]['>= 50']++;
        } else {
          counts[item.category]['< 50']++;
        }
      });
    });

    Object.keys(counts).forEach(category => {
      const labels = Object.keys(this.data);
      const datasets = [
        {
          label: '>= 400',
          backgroundColor: 'rgba(255, 99, 132, 0.5)',
          data: labels.map(key => this.data[key].filter((item: { category: string; risk_priority_number: number; }) => item.category === category && item.risk_priority_number >= 400).length)
        },
        {
          label: '>= 150 <400',
          backgroundColor: 'rgba(54, 162, 235, 0.5)',
          data: labels.map(key => this.data[key].filter((item: { category: string; risk_priority_number: number; }) => item.category === category && item.risk_priority_number >= 150 && item.risk_priority_number < 400).length)
        },
        {
          label: '>= 50 <150',
          backgroundColor: 'rgba(255, 206, 86, 0.5)',
          data: labels.map(key => this.data[key].filter((item: { category: string; risk_priority_number: number; }) => item.category === category && item.risk_priority_number >= 50 && item.risk_priority_number < 150).length)
        },
        {
          label: '< 50',
          backgroundColor: 'rgba(255, 127, 0, 0.5)',
          data: labels.map(key => this.data[key].filter((item: { category: string; risk_priority_number: number; }) => item.category === category && item.risk_priority_number < 50).length)
        }
      ];

      this.categoryData[category] = {
        labels: this.replaceDate(labels),
        datasets: datasets
      };
    });
  }

  setChartOptions() {
    this.categoryOptions = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
        },
        // title: {
        //   display: true,
        //   text: 'Risk Priority Number Distribution'
        // }
      },
      scales: {
        x: {
          stacked: true,
        },
        y: {
          stacked: true
        }
      }
    };
  }

  getCategories(): string[] {
    return Object.keys(this.categoryData);
  }

  replaceDate(items: string[]): string[] {

    return items.map(item => {
        // Extract year and month from the format '<table_name>_YYYYMM'
        const match = item.match(/.*_(\d{4})(\d{2})/);
        if (match) {
          const year = match[1];
          const month = match[2];
          return `${year}_${month}`;
        }
        return item;
      });
}
}
