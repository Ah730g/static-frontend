import { apartments } from './apartments';
import { users } from './users';

export const mockContracts = [
  {
    id: 1,
    user_id: 2,
    post: apartments[0],
    rentalRequest: {
      id: 1,
      user: users[1],
      status: 'approved'
    },
    start_date: '2024-03-01',
    end_date: '2024-03-31',
    monthly_rent: 500,
    status: 'pending_signing',
    payment_confirmed_by_owner: true,
    owner_signature: null,
    renter_signature: null,
    owner_signed_at: null,
    renter_signed_at: null,
    cancelled_by_admin: false,
    terms: 'This is a standard rental agreement. The tenant agrees to pay rent on time and maintain the property in good condition.',
    payment: {
      id: 1,
      status: 'paid',
      amount: 500,
      payment_method: 'jeeb_wallet'
    },
    post: {
      ...apartments[0],
      user: {
        ...users[2],
        identityVerifications: [{
          id: 1,
          document_type: 'id_card',
          full_name: 'Fatima Hassan',
          document_number: '123456789',
          date_of_birth: '1990-05-15',
          place_of_birth: 'Sanaa',
          nationality: 'Yemeni',
          issue_date: '2015-01-01',
          expiry_date: '2025-01-01',
          address: '123 Main Street, Sanaa',
          document_front_url: 'https://via.placeholder.com/400x300?text=ID+Front',
          document_back_url: 'https://via.placeholder.com/400x300?text=ID+Back'
        }]
      }
    },
    user: {
      ...users[1],
      identityVerifications: [{
        id: 2,
        document_type: 'passport',
        full_name: 'Ahmed Ali',
        document_number: 'P987654321',
        date_of_birth: '1988-03-20',
        place_of_birth: 'Aden',
        nationality: 'Yemeni',
        issue_date: '2020-01-01',
        expiry_date: '2030-01-01',
        address: '456 Park Avenue, Aden',
        document_front_url: 'https://via.placeholder.com/400x300?text=Passport+Front',
        document_back_url: null
      }]
    }
  },
  {
    id: 2,
    user_id: 3,
    post: apartments[1],
    rentalRequest: {
      id: 2,
      user: users[3],
      status: 'approved'
    },
    start_date: '2024-04-01',
    end_date: '2024-04-30',
    monthly_rent: 1200,
    status: 'active',
    payment_confirmed_by_owner: true,
    owner_signature: 'Mohammed Saleh',
    renter_signature: 'Sara Ahmed',
    owner_signed_at: '2024-02-25T10:00:00Z',
    renter_signed_at: '2024-02-25T11:00:00Z',
    cancelled_by_admin: false,
    terms: 'This is a standard rental agreement. The tenant agrees to pay rent on time and maintain the property in good condition.',
    payment: {
      id: 2,
      status: 'paid',
      amount: 1200,
      payment_method: 'kareemi_bank'
    },
    post: {
      ...apartments[1],
      user: {
        ...users[3],
        identityVerifications: [{
          id: 3,
          document_type: 'id_card',
          full_name: 'Mohammed Saleh',
          document_number: '456789123',
          date_of_birth: '1985-08-10',
          place_of_birth: 'Taiz',
          nationality: 'Yemeni',
          issue_date: '2018-01-01',
          expiry_date: '2028-01-01',
          address: '789 Beach Road, Hodeidah',
          document_front_url: 'https://via.placeholder.com/400x300?text=ID+Front',
          document_back_url: 'https://via.placeholder.com/400x300?text=ID+Back'
        }]
      }
    },
    user: {
      ...users[3],
      identityVerifications: [{
        id: 4,
        document_type: 'id_card',
        full_name: 'Sara Ahmed',
        document_number: '789123456',
        date_of_birth: '1992-12-05',
        place_of_birth: 'Sanaa',
        nationality: 'Yemeni',
        issue_date: '2019-01-01',
        expiry_date: '2029-01-01',
        address: '321 Oak Street, Sanaa',
        document_front_url: 'https://via.placeholder.com/400x300?text=ID+Front',
        document_back_url: 'https://via.placeholder.com/400x300?text=ID+Back'
      }]
    }
  }
];
