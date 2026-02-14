/**
 * TypeScript type definitions for Clockify API v1
 * Based on https://docs.developer.clockify.me/
 */

// ============================================================================
// Common Types
// ============================================================================

export interface TimeInterval {
  start: string; // ISO 8601
  end: string | null; // ISO 8601, null if timer is running
  duration?: string; // ISO 8601 duration format
}

export interface HourlyRate {
  amount: number;
  currency: string;
}

export interface Membership {
  userId: string;
  hourlyRate: HourlyRate | null;
  costRate: HourlyRate | null;
  targetId: string;
  membershipType: string;
  membershipStatus: string;
}

// ============================================================================
// Workspace
// ============================================================================

export interface Workspace {
  id: string;
  name: string;
  hourlyRate: HourlyRate;
  memberships: Membership[];
  workspaceSettings: WorkspaceSettings;
  imageUrl: string;
  featureSubscriptionType: string | null;
}

export interface WorkspaceSettings {
  timeRoundingInReports: boolean;
  onlyAdminsSeeBillableRates: boolean;
  onlyAdminsCreateProject: boolean;
  onlyAdminsSeeDashboard: boolean;
  defaultBillableProjects: boolean;
  lockTimeEntries: string | null;
  round: {
    round: string;
    minutes: string;
  };
  projectFavorites: boolean;
  canSeeTimeSheet: boolean;
  canSeeTracker: boolean;
  projectPickerSpecialFilter: boolean;
  forceProjects: boolean;
  forceTasks: boolean;
  forceTags: boolean;
  forceDescription: boolean;
  onlyAdminsSeeAllTimeEntries: boolean;
  onlyAdminsSeePublicProjectsEntries: boolean;
  trackTimeDownToSecond: boolean;
  projectGroupingLabel: string;
  adminOnlyPages: string[];
  automaticLock: Record<string, unknown> | null;
  onlyAdminsCreateTag: boolean;
  onlyAdminsCreateTask: boolean;
  timeTrackingMode: string;
  isProjectPublicByDefault: boolean;
}

// ============================================================================
// Client
// ============================================================================

export interface Client {
  id: string;
  name: string;
  workspaceId: string;
  archived: boolean;
  address?: string;
  note?: string;
}

export interface CreateClientRequest {
  name: string;
  address?: string;
  note?: string;
}

export interface UpdateClientRequest {
  name?: string;
  address?: string;
  note?: string;
  archived?: boolean;
}

// ============================================================================
// Project
// ============================================================================

export interface Project {
  id: string;
  name: string;
  clientId: string | null;
  clientName?: string;
  workspaceId: string;
  billable: boolean;
  memberships: Membership[];
  color: string;
  estimate: ProjectEstimate | null;
  archived: boolean;
  duration: string | null;
  costRate: HourlyRate | null;
  hourlyRate: HourlyRate | null;
  timeEstimate: ProjectTimeEstimate | null;
  budgetEstimate: ProjectBudgetEstimate | null;
  public: boolean;
  template: boolean;
  note: string;
}

export interface ProjectEstimate {
  estimate: string;
  type: "AUTO" | "MANUAL";
}

export interface ProjectTimeEstimate {
  estimate: number;
  type: "AUTO" | "MANUAL";
  resetOption: string | null;
  active: boolean;
}

export interface ProjectBudgetEstimate {
  estimate: number;
  type: "AUTO" | "MANUAL";
  resetOption: string | null;
  active: boolean;
}

export interface CreateProjectRequest {
  name: string;
  clientId?: string;
  isPublic?: boolean;
  estimate?: {
    estimate: string;
    type: "AUTO" | "MANUAL";
  };
  color?: string;
  billable?: boolean;
  note?: string;
}

export interface UpdateProjectRequest {
  name?: string;
  clientId?: string;
  isPublic?: boolean;
  estimate?: {
    estimate: string;
    type: "AUTO" | "MANUAL";
  };
  color?: string;
  billable?: boolean;
  archived?: boolean;
  note?: string;
}

// ============================================================================
// Task
// ============================================================================

export interface Task {
  id: string;
  name: string;
  projectId: string;
  assigneeIds: string[];
  assigneeId: string | null;
  userGroupIds: string[];
  estimate: string | null;
  status: "ACTIVE" | "DONE";
  duration: string | null;
  billable: boolean;
  hourlyRate: HourlyRate | null;
  costRate: HourlyRate | null;
}

export interface CreateTaskRequest {
  name: string;
  projectId: string;
  assigneeIds?: string[];
  estimate?: string;
  status?: "ACTIVE" | "DONE";
  billable?: boolean;
}

export interface UpdateTaskRequest {
  name?: string;
  assigneeIds?: string[];
  estimate?: string;
  status?: "ACTIVE" | "DONE";
  billable?: boolean;
}

// ============================================================================
// Tag
// ============================================================================

export interface Tag {
  id: string;
  name: string;
  workspaceId: string;
  archived: boolean;
}

export interface CreateTagRequest {
  name: string;
}

export interface UpdateTagRequest {
  name?: string;
  archived?: boolean;
}

// ============================================================================
// Time Entry
// ============================================================================

export interface TimeEntry {
  id: string;
  description: string;
  tagIds: string[];
  userId: string;
  billable: boolean;
  taskId: string | null;
  projectId: string | null;
  timeInterval: TimeInterval;
  workspaceId: string;
  hourlyRate: HourlyRate | null;
  costRate: HourlyRate | null;
  isLocked: boolean;
  customFieldValues: CustomFieldValue[];
  type: string;
  kioskId: string | null;
}

export interface CustomFieldValue {
  customFieldId: string;
  timeEntryId: string;
  value: string;
  name: string;
  type: string;
  status: string;
}

export interface CreateTimeEntryRequest {
  start: string; // ISO 8601
  end?: string; // ISO 8601, omit for running timer
  billable?: boolean;
  description?: string;
  projectId?: string;
  taskId?: string;
  tagIds?: string[];
}

export interface UpdateTimeEntryRequest {
  start?: string;
  end?: string;
  billable?: boolean;
  description?: string;
  projectId?: string;
  taskId?: string;
  tagIds?: string[];
}

// ============================================================================
// User
// ============================================================================

export interface User {
  id: string;
  email: string;
  name: string;
  memberships: Membership[];
  profilePicture: string;
  activeWorkspace: string;
  defaultWorkspace: string;
  settings: UserSettings;
  status: string;
}

export interface UserSettings {
  weekStart: string;
  timeZone: string;
  timeFormat: string;
  dateFormat: string;
  sendNewsletter: boolean;
  weeklyUpdates: boolean;
  longRunning: boolean;
  scheduledReports: boolean;
  approval: boolean;
  pto: boolean;
  alerts: boolean;
  reminders: boolean;
  timeTrackingManual: boolean;
  summaryReportSettings: Record<string, unknown>;
  isCompactViewOn: boolean;
  dashboardSelection: string;
  dashboardViewType: string;
  dashboardPinToTop: boolean;
  projectListCollapse: number;
  collapseAllProjectLists: boolean;
  groupSimilarEntriesDisabled: boolean;
  myStartOfDay: string;
  projectPickerTaskFilter: boolean;
  lang: string;
  multiFactorEnabled: boolean;
  theme: string;
}

// ============================================================================
// Summary Report
// ============================================================================

export interface SummaryReportRequest {
  dateRangeStart: string; // ISO 8601
  dateRangeEnd: string; // ISO 8601
  summaryFilter?: {
    groups?: string[];
  };
  users?: {
    ids: string[];
    contains: "CONTAINS" | "DOES_NOT_CONTAIN";
  };
  projects?: {
    ids: string[];
    contains: "CONTAINS" | "DOES_NOT_CONTAIN";
  };
}

export interface SummaryReportResponse {
  groupOne: ReportGroup[];
  totals: ReportTotals[];
}

export interface ReportGroup {
  duration: number;
  name: string;
  children?: ReportGroup[];
  _id?: string;
}

export interface ReportTotals {
  totalTime: number;
  totalBillableTime: number;
  entriesCount: number;
}

// ============================================================================
// Detailed Report
// ============================================================================

export interface DetailedReportRequest {
  dateRangeStart: string; // ISO 8601
  dateRangeEnd: string; // ISO 8601
  detailedFilter?: {
    page?: number;
    pageSize?: number;
    sortColumn?: string;
    sortOrder?: "ASCENDING" | "DESCENDING";
  };
  users?: {
    ids: string[];
    contains: "CONTAINS" | "DOES_NOT_CONTAIN";
  };
  projects?: {
    ids: string[];
    contains: "CONTAINS" | "DOES_NOT_CONTAIN";
  };
}

export interface DetailedReportResponse {
  timeentries: ReportTimeEntry[];
  totals: ReportTotals[];
}

export interface ReportTimeEntry {
  _id: string;
  description: string;
  userId: string;
  timeInterval: TimeInterval;
  projectId: string | null;
  taskId: string | null;
  billable: boolean;
}

// ============================================================================
// Weekly Report
// ============================================================================

export interface WeeklyReportRequest {
  dateRangeStart: string; // ISO 8601
  dateRangeEnd: string; // ISO 8601
  weeklyFilter?: {
    group: string;
    subgroup: string;
  };
  users?: {
    ids: string[];
    contains: "CONTAINS" | "DOES_NOT_CONTAIN";
  };
  projects?: {
    ids: string[];
    contains: "CONTAINS" | "DOES_NOT_CONTAIN";
  };
}

export interface WeeklyReportResponse {
  groupOne: ReportGroup[];
  totals: ReportTotals[];
}

// ============================================================================
// User Group
// ============================================================================

export interface UserGroup {
  id: string;
  name: string;
  workspaceId: string;
  userIds: string[];
}

export interface CreateUserGroupRequest {
  name: string;
}

export interface UpdateUserGroupRequest {
  name?: string;
}

// ============================================================================
// Shared Report
// ============================================================================

export interface SharedReport {
  id: string;
  name: string;
  workspaceId: string;
  reportType: string;
  filter: Record<string, unknown>;
  userId: string;
  isPublic: boolean;
}

export interface CreateSharedReportRequest {
  name: string;
  reportType: string;
  filter: Record<string, unknown>;
  isPublic?: boolean;
}

export interface UpdateSharedReportRequest {
  name?: string;
  filter?: Record<string, unknown>;
  isPublic?: boolean;
}

// ============================================================================
// Invoice
// ============================================================================

export interface Invoice {
  id: string;
  workspaceId: string;
  invoiceNumber: string;
  clientId: string;
  invoiceDate: string;
  dueDate: string;
  status: string;
  currency: string;
  totalAmount: number;
  note: string;
}

export interface CreateInvoiceRequest {
  clientId: string;
  invoiceNumber?: string;
  invoiceDate?: string;
  dueDate?: string;
  currency?: string;
  note?: string;
  items?: InvoiceItem[];
}

export interface UpdateInvoiceRequest {
  clientId?: string;
  invoiceNumber?: string;
  invoiceDate?: string;
  dueDate?: string;
  currency?: string;
  note?: string;
  status?: string;
  items?: InvoiceItem[];
}

export interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  projectId?: string;
}

// ============================================================================
// Expense
// ============================================================================

export interface Expense {
  id: string;
  workspaceId: string;
  userId: string;
  date: string;
  projectId: string | null;
  categoryId: string | null;
  amount: number;
  notes: string;
  billable: boolean;
  fileUrl: string | null;
}

export interface ExpenseCategory {
  id: string;
  name: string;
  workspaceId: string;
  hasUnitPrice: boolean;
  unitPrice: number;
  unit: string;
  archived: boolean;
  priceInCents: number;
}

export interface CreateExpenseRequest {
  date: string;
  projectId?: string;
  categoryId?: string;
  amount: number;
  notes?: string;
  billable?: boolean;
}

export interface UpdateExpenseRequest {
  date?: string;
  projectId?: string;
  categoryId?: string;
  amount?: number;
  notes?: string;
  billable?: boolean;
}

// ============================================================================
// Time Off
// ============================================================================

export interface TimeOffRequest {
  id: string;
  userId: string;
  workspaceId: string;
  policyId: string;
  status: string;
  startDate: string;
  endDate: string;
  note: string;
  balanceDiff: number;
}

export interface TimeOffPolicy {
  id: string;
  name: string;
  workspaceId: string;
  archived: boolean;
  timeUnit: string;
  negativeBallance: boolean;
}

export interface CreateTimeOffRequestBody {
  policyId: string;
  startDate: string;
  endDate: string;
  note?: string;
}

export interface UpdateTimeOffRequestBody {
  startDate?: string;
  endDate?: string;
  note?: string;
  status?: string;
}

// ============================================================================
// Approval
// ============================================================================

export interface ApprovalRequest {
  id: string;
  workspaceId: string;
  userId: string;
  status: string;
  dateRange: {
    start: string;
    end: string;
  };
}

export interface CreateApprovalRequestBody {
  dateRangeStart: string;
  dateRangeEnd: string;
}

export interface UpdateApprovalRequestBody {
  status: string;
}

// ============================================================================
// Scheduling (Assignments)
// ============================================================================

export interface Assignment {
  id: string;
  workspaceId: string;
  userId: string;
  projectId: string | null;
  taskId: string | null;
  startDate: string;
  endDate: string;
  hoursPerDay: number;
  note: string;
}

export interface CreateAssignmentRequest {
  userId: string;
  projectId?: string;
  taskId?: string;
  startDate: string;
  endDate: string;
  hoursPerDay?: number;
  note?: string;
}

export interface UpdateAssignmentRequest {
  projectId?: string;
  taskId?: string;
  startDate?: string;
  endDate?: string;
  hoursPerDay?: number;
  note?: string;
}

// ============================================================================
// Custom Field
// ============================================================================

export interface CustomField {
  id: string;
  workspaceId: string;
  name: string;
  description: string;
  type: string;
  status: string;
  allowedValues: string[];
  placeholder: string;
  required: boolean;
  onlyAdminCanEdit: boolean;
  projectDefaultValues: Record<string, string>;
}

export interface CreateCustomFieldRequest {
  name: string;
  type: string;
  description?: string;
  allowedValues?: string[];
  placeholder?: string;
  required?: boolean;
  onlyAdminCanEdit?: boolean;
}

export interface UpdateCustomFieldRequest {
  name?: string;
  description?: string;
  allowedValues?: string[];
  placeholder?: string;
  required?: boolean;
  onlyAdminCanEdit?: boolean;
  status?: string;
}

// ============================================================================
// Webhook
// ============================================================================

export interface Webhook {
  id: string;
  workspaceId: string;
  name: string;
  url: string;
  triggerSource: string[];
  enabled: boolean;
  authToken: string | null;
}

export interface CreateWebhookRequest {
  name: string;
  url: string;
  triggerSource: string[];
  enabled?: boolean;
  authToken?: string;
}

export interface UpdateWebhookRequest {
  name?: string;
  url?: string;
  triggerSource?: string[];
  enabled?: boolean;
  authToken?: string;
}
