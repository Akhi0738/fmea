import { Component, ElementRef, EventEmitter, OnInit, Output, ViewChild, input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfirmationService, MessageService, SelectItem } from 'primeng/api';
import { ItemService } from '../item.service';
import { Item } from '../models/item';

@Component({
  selector: 'app-table-view',
  templateUrl: './table-view.component.html',
  styleUrl: './table-view.component.css'
})
export class TableViewComponent implements OnInit{

  items: Item[] = [];
  selectedItem: Item = this.emptyItem()!;
  newItem: boolean = false;
  displayDialog: boolean = false;
  form !: FormGroup;
  categoryOptions: SelectItem[];
  selectedFile: File | null = null;
  columns: string[] = [];
  importedItems: Item[] = [];
  newColumnName: string = "";
  newOption: string = "";

  @Output() optionAdded: EventEmitter<SelectItem> = new EventEmitter(); 

  @ViewChild('fileInput', { static: false }) fileInput: ElementRef | undefined;
  
  constructor(private itemService: ItemService, private fb: FormBuilder, private messageService: MessageService,private confirmationService: ConfirmationService) {
    
    this.categoryOptions = [
      { label: 'IT', value: 'IT' },
      { label: 'STA', value: 'STA' },
      { label: 'Architecture', value: 'Architecture' },
      { label: 'Synthesis', value: 'Synthesis' },
      { label: 'Packaging', value: 'Packaging' },
      { label: 'Vendor', value: 'Vendor' },
      { label: 'Third party IP', value: 'Third party IP' },
      { label: 'Flow', value: 'Flow' },
      { label: 'Physical Design PNR', value: 'Physical Design PNR' },
      { label: 'RTL', value: 'RTL' },
      { label: 'Physical Verification PV', value: 'Physical Verification PV' },
      { label: 'Foundry', value: 'Foundry' },
      { label: 'DFT', value: 'DFT' },
    ];
  }

  ngOnInit() {
    this.form = this.fb.group({
      cost_component: ['', Validators.required],
      potential_failure_mode: [''],
      potential_failure_causes: [''],
      failure_effect: [''],
      category: ['', Validators.required],
      remarks: [''],
      tool: [''],
      current_controls: [''],
      risk_priority_number: ['', Validators.required],
      severity: ['', [Validators.required, Validators.min(0), Validators.max(10)]],
      occurrence_score: ['', [Validators.required, Validators.min(0)]],
      detection_score: ['', [Validators.required, Validators.min(0)]],
      detection_parameter1: [''],
    }, { validators: this.rpnRootCauseValidator() });

    // Track original values
    this.originalValues = {
      severity: null,
      occurrence_score: null,
      detection_score: null,
      risk_priority_number: null
    };

    // Subscribe to score changes that affect RPN
    ['severity', 'occurrence_score', 'detection_score'].forEach(scoreField => {
      this.form.get(scoreField)?.valueChanges.subscribe(() => {
        // Calculate new RPN
        this.calculateRPN();
        
        // Mark that scores were changed
        this.scoresChanged = true;
        
        // Clear and require specific root cause whenever any score changes
        this.form.get('remarks')?.setValue('');
        this.form.get('remarks')?.setErrors({ rootCauseRequired: true });
        this.form.setErrors({ scoresChanged: true });
      });
    });

    // Subscribe to specific root cause changes
    this.form.get('remarks')?.valueChanges.subscribe(value => {
      if (value && this.scoresChanged) {
        // If specific root cause is provided and scores were changed, clear the errors
        this.form.get('remarks')?.setErrors(null);
        this.form.setErrors(null);
      }
    });

    this.loadItems();
  }

  loadItems() {
    this.itemService.getItems().subscribe(data => {
      this.items = data;
    });
  }

  emptyItem(): Item {
    return {
      cost_component: '',
      potential_failure_mode: '',
      potential_failure_causes: '',
      failure_effect: '',
      category: '',
      remarks: '',
      tool: '',
      current_controls: '',
      risk_priority_number: 0,
      severity: 0,
      occurrence_score: 0,
      detection_score: 0,
      detection_parameter1: ''
    };
  }

  showDialog() {
    this.newItem = true;
    this.selectedItem = this.emptyItem();
    this.resetFormAndRefresh();
    this.displayDialog = true;
  }

  submitForm() {
    if (this.form.valid) {
      // Calculate RPN before submission
      const rpnValue = this.calculateRPNValue();
      
      // Prepare form data with correct types
      const formData = {
        cost_component: this.form.get('cost_component')?.value || '',
        potential_failure_mode: this.form.get('potential_failure_mode')?.value || '',
        potential_failure_causes: this.form.get('potential_failure_causes')?.value || '',
        failure_effect: this.form.get('failure_effect')?.value || '',
        category: this.form.get('category')?.value || '',
        remarks: this.form.get('remarks')?.value || '',
        tool: this.form.get('tool')?.value || '',
        current_controls: this.form.get('current_controls')?.value || '',
        risk_priority_number: rpnValue,
        severity: Number(this.form.get('severity')?.value) || 0,
        occurrence_score: Number(this.form.get('occurrence_score')?.value) || 0,
        detection_score: Number(this.form.get('detection_score')?.value) || 0,
        detection_parameter1: this.form.get('detection_parameter1')?.value || ''
      };

      if (this.newItem) {
        console.log('Submitting new item:', formData);
        this.itemService.addItem(formData).subscribe({
          next: (item) => {
            console.log('Successfully created item:', item);
            this.items.push(item);
            this.displayDialog = false;
            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Created New Failure Mode' });
            this.resetFormAndRefresh();
          },
          error: (error) => {
            console.error('Error creating item:', error);
            this.messageService.add({ 
              severity: 'error', 
              summary: 'Error', 
              detail: 'Failed to create new failure mode. Please ensure the backend server is running.' 
            });
          }
        });
      } else {
        console.log('Updating item:', formData);
        this.itemService.updateItem(this.selectedItem.id!, formData).subscribe({
          next: (item) => {
            console.log('Successfully updated item:', item);
            this.items[this.findSelectedItemIndex()] = item;
            this.displayDialog = false;
            this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Updated Failure Mode' });
            this.resetFormAndRefresh();
          },
          error: (error) => {
            console.error('Error updating item:', error);
            this.messageService.add({ 
              severity: 'error', 
              summary: 'Error', 
              detail: 'Failed to update failure mode. Please ensure the backend server is running.' 
            });
          }
        });
      }
    } else {
      const invalidFields = Object.keys(this.form.controls)
        .filter(key => this.form.get(key)?.invalid)
        .join(', ');
      console.log('Form is invalid. Invalid fields:', invalidFields);
      this.messageService.add({ 
        severity: 'error', 
        summary: 'Validation Error', 
        detail: 'Please fill in all required fields correctly.' 
      });
    }
  }

  resetFormAndRefresh() {
    // Reset form state
    this.form.reset();
    this.form.markAsPristine();
    this.form.markAsUntouched();
    
    // Reset all individual controls
    Object.keys(this.form.controls).forEach(key => {
      const control = this.form.get(key);
      if (control) {
        control.markAsPristine();
        control.markAsUntouched();
        control.setErrors(null);
      }
    });

    // Reset other state
    this.scoresChanged = false;
    this.newItem = true;
    this.selectedItem = this.emptyItem();

    // Refresh data
    this.loadItems();
  }

  findSelectedItemIndex(): number {
    return this.items.indexOf(this.selectedItem);
  }
  getControls(keys: string[]) {
    return keys.map(key => ({ key, control: this.form.get(key) }));
  }

  onRowSelect(event: any) {
    this.newItem = false;
    this.selectedItem = {...event.data};
    this.form.patchValue({...event.data});
    
    // Reset scores changed flag
    this.scoresChanged = false;
    
    // Store original values when row is selected
    this.originalValues = {
      severity: event.data.severity,
      occurrence_score: event.data.occurrence_score,
      detection_score: event.data.detection_score,
      risk_priority_number: event.data.risk_priority_number
    };
    
    this.displayDialog = true;
  }


  calculateRPNValue(): number {
    const severity = this.form.get('severity')?.value || 0;
    const occurrence = this.form.get('occurrence_score')?.value || 0;
    const detection = this.form.get('detection_score')?.value || 0;
    return severity * occurrence * detection;
  }

  calculateRPN(): void {
    const rpnValue = this.calculateRPNValue();
    this.form.patchValue({ risk_priority_number: rpnValue }, { emitEvent: false });
  }

  clearForm() {
    this.resetFormAndRefresh();
  }

    
  // delete(deleteItem:Item) {
  //   this.confirmationService.confirm({
  //     message: 'Are you sure that you want to proceed?',
  //     accept: () => {
  //        this.itemService.deleteItem(deleteItem.id!).subscribe(() => {
  //         this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Successfully Deleted' });
  //           this.loadItems();
  //         });
  //       console.log('Confirmation accepted.');
  //     },
  //     reject: () => {
  //       console.log('Confirmation rejected.');
  //     }
  //   }); 
  // }

  downloadCSV() {
    console.log(this.items)
    const headers = (Object.keys(this.emptyItem()) as Array<keyof Item>).filter(col => col !== 'id');
    const rows = this.items.map(item => {
      const { id, ...exportItem } = item; // Destructure id from item
      return exportItem;
    });
    
    // const csvData = [headers.join(','), rows].join('\n');
    const csvContent =
      headers.join(',') + '\n' +
      rows.map((item: Item) =>
        headers.map((header: keyof Item) => item[header]).join(',')
      ).join('\n');


    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', 'FMEA_Diagnostics_Report.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  importCSV(){
    if (this.selectedFile) {
      try{
      const reader = new FileReader();
      reader.readAsText(this.selectedFile);

      reader.onload = () => {
        const csvData = reader.result as string;
        const rows = csvData.split('\n').map(row => row.trim()).filter(row => row.length > 0);
        this.columns = rows[0].split(',');
        // console.log(csvData)
        
        this.importedItems = rows.slice(1).map(row => {
          const values = row.split(',').map(val => val.trim());
          const item: Partial<Item> = {};

          this.columns.forEach((col, index) => {
            // Check if the property exists in Item
            if (col!== 'id') {
              item[col as keyof Item] = this.convertToType(values[index], col);
            }
          });
          console.log(item as Item)
            this.itemService.addItem(item as Item).subscribe(item => {
              this.items.push(item);
            });

          return item as Item; 
        });
        this.loadItems();
      
      
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'CSV file successfully imported' });
      };

      

      reader.onerror = () => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Unable to read the file' });
      };
    }catch(e){
      console.log(e)
    }
    }
  }
  convertToType(value: string, columnName: string): any {
    switch (columnName) {
      case 'risk_priority_number':
      case 'severity':
      case 'occurrence_score':
      case 'detection_score':
        return parseFloat(value);
      default:
        return value;
    }
  }
  onFileChange(event: any) {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      this.importCSV();
    }
  }

  openFileDialog() {
    this.fileInput?.nativeElement.click();
  }
  addColumn() {
    if (this.newColumnName) {
     console.log(this.newColumnName)
    }}

    addNewCategoryOption() {
      if (this.newOption && !this.categoryOptions.find(option => option.label === this.newOption)) {
        const newOptionObj: SelectItem = { label: this.newOption, value: this.newOption.toLowerCase().replace(/\s/g, '-') };
        this.categoryOptions.push(newOptionObj);
        this.optionAdded.emit(newOptionObj);
        this.newOption = ''; // Clear input field
      }
    }

  // Add custom validator function
  rpnRootCauseValidator() {
    return (formGroup: FormGroup) => {
      const rpn = formGroup.get('risk_priority_number')?.value;
      const rootCause = formGroup.get('remarks')?.value;
      const originalRpn = this.selectedItem?.risk_priority_number;
      
      // Only validate if RPN has changed from its original value
      if (rpn && rpn !== originalRpn && !rootCause) {
        formGroup.get('remarks')?.setErrors({ rootCauseRequired: true });
        return { rootCauseRequired: true };
      }
      
      formGroup.get('remarks')?.setErrors(null);
      return null;
    };
  }

  // Add property to track original values
  private originalValues: {
    severity: number | null;
    occurrence_score: number | null;
    detection_score: number | null;
    risk_priority_number: number | null;
  } = {
    severity: null,
    occurrence_score: null,
    detection_score: null,
    risk_priority_number: null
  };

  // Add property to track if scores were changed
  private scoresChanged: boolean = false;
}