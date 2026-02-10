export const notifications = [
  {
    id: 1,
    type: 'booking_request',
    title: 'New Booking Request',
    message: 'You have received a new booking request for "Modern 2BR Apartment in City Center"',
    read: false,
    created_at: '2024-02-20T10:00:00Z',
    data: {
      title: 'Modern 2BR Apartment in City Center',
      name: 'Fatima Hassan'
    }
  },
  {
    id: 2,
    type: 'booking_approved',
    title: 'Booking Request Approved',
    message: 'Your booking request for "Spacious Villa in Aden" has been approved',
    read: false,
    created_at: '2024-02-19T14:30:00Z',
    data: {
      title: 'Spacious Villa in Aden'
    }
  },
  {
    id: 3,
    type: 'payment_received',
    title: 'Payment Received',
    message: 'Payment of $500 has been received for your booking',
    read: true,
    created_at: '2024-02-18T09:15:00Z',
    data: {
      amount: '$500',
      contract_id: 1
    }
  },
  {
    id: 4,
    type: 'contract_signed',
    title: 'Contract Signed',
    message: 'The contract for "Modern 2BR Apartment in City Center" has been signed',
    read: true,
    created_at: '2024-02-17T16:45:00Z',
    data: {
      title: 'Modern 2BR Apartment in City Center',
      contract_id: 1
    }
  }
];

export const unreadCount = 2;
