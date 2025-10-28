export interface Item {
    id?: number;
    cost_component: string;
    potential_failure_mode: string;
    potential_failure_causes: string;
    failure_effect: string;
    category: string;
    remarks: string;
    tool: string;
    current_controls: string;
    risk_priority_number: number;
    severity: number;
    occurrence_score: number;
    detection_score: number;
    detection_parameter1: string;
  }