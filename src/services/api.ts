import { Advisor, AdvisorAvailability } from "@/types/advisor";

// const BASE_URL = "https://mp30dcc6efca114e1b21.free.beeceptor.com";

// Mock data based on the API response
const mockAdvisors: Advisor[] = [
  {
    id: 1,
    name: "Advisor Laura",
    profilePictureUrl: "https://si.keen.com/memberphotos/-5253289-1156765229Primary.jpg",
    price: "$4.99/min",
    "call-availability": 1,
    "chat-availability": 0,
  },
  {
    id: 2,
    name: "Miss Elisabeth",
    profilePictureUrl: "https://si.keen.com/memberphotos/-54149795-980884913Primary.jpg",
    price: "$7.99/min",
    "call-availability": 1,
    "chat-availability": 0,
  },
  {
    id: 3,
    name: "Advisor Jada",
    profilePictureUrl: "https://si.keen.com/memberphotos/-24651289-1547364832Primary.jpg",
    price: "$2.49/min",
    "call-availability": 1,
    "chat-availability": 0,
  },
  {
    id: 4,
    name: "RexFrederick",
    profilePictureUrl: "https://si.keen.com/memberphotos/-24651289-1547364832Primary.jpg",
    price: "$4.25/min",
    "call-availability": 1,
    "chat-availability": 1,
  },
];

export async function fetchAdvisors(): Promise<Advisor[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  return mockAdvisors;

  // Original API call (commented out due to rate limiting)
  // const response = await fetch(`${BASE_URL}/advisor-listings`);
  // if (!response.ok) {
  //   throw new Error(`Failed to fetch advisors: ${response.statusText}`);
  // }
  // const data: AdvisorsResponse = await response.json();
  // return data.data;
}

export async function fetchAdvisorAvailability(id: number): Promise<AdvisorAvailability> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 200));

  // Return mock availability (randomly toggle for demo purposes)
  const advisor = mockAdvisors.find((a) => a.id === id);
  return {
    id,
    "call-availability": advisor?.["call-availability"] ?? 0,
    "chat-availability": advisor?.["chat-availability"] ?? 0,
  };

  // Original API call (commented out due to rate limiting)
  // const response = await fetch(`${BASE_URL}/advisor-availability?id=${id}`);
  // if (!response.ok) {
  //   throw new Error(`Failed to fetch availability for advisor ${id}: ${response.statusText}`);
  // }
  // return response.json();
}
