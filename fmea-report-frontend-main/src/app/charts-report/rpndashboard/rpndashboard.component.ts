import { Component, OnInit } from '@angular/core';
import { ItemService } from '../../item.service';
import { Chart, ChartData } from 'chart.js';
import { Item } from '../../models/item';

@Component({
  selector: 'app-rpndashboard',
  templateUrl: './rpndashboard.component.html',
  styleUrl: './rpndashboard.component.css'
})
export class RPNDashboardComponent implements OnInit {

  periodicData: ChartData | undefined;
  highOccurenceData: ChartData | undefined;
  lowDetectionData: ChartData | undefined;
  categoryStackedData: ChartData | undefined;

  periodicBarChartOptions: any;
  categoryStackOptions: any;

  data: any;

  constructor(private itemService: ItemService) { }

  ngOnInit() {
    this.itemService.getMonthlyRPNData().subscribe(data => {
      this.data = data;
      this.preparePeriodicData();
      this.prepareHighOccurenceData();
      this.prepareLowDetectionData();
      this.prepareCategoryStackedData();
    });

    this.periodicBarChartOptions = {
      responsive: true,
      indexAxis: "x",
      plugins: {
        legend: {
          labels: {
            color: "#black"
          }
        }
      },
      scales: {
        x: {
          stacked: true,
          ticks: {
            color: "#black"
          },
          grid: {
            color: "rgba(255,255,255,0.2)"
          }
        },
        y: {
          stacked: true,
          ticks: {
            color: "#black"
          },
          grid: {
            color: "rgba(255,255,255,0.2)"
          }
        }
      }
    };

    this.categoryStackOptions = {
      responsive: true,
      plugins: {
        legend: {
          position: 'top',
        },
        title: {
          display: true,
          text: 'Risk Priority Number Distribution by Category'
        },
        datalabels: {
          formatter: (value: number, context: any) => {
            const dataArray = context.chart.data.datasets[0].data;
            const total = dataArray.reduce((acc: number, curr: number) => acc + curr, 0);
            const percentage = ((value / total) * 100).toFixed(2) + '%';
            return percentage;
          },
          color: '#fff',
          labels: {
            title: {
              font: {
                weight: 'bold'
              }
            }
          }
        }
      },
      scales: {
        x: {
          stacked: true,
        },
        y: {
          stacked: true,
        }
      }
    };
  }

  preparePeriodicData() {
  let counts: { [key: string]: { [range: string]: number } } = {};

  Object.keys(this.data).forEach(key => {
    counts[key] = {
      '>= 400': 0,
      '>= 150': 0,
      '>= 50': 0,
      '>= 40': 0,
      '>= 20': 0,
      '< 20': 0
    };

    this.data[key].forEach((item: Item) => {
      const rpn = item.risk_priority_number;

      if (rpn >= 400) counts[key]['>= 400']++;
      else if (rpn >= 150) counts[key]['>= 150']++;
      else if (rpn >= 50) counts[key]['>= 50']++;
      else if (rpn >= 40) counts[key]['>= 40']++;
      else if (rpn >= 20) counts[key]['>= 20']++;
      else counts[key]['< 20']++;
    });
  });

  let labels = Object.keys(this.data);
  let datasets = [
    { label: '>= 400', backgroundColor: 'rgba(255, 0, 0, 0.5)', data: labels.map(key => counts[key]['>= 400']) },
    { label: '>= 150 < 400', backgroundColor: 'rgb(26, 189, 18)', data: labels.map(key => counts[key]['>= 150']) },
    { label: '>= 50 < 150', backgroundColor: 'rgba(255, 9, 9, 0.51)', data: labels.map(key => counts[key]['>= 50']) },
    { label: '>= 40 < 50', backgroundColor: 'rgba(1, 1, 25, 0.5)', data: labels.map(key => counts[key]['>= 40']) },
    { label: '>= 20 < 40', backgroundColor: 'rgba(229, 255, 102, 0.5)', data: labels.map(key => counts[key]['>= 20']) },
    { label: '< 20', backgroundColor: 'rgba(255, 159, 64, 0.5)', data: labels.map(key => counts[key]['< 20']) }
  ];

  this.periodicData = {
    labels: this.replaceDate(labels),
    datasets: datasets
  };
}


 prepareHighOccurenceData() {
  let counts: { [key: string]: { [range: string]: number } } = {};

  Object.keys(this.data).forEach(key => {
    counts[key] = {
      '>= 400': 0,
      '>= 150': 0,
      '>= 50': 0,
      '>= 40': 0,
      '>= 20': 0,
      '< 20': 0
    };

    this.data[key].forEach((item: Item) => {
      if (item.occurrence_score > 7) {
        const rpn = item.risk_priority_number;

        if (rpn >= 400) counts[key]['>= 400']++;
        else if (rpn >= 150) counts[key]['>= 150']++;
        else if (rpn >= 50) counts[key]['>= 50']++;
        else if (rpn >= 40) counts[key]['>= 40']++;
        else if (rpn >= 20) counts[key]['>= 20']++;
        else counts[key]['< 20']++;
      }
    });
  });

  let labels = Object.keys(this.data);
  let datasets = [
    { label: '>= 400', backgroundColor: 'rgba(255, 0, 0, 0.5)', data: labels.map(key => counts[key]['>= 400']) },
    { label: '>= 150 < 400', backgroundColor: 'rgba(255, 99, 132, 0.5)', data: labels.map(key => counts[key]['>= 150']) },
    { label: '>= 50 < 150', backgroundColor: 'rgba(54, 162, 235, 0.5)', data: labels.map(key => counts[key]['>= 50']) },
    { label: '>= 40 < 50', backgroundColor: 'rgba(75, 192, 192, 0.5)', data: labels.map(key => counts[key]['>= 40']) },
    { label: '>= 20 < 40', backgroundColor: 'rgba(153, 102, 255, 0.5)', data: labels.map(key => counts[key]['>= 20']) },
    { label: '< 20', backgroundColor: 'rgba(255, 159, 64, 0.5)', data: labels.map(key => counts[key]['< 20']) }
  ];

  this.highOccurenceData = {
    labels: this.replaceDate(labels),
    datasets: datasets
  };
}

 prepareLowDetectionData() {
  let counts: { [key: string]: { [range: string]: number } } = {};

  Object.keys(this.data).forEach(key => {
    counts[key] = {
      '>= 400': 0,
      '>= 150': 0,
      '>= 50': 0,
      '>= 40': 0,
      '>= 20': 0,
      '< 20': 0
    };

    this.data[key].forEach((item: Item) => {
      if (item.detection_score > 7) {
        const rpn = item.risk_priority_number;

        if (rpn >= 400) counts[key]['>= 400']++;
        else if (rpn >= 150) counts[key]['>= 150']++;
        else if (rpn >= 50) counts[key]['>= 50']++;
        else if (rpn >= 40) counts[key]['>= 40']++;
        else if (rpn >= 20) counts[key]['>= 20']++;
        else counts[key]['< 20']++;
      }
    });
  });

  let labels = Object.keys(this.data);
  let datasets = [
    { label: '>= 400', backgroundColor: 'rgba(255, 0, 0, 0.5)', data: labels.map(key => counts[key]['>= 400']) },
    { label: '>= 150 < 400', backgroundColor: 'rgba(255, 99, 132, 0.5)', data: labels.map(key => counts[key]['>= 150']) },
    { label: '>= 50 < 150', backgroundColor: 'rgba(54, 162, 235, 0.5)', data: labels.map(key => counts[key]['>= 50']) },
    { label: '>= 40 < 50', backgroundColor: 'rgba(75, 192, 192, 0.5)', data: labels.map(key => counts[key]['>= 40']) },
    { label: '>= 20 < 40', backgroundColor: 'rgba(153, 102, 255, 0.5)', data: labels.map(key => counts[key]['>= 20']) },
    { label: '< 20', backgroundColor: 'rgba(255, 159, 64, 0.5)', data: labels.map(key => counts[key]['< 20']) }
  ];

  this.lowDetectionData = {
    labels: this.replaceDate(labels),
    datasets: datasets
  };
}

  prepareCategoryStackedData() {
    let categoryCounts: { [key: string]: { [category: string]: number } } = {};

    Object.keys(this.data).forEach(key => {
      categoryCounts[key] = {};
      this.data[key].forEach((item: Item) => {
        if (item.risk_priority_number > 150) {
          if (!categoryCounts[key][item.category]) {
            categoryCounts[key][item.category] = 0;
          }
          categoryCounts[key][item.category]++;
        }
      });
    });

    let labels = Object.keys(this.data);
    let categories = Array.from(new Set(Object.values(this.data).flat().map((item: any) => item['category'])));
    let datasets = categories.map(category => ({
      label: category,
      backgroundColor: this.getRandomColor(),
      data: labels.map(key => categoryCounts[key][category] || 0)
    }));

    this.categoryStackedData = {
      labels: this.replaceDate(labels),
      datasets: datasets
    };
  }

  getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  getWeekOfMonth(date: Date): number {
    const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
    const dayOfWeek = startOfMonth.getDay(); 
    const adjustedDate = date.getDate() + dayOfWeek;
    return Math.ceil(adjustedDate / 7);
  }

replaceDate(items: string[]): string[] {
  return items.map(item => {
    const match = item.match(/.*_(\d{4})(\d{2})(\d{2})/);
    if (match) {
      const year = parseInt(match[1], 10);
      const month = parseInt(match[2], 10) - 1; // 0-based
      const day = parseInt(match[3], 10);
      const date = new Date(year, month, day);

      const weekOfMonth = Math.floor((day - 1) / 7) + 1;  // 1-based week
      const monthShort = date.toLocaleString('default', { month: 'short' });

      return `${monthShort}-${weekOfMonth.toString().padStart(2, '0')}wk`;
    }
    return item;
  });
}
}
