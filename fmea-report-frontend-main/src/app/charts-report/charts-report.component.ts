import { Component, OnInit } from '@angular/core';
import { ItemService } from '../item.service';
import { Item } from '../models/item';
import { ChartData } from 'chart.js';

@Component({
  selector: 'app-charts-report',
  templateUrl: './charts-report.component.html',
  styleUrls: ['./charts-report.component.css']
})
export class ChartsReportComponent implements OnInit {
  items: Item[] = [];
  data3: any;
  data4: any;
  categorywiseData: ChartData | undefined;
  pieChartData:any;
  tableData3:any = {};

  categoryWiseBarChartOptions: any;
  pieChartOptions: any;
  

  constructor(private itemService: ItemService) { }

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems() {
    this.itemService.getItems().subscribe(data => {
      this.items = data;  
      this.processData3()
      this.processData4()
      this.preparecategorywiseData()
      // this.prepareCategoryWisePieChartData()
    });

    this.categoryWiseBarChartOptions = {
      responsive: true,
      indexAxis: "y", 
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
  
    // this.pieChartOptions = {
    //   responsive: true,
    //   plugins: {
    //     legend: {
    //       position: 'top',
    //     },
    //     title: {
    //       display: true,
    //       text: 'Risk Priority Number Distribution by Category'
    //     },
    //     datalabels: {
    //       formatter: (value: number, context: any) => {
    //         const dataArray = context.chart.data.datasets[0].data;
    //         const total = dataArray.reduce((acc: number, curr: number) => acc + curr, 0);
    //         const percentage = ((value / total) * 100).toFixed(2) + '%';
    //         return percentage;
    //       },
    //       color: '#fff',
    //       labels: {
    //         title: {
    //           font: {
    //             weight: 'bold'
    //           }
    //         }
    //       }
    //     }
    //   }
    // };
  }

  processData3() {
    const columnData = this.items.map(item => item.category); 
    const countMap: { [key: string]: number } = columnData.reduce((acc: { [key: string]: number }, val: string) => {
      acc[val] = (acc[val] || 0) + 1;
      return acc;
    }, {});
    this.tableData3 = countMap
    var len = Object.keys(countMap).length
    this.data3 = {
      labels: Object.keys(countMap),
      datasets: [
        {
          backgroundColor:this.getRandomColors(len),
          data:Object.values(countMap)
        }
      ]
    };

    console.log(this.tableData3)
  }

  processData4() {
    const filteredData = this.items.filter(item => item.occurrence_score > 5);
    const columnData = filteredData.map(item => item.category); 
    const countMap: { [key: string]: number } = columnData.reduce((acc: { [key: string]: number }, val: string) => {
      acc[val] = (acc[val] || 0) + 1;
      return acc;
    }, {});
    var len = Object.keys(countMap).length
    this.data4 = {
      labels: Object.keys(countMap),
      datasets: [
        {
          backgroundColor:this.getRandomColors(len),
          data:Object.values(countMap)
        }
      ]
    };
  }

  preparecategorywiseData() {
    // Initialize variables to store counts per category
    let categories: { [category: string]: { '>= 400': number, '>= 150': number, '>= 50': number, '< 50': number } } = {};
  
    // Object.keys(this.data).forEach(key => {    
      this.items.forEach((item: Item) => {
        if (!categories[item.category]) {
          categories[item.category] = { '>= 400': 0, '>= 150': 0, '>= 50': 0 ,'< 50':0};
        }
  
        if (item.risk_priority_number >= 400) {
          categories[item.category]['>= 400']++;
        } else if (item.risk_priority_number >= 150) {
          categories[item.category]['>= 150']++;
        } else if (item.risk_priority_number >= 50) {
          categories[item.category]['>= 50']++;
        }else{
          categories[item.category]['< 50']++;
        }
      });
    // });
  
    let labels = Object.keys(categories); 
    let datasets = [
      {
        label: '>= 400',
        backgroundColor: 'rgba(255, 99, 132, 0.5)', // Red
        data: labels.map(category => categories[category]['>= 400'])
      },
      {
        label: '>= 150 <400',
        backgroundColor: 'rgba(54, 162, 235, 0.5)', // Blue
        data: labels.map(category => categories[category]['>= 150'])
      },
      {
        label: '>= 50 <150',
        backgroundColor: 'rgba(255, 206, 86, 0.5)', // Yellow
        data: labels.map(category => categories[category]['>= 50'])
      },
      {
        label: '< 50',
        backgroundColor: 'rgba(255, 127, 0, 0.5)', // Orange
        data: labels.map(category => categories[category]['< 50'])
      }
    ];
    this.categorywiseData = {
      labels: labels,
      datasets: datasets
    };
  }
  
  // prepareCategoryWisePieChartData() {
  //   const counts: { [key: string]: number } = {};
  
  //     // Object.keys(this.data).forEach(key => {
  //       this.items.forEach((item: any) => {
  //         if (!counts[item.category]) {
  //           counts[item.category] = 0;
  //         }
  //         counts[item.category]++;
  //       });
  //     // });
  
  //     this.pieChartData = {
  //       labels: Object.keys(counts),
  //       datasets: [
  //         {
  //           data: Object.values(counts),
  //           backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#FF9F40'],
  //           hoverBackgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#FF9F40']
  //         }
  //       ]
  //     };
  // }

  getRandomColors(count:number){
    const colors = [];

    for (let i = 0; i < count; i++) {
      const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
      colors.push(randomColor);
    }

    return(colors);
  }
}
