export const bookings = [
  {
    id: 1,
    post_id: 1,
    user_id: 2,
    renter_id: 1,
    status: "approved",
    start_date: "2024-03-01",
    end_date: "2024-03-31",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 500,
    created_at: "2024-02-15T10:00:00Z"
  },
  {
    id: 2,
    post_id: 2,
    user_id: 3,
    renter_id: 4,
    status: "pending",
    start_date: "2024-04-01",
    end_date: "2024-04-30",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 1200,
    created_at: "2024-02-20T14:30:00Z"
  },
  {
    id: 3,
    post_id: 3,
    user_id: 4,
    renter_id: 2,
    status: "payment_received",
    start_date: "2024-03-15",
    end_date: "2024-04-14",
    duration_type: "month",
    duration_multiplier: 1,
    total_price: 300,
    created_at: "2024-02-10T09:15:00Z"
  }
];
