import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TableModule } from 'primeng/table';
import { HttpClientModule } from '@angular/common/http';
import { HomeComponent } from './home/home.component';
import { TableViewComponent } from './table-view/table-view.component';
import { DialogModule } from 'primeng/dialog';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FieldsetModule } from 'primeng/fieldset';
import { FileUploadModule } from 'primeng/fileupload';
import { InputTextModule } from 'primeng/inputtext';
import { DropdownModule } from 'primeng/dropdown';
import { StyleClassModule } from 'primeng/styleclass';
import { ChartModule } from 'primeng/chart';
import { ChartsReportComponent } from './charts-report/charts-report.component';
import { PanelModule } from 'primeng/panel'; 
import { ConfirmationService, MessageService } from 'primeng/api';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { RPNDashboardComponent } from './charts-report/rpndashboard/rpndashboard.component';
import { CategoryDashboardComponent } from './charts-report/category-dashboard/category-dashboard.component';
import { FishboneComponent } from './fishbone/fishbone.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    TableViewComponent,
    ChartsReportComponent,
    RPNDashboardComponent,
    CategoryDashboardComponent,
    FishboneComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    BrowserModule,
    TableModule,
    HttpClientModule,
    FormsModule, 
    ReactiveFormsModule,
    // GridModule,
    DialogModule,
    FieldsetModule,
    InputTextModule,
    ButtonModule,
    FileUploadModule,
    DropdownModule,
    StyleClassModule,
    ChartModule,
    PanelModule,
    ConfirmDialogModule,
    ToastModule,

  ],
  providers: [ConfirmationService, MessageService],
  bootstrap: [AppComponent]
})
export class AppModule { }
