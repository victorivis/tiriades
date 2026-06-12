export interface Milestone {
  id: string;
  date?: string;
  dateTime?: string;
  training?: string[];
  medication?: string[];
  competitiveProgramming?: number;
  hobbies?: string[];
  activities?: string[];
}

export interface CreateMilestoneRequest {
  training: string[];
  medication: string[];
  competitiveProgramming: number;
  hobbies: string[];
  activities: string[];
  dateTime?: string;
}

export interface UpdateMilestoneRequest extends CreateMilestoneRequest {}
