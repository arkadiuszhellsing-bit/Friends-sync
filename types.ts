export interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  photoURL?: string;
}

export interface Meeting {
  id: string;
  title: string;
  location: string;
  date: string; // ISO string
  description?: string;
  overallRating?: number; // 1-5
  venueRating?: number; // 1-5
  imageUrls: string[];
  creatorId: string;
  friendNames: string[];
  createdAt: string;
}

export interface Venue {
  id: string;
  name: string;
  totalRating: number;
  reviewCount: number;
  lastVisited: string;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}
