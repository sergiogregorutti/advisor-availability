export interface Advisor {
  id: number;
  name: string;
  profilePictureUrl: string;
  price: string;
  "call-availability": 0 | 1;
  "chat-availability": 0 | 1;
}

export interface AdvisorAvailability {
  id: number;
  "call-availability": 0 | 1;
  "chat-availability": 0 | 1;
}

export interface AdvisorsResponse {
  data: Advisor[];
}
