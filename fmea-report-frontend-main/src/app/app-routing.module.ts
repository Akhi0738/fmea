import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { TableViewComponent } from './table-view/table-view.component';
import { ChartsReportComponent } from './charts-report/charts-report.component';
import { RPNDashboardComponent } from './charts-report/rpndashboard/rpndashboard.component';
import { CategoryDashboardComponent } from './charts-report/category-dashboard/category-dashboard.component';
import { FishboneComponent } from './fishbone/fishbone.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'table', component: TableViewComponent },
  { path: 'dashboard', component: ChartsReportComponent },
  { path: 'rpndashboard', component: RPNDashboardComponent },
  { path: 'categorydashboard', component: CategoryDashboardComponent },
  { path: 'fishbone', component: FishboneComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
