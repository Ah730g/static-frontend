import { users } from './users';
import { apartments } from './apartments';
import { bookings } from './bookings';

// Mock rental requests
export const rentalRequests = [
  {
    id: 1,
    user: users[1], // Fatima Hassan
    post: { ...apartments[0], user_id: apartments[0].user_id },
    requested_at: "2024-02-15T10:00:00Z",
    status: "pending",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 500,
    message: "I am very interested in this apartment. Please let me know if it's available for viewing next week."
  },
  {
    id: 16,
    user: users[2], // Mohammed Saleh
    post: { ...apartments[0], user_id: apartments[0].user_id },
    requested_at: "2024-03-28T11:00:00Z",
    status: "pending",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 500,
    message: "Looking for a place in the city center. This apartment seems perfect. Can we schedule a viewing?"
  },
  {
    id: 17,
    user: users[3], // Sara Ahmed
    post: { ...apartments[0], user_id: apartments[0].user_id },
    requested_at: "2024-03-29T15:30:00Z",
    status: "approved",
    duration_type: "month",
    duration_multiplier: 2,
    total_price: 1000,
    message: "I need a place for 2 months. This apartment looks great! Is it available?"
  },
  {
    id: 2,
    user: users[3], // Sara Ahmed
    post: { ...apartments[1], user_id: apartments[1].user_id },
    requested_at: "2024-02-20T14:30:00Z",
    status: "approved",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 1200,
    message: "This villa looks perfect for my family. Ready to proceed with the booking."
  },
  {
    id: 3,
    user: users[2], // Mohammed Saleh
    post: { ...apartments[2], user_id: apartments[2].user_id },
    requested_at: "2024-02-10T09:15:00Z",
    status: "rejected",
    duration_type: "week",
    duration_multiplier: 2,
    total_price: 160,
    message: "I'd like to rent this studio for two weeks. Is it possible to get a discount?"
  },
  {
    id: 4,
    user: users[5], // Omar Khaled
    post: { ...apartments[3], user_id: apartments[3].user_id },
    requested_at: "2024-03-01T11:15:00Z",
    status: "pending",
    duration_type: "year",
    duration_multiplier: 1,
    total_price: 8000,
    message: "Interested in a long-term rental for this family house. Looking for a stable place for my family."
  },
  {
    id: 5,
    user: users[1], // Fatima Hassan
    post: { ...apartments[4], user_id: apartments[4].user_id },
    requested_at: "2024-03-05T16:00:00Z",
    status: "pending",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 2000,
    message: "Looking for a luxury place downtown. This penthouse caught my eye."
  },
  {
    id: 6,
    user: users[4], // Sara Ahmed
    post: { ...apartments[5], user_id: apartments[5].user_id },
    requested_at: "2024-03-08T09:30:00Z",
    status: "approved",
    duration_type: "year",
    duration_multiplier: 1,
    total_price: 4800,
    message: "Perfect location near the university. Would like to rent for the academic year."
  },
  {
    id: 7,
    user: users[2], // Mohammed Saleh
    post: { ...apartments[6], user_id: apartments[6].user_id },
    requested_at: "2024-03-12T14:00:00Z",
    status: "pending",
    duration_type: "month",
    duration_multiplier: 3,
    total_price: 7500,
    message: "Interested in renting this luxury villa for 3 months. Please let me know availability."
  },
  {
    id: 8,
    user: users[5], // Omar Khaled
    post: { ...apartments[7], user_id: apartments[7].user_id },
    requested_at: "2024-03-15T10:45:00Z",
    status: "approved",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 350,
    message: "Great location downtown. Ready to move in immediately."
  },
  {
    id: 9,
    user: users[1], // Fatima Hassan
    post: { ...apartments[8], user_id: apartments[8].user_id },
    requested_at: "2024-03-18T13:20:00Z",
    status: "pending",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 900,
    message: "This townhouse looks perfect for my family. Can we schedule a viewing?"
  },
  {
    id: 18,
    user: users[4], // Layla Mansour
    post: { ...apartments[8], user_id: apartments[8].user_id },
    requested_at: "2024-03-30T10:15:00Z",
    status: "pending",
    duration_type: "year",
    duration_multiplier: 1,
    total_price: 10000,
    message: "Looking for a long-term rental. This townhouse seems ideal. What's the availability?"
  },
  {
    id: 19,
    user: users[5], // Omar Khaled
    post: { ...apartments[8], user_id: apartments[8].user_id },
    requested_at: "2024-03-31T14:45:00Z",
    status: "approved",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 900,
    message: "This townhouse looks great! I'm interested in renting it for my family."
  },
  {
    id: 10,
    user: users[3], // Sara Ahmed
    post: { ...apartments[9], user_id: apartments[9].user_id },
    requested_at: "2024-03-20T11:00:00Z",
    status: "approved",
    duration_type: "week",
    duration_multiplier: 2,
    total_price: 240,
    message: "Love the beachfront location! Would like to rent for 2 weeks during vacation."
  },
  {
    id: 11,
    user: users[4], // Layla Mansour
    post: { ...apartments[0], user_id: apartments[0].user_id },
    requested_at: "2024-03-22T15:30:00Z",
    status: "pending",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 500,
    message: "Interested in this apartment. Is it pet-friendly? I have a small dog."
  },
  {
    id: 13,
    user: users[2], // Mohammed Saleh
    post: { ...apartments[0], user_id: apartments[0].user_id },
    requested_at: "2024-03-25T10:20:00Z",
    status: "pending",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 500,
    message: "I'm looking for a place in the city center. This apartment seems perfect. Can we schedule a viewing?"
  },
  {
    id: 14,
    user: users[3], // Sara Ahmed
    post: { ...apartments[8], user_id: apartments[8].user_id },
    requested_at: "2024-03-26T14:15:00Z",
    status: "approved",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 900,
    message: "This townhouse looks great! I'm interested in renting it for my family."
  },
  {
    id: 15,
    user: users[5], // Omar Khaled
    post: { ...apartments[8], user_id: apartments[8].user_id },
    requested_at: "2024-03-27T09:45:00Z",
    status: "pending",
    duration_type: "year",
    duration_multiplier: 1,
    total_price: 10000,
    message: "Looking for a long-term rental. This townhouse seems ideal. What's the availability?"
  },
  {
    id: 12,
    user: users[2], // Mohammed Saleh
    post: { ...apartments[3], user_id: apartments[3].user_id },
    requested_at: "2024-03-25T09:15:00Z",
    status: "rejected",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 800,
    message: "Looking for a family house. Is parking available?"
  }
];

// Mock contracts
export const contracts = [
  {
    id: 1,
    user: users[1],
    post: apartments[0],
    start_date: "2024-03-01",
    end_date: "2024-03-31",
    status: "active",
    monthly_rent: 500
  },
  {
    id: 2,
    user: users[3],
    post: apartments[1],
    start_date: "2024-04-01",
    end_date: "2024-04-30",
    status: "active",
    monthly_rent: 1200
  },
  {
    id: 3,
    user: users[2],
    post: apartments[2],
    start_date: "2024-01-01",
    end_date: "2024-01-31",
    status: "expired",
    monthly_rent: 300
  }
];

// Mock reviews
export const reviews = [
  {
    id: 1,
    user: users[1],
    post: apartments[0],
    rating: 5,
    comment: "Excellent apartment! Very clean and well-maintained. The owner was very responsive.",
    created_at: "2024-02-01T10:00:00Z"
  },
  {
    id: 2,
    user: users[3],
    post: apartments[1],
    rating: 4,
    comment: "Great location and spacious. Would recommend to others.",
    created_at: "2024-02-05T14:30:00Z"
  },
  {
    id: 3,
    user: users[2],
    post: apartments[2],
    rating: 3,
    comment: "Decent place but could use some improvements.",
    created_at: "2024-02-10T09:15:00Z"
  }
];

// Mock identity verifications
export const identityVerifications = [
  {
    id: 1,
    user: users[2],
    status: "pending",
    document_type: "id_card",
    full_name: "Mohammed Saleh",
    document_number: "123456789",
    submitted_at: "2024-02-15T10:00:00Z"
  },
  {
    id: 2,
    user: users[3],
    status: "approved",
    document_type: "passport",
    full_name: "Sara Ahmed",
    document_number: "P987654321",
    submitted_at: "2024-01-20T14:30:00Z",
    approved_at: "2024-01-22T10:00:00Z"
  },
  {
    id: 3,
    user: users[1],
    status: "rejected",
    document_type: "id_card",
    full_name: "Fatima Hassan",
    document_number: "456789123",
    submitted_at: "2024-01-10T09:15:00Z",
    rejected_at: "2024-01-12T11:00:00Z",
    rejection_reason: "Document image is unclear"
  }
];

// Mock support tickets
export const supportTickets = [
  {
    id: 1,
    user: users[1],
    subject: "Payment issue",
    category: "payment",
    priority: "high",
    status: "open",
    created_at: "2024-02-20T10:00:00Z",
    messages_count: 3
  },
  {
    id: 2,
    user: users[2],
    subject: "Account verification",
    category: "technical",
    priority: "medium",
    status: "in_progress",
    created_at: "2024-02-18T14:30:00Z",
    messages_count: 5
  },
  {
    id: 3,
    user: users[3],
    subject: "Booking question",
    category: "booking",
    priority: "low",
    status: "resolved",
    created_at: "2024-02-15T09:15:00Z",
    messages_count: 2
  }
];

// Mock report data
export const reportData = {
  daily: {
    date: new Date().toISOString().split('T')[0],
    new_users: 5,
    new_apartments: 2,
    new_booking_requests: 3,
    signed_contracts: 1,
    payments_received: 500,
    total_revenue: 500,
    new_support_tickets: 2
  },
  weekly: {
    start_date: new Date().toISOString().split('T')[0],
    new_users: 25,
    new_apartments: 8,
    new_booking_requests: 15,
    signed_contracts: 5,
    payments_received: 2500,
    total_revenue: 2500,
    new_support_tickets: 10
  },
  monthly: {
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    new_users: 100,
    new_apartments: 30,
    new_booking_requests: 60,
    signed_contracts: 20,
    payments_received: 10000,
    total_revenue: 10000,
    new_support_tickets: 40
  },
  yearly: {
    year: new Date().getFullYear(),
    new_users: 1200,
    new_apartments: 350,
    new_booking_requests: 700,
    signed_contracts: 250,
    payments_received: 125000,
    total_revenue: 125000,
    new_support_tickets: 500
  }
};
