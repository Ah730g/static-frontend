export const users = [
  {
    id: 1,
    name: "Ahmed Ali",
    email: "ahmed@example.com",
    role: "admin",
    status: "active",
    avatar: "https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    identity_status: "approved",
    reputation: {
      average_rating: 4.8,
      total_reviews: 25
    }
  },
  {
    id: 2,
    name: "Fatima Hassan",
    email: "fatima@example.com",
    role: "user",
    status: "active",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    identity_status: "approved",
    reputation: {
      average_rating: 4.5,
      total_reviews: 12
    }
  },
  {
    id: 3,
    name: "Mohammed Saleh",
    email: "mohammed@example.com",
    role: "user",
    status: "active",
    avatar: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    identity_status: "pending",
    reputation: {
      average_rating: 4.2,
      total_reviews: 8
    }
  },
  {
    id: 4,
    name: "Sara Ahmed",
    email: "sara@example.com",
    role: "user",
    status: "active",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    identity_status: "approved",
    reputation: {
      average_rating: 4.9,
      total_reviews: 30
    }
  },
  {
    id: 5,
    name: "Omar Khaled",
    email: "omar@example.com",
    role: "user",
    status: "disabled",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    identity_status: "approved",
    reputation: {
      average_rating: 3.8,
      total_reviews: 5
    }
  },
  {
    id: 6,
    name: "Layla Mansour",
    email: "layla@example.com",
    role: "user",
    status: "active",
    avatar: "https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    identity_status: "approved",
    reputation: {
      average_rating: 4.7,
      total_reviews: 18
    }
  }
];

// Mock current user (simulating logged-in state)
// Set identity_status to 'none' to show the verification form (pre-approval state)
export const mockCurrentUser = {
  ...users[0],
  identity_status: 'none' // Changed to 'none' to show the submission form
};
