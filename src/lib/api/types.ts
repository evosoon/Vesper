// ===== Unified API Response =====

export interface ApiResponse<T = unknown> {
  code: number;
  msg: string;
  data: T;
}

// ===== Auth =====

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface GoogleLoginRequest {
  credential: string;
}

export interface AuthResponse {
  token: string;
  userId: number;
  username: string;
  role: 'admin' | 'mod' | 'user';
}

// ===== Resource =====

export type CategoryType = 'tool' | 'repo' | 'skill' | 'tutorial' | 'paper';
export type ResourceStatus = 'live' | 'pending' | 'off' | 'draft';
export type SortType = 'featured' | 'latest' | 'hot';

export interface ResourceVO {
  id: number;
  title: string;
  url: string;
  description: string;
  /** 用户提交时的推荐理由（精选卡片展示；后端未返回时可空） */
  reason?: string;
  category: CategoryType;
  iconUrl?: string;
  upvoteCount: number;
  commentCount: number;
  isFeatured: boolean;
  status: ResourceStatus;
  tags: string[];
  submitterName: string;
  createdAt: string;
  voted: boolean;
}

export interface ResourceListParams {
  category?: CategoryType;
  sort?: SortType;
  keyword?: string;
  page?: number;
  size?: number;
}

export interface PaginatedList<T> {
  total: number;
  page: number;
  size: number;
  list: T[];
}

export interface HotResourceVO {
  id: number;
  title: string;
  url: string;
  description: string;
  iconUrl?: string;
  upvoteCount: number;
}

/** 首页侧栏：按已上架资源数统计的贡献者排行 */
export interface ContributorRankItem {
  username: string;
  resourceCount: number;
}

// ===== Vote =====

export interface VoteRequest {
  resourceId: number;
}

export interface VoteResponse {
  voted: boolean;
  upvoteCount: number;
}

// ===== Comment =====

export interface CreateCommentRequest {
  resourceId: number;
  content: string;
}

export interface CommentVO {
  id: number;
  resourceId?: number;
  username: string;
  content: string;
  createdAt: string;
}

export interface CommentListParams {
  resourceId: number;
  page?: number;
  size?: number;
}

// ===== Submission =====

export interface CreateSubmissionRequest {
  title: string;
  url: string;
  description?: string;
  reason: string;
  tags?: string;
}

export interface SubmissionResponse {
  submissionId: number;
  status: 'pending';
}

// ===== Chat =====

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatRequest {
  message: string;
  history?: ChatMessage[];
}

// ===== Admin Dashboard =====

export interface DashboardStats {
  totalResources: number;
  totalUsers: number;
  totalVotes: number;
  pendingSubmissions: number;
}

// ===== Admin Resource =====

export interface AdminResourceVO {
  id: number;
  title: string;
  url: string;
  category: CategoryType;
  status: ResourceStatus;
  upvoteCount: number;
  createdAt: string;
}

export interface AdminResourceListParams {
  keyword?: string;
  status?: ResourceStatus;
  page?: number;
  size?: number;
}

export interface CreateResourceRequest {
  title: string;
  url: string;
  description: string;
  category: CategoryType;
  iconUrl?: string;
  tags: string[];
  isFeatured: boolean;
  status: ResourceStatus;
}

export interface UpdateResourceRequest {
  id: number;
  title?: string;
  url?: string;
  description?: string;
  category?: CategoryType;
  iconUrl?: string;
  tags?: string[];
  isFeatured?: boolean;
  status?: ResourceStatus;
}

// ===== Admin Submission =====

export interface AdminSubmissionVO {
  id: number;
  title: string;
  url: string;
  description?: string;
  reason: string;
  tagsRaw: string;
  submitterName: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}

export interface ReviewSubmissionRequest {
  submissionId: number;
  action: 'approve' | 'reject';
  category?: CategoryType;
  isFeatured?: boolean;
}

export interface ReviewSubmissionResponse {
  action: 'approve' | 'reject';
  resourceId?: number;
}

// ===== Admin User =====

export interface AdminUserVO {
  id: number;
  username: string;
  email: string;
  role: 'admin' | 'mod' | 'user';
  status: number;
  submitCount: number;
  createdAt: string;
}

export interface AdminUserListParams {
  keyword?: string;
  page?: number;
  size?: number;
}

export interface UpdateUserRequest {
  userId: number;
  role?: 'admin' | 'mod' | 'user';
  status?: number;
}

export interface AppointUserRequest {
  userId: number;
  role: 'admin' | 'mod' | 'user';
}

// ===== Admin Settings =====

export interface SiteSettings {
  siteName: string;
  siteDesc: string;
  allowRegister: boolean;
  allowSubmission: boolean;
  allowComment: boolean;
  enableChat: boolean;
  chatSystemPrompt: string;
}
