import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useUserContext } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';
import EstateCard from '../components/EstateCard';
import { rentalRequests, apartments } from '../mock';

function Payment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useUserContext();
  const { t, language } = useLanguage();
  const [requestId, setRequestId] = useState(null);
  const [bookingRequest, setBookingRequest] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('');
  const [paymentDetails, setPaymentDetails] = useState({
    accountNumber: '',
    phoneNumber: '',
    otp: '',
  });
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const requestIdParam = searchParams.get('request_id');
    
    if (requestIdParam) {
      setRequestId(requestIdParam);
      // Find mock booking request
      const request = rentalRequests.find(r => r.id === parseInt(requestIdParam));
      if (request) {
        const fullRequest = {
          ...request,
          post: apartments.find(apt => apt.id === request.post?.id) || request.post
        };
        setBookingRequest(fullRequest);
      }
    } else {
      // Use default mock booking request when no request_id is provided
      const defaultRequest = rentalRequests.find(r => r.status === 'approved') || rentalRequests[1];
      if (defaultRequest) {
        const fullRequest = {
          ...defaultRequest,
          post: apartments.find(apt => apt.id === defaultRequest.post?.id) || defaultRequest.post || apartments[0]
        };
        setBookingRequest(fullRequest);
      } else {
        // Fallback: create a mock request from first apartment
        const mockRequest = {
          id: 999,
          user: user,
          post: apartments[0],
          requested_at: new Date().toISOString(),
          status: "approved",
          duration_type: "month",
          duration_multiplier: 1,
          total_price: apartments[0].Price || 500,
          message: "Mock booking request for payment demonstration"
        };
        setBookingRequest(mockRequest);
      }
    }
  }, [searchParams, user]);

  const handlePaymentMethodChange = (method) => {
    setSelectedPaymentMethod(method);
    setPaymentDetails({
      accountNumber: '',
      phoneNumber: '',
      otp: '',
    });
  };

  const handleInputChange = (e) => {
    setPaymentDetails({
      ...paymentDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedPaymentMethod) {
      alert(t('payment.selectMethod') || 'Please select a payment method');
      return;
    }

    if ((selectedPaymentMethod === 'kareemi_bank' || selectedPaymentMethod === 'kak_bank' || selectedPaymentMethod === 'yemen_kuwait_bank') && !paymentDetails.accountNumber) {
      alert(t('payment.enterAccountNumber') || 'Please enter account number');
      return;
    }

    if ((selectedPaymentMethod === 'jeeb_wallet' || selectedPaymentMethod === 'one_cash') && !paymentDetails.phoneNumber) {
      alert(t('payment.enterPhoneNumber') || 'Please enter phone number');
      return;
    }

    const confirmed = window.confirm(t('payment.confirmMessage') || `Are you sure you want to pay $${bookingRequest?.post?.Price}?`);

    if (!confirmed) return;

    setProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      alert(t('payment.success') || 'Payment successful! Contract has been created.');
      navigate('/booking-requests');
    }, 2000);
  };

  if (!user) {
    return (
      <div className="px-5 mx-auto max-w-[1366px] py-8 text-center">
        <p className="text-gray-600 dark:text-gray-300">{t('payment.loginRequired') || 'Please login to make payment'}</p>
      </div>
    );
  }

  if (!bookingRequest) {
    return (
      <div className="px-5 mx-auto max-w-[1366px] py-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-300 mx-auto"></div>
      </div>
    );
  }

  const paymentMethods = [
    { id: 'jeeb_wallet', name: t('payment.methods.jeeb_wallet') || 'Jeeb Wallet', icon: '💳' },
    { id: 'kareemi_bank', name: t('payment.methods.kareemi_bank') || 'Kareemi Bank', icon: '🏦' },
    { id: 'kak_bank', name: t('payment.methods.kak_bank') || 'KAK Bank', icon: '🏦' },
    { id: 'one_cash', name: t('payment.methods.one_cash') || 'One Cash', icon: '💳' },
    { id: 'yemen_kuwait_bank', name: t('payment.methods.yemen_kuwait_bank') || 'Yemen Kuwait Bank', icon: '🏦' },
  ];

  return (
    <div className={`px-5 mx-auto max-w-[1366px] py-8 dark:bg-gray-900 ${
      language === 'ar' ? 'lg:pl-10' : 'lg:pr-10'
    }`}>
      <h1 className="text-3xl font-bold text-[#444] dark:text-white mb-8">
        {t('payment.payment') || 'Payment'}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Apartment Details */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-semibold text-[#444] dark:text-white mb-4">
            {t('payment.apartmentDetails') || 'Apartment Details'}
          </h2>
          <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md p-6 mb-6">
            <EstateCard estate={bookingRequest.post} showSaveButton={false} />
          </div>

          <div className="bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-300 dark:border-yellow-700 rounded-md p-4">
            <p className="text-lg font-semibold text-[#444] dark:text-white">
              {t('payment.totalAmount') || 'Total Amount'}: <span className="text-2xl">${bookingRequest.post.Price}</span>
            </p>
          </div>
        </div>

        {/* Payment Form */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md p-6">
          <h2 className="text-xl font-semibold text-[#444] dark:text-white mb-6">
            {t('payment.selectPaymentMethod') || 'Select Payment Method'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Payment Methods */}
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={`flex items-center gap-3 p-4 border-2 rounded-md cursor-pointer transition ${
                    selectedPaymentMethod === method.id
                      ? 'border-yellow-300 bg-yellow-50 dark:bg-yellow-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.id}
                    checked={selectedPaymentMethod === method.id}
                    onChange={() => handlePaymentMethodChange(method.id)}
                    className="w-4 h-4 text-yellow-300"
                  />
                  <span className="text-2xl">{method.icon}</span>
                  <span className="font-semibold text-[#444] dark:text-white">{method.name}</span>
                </label>
              ))}
            </div>

            {/* Payment Details */}
            {selectedPaymentMethod && (
              <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                {(selectedPaymentMethod === 'kareemi_bank' || 
                  selectedPaymentMethod === 'kak_bank' || 
                  selectedPaymentMethod === 'yemen_kuwait_bank') && (
                  <div>
                    <label className="block text-sm font-semibold text-[#444] dark:text-white mb-2">
                      {t('payment.accountNumber') || 'Account Number'}
                    </label>
                    <input
                      type="text"
                      name="accountNumber"
                      value={paymentDetails.accountNumber}
                      onChange={handleInputChange}
                      placeholder={t('payment.enterAccountNumber') || 'Enter account number'}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-300 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                      required
                    />
                  </div>
                )}

                {(selectedPaymentMethod === 'jeeb_wallet' || selectedPaymentMethod === 'one_cash') && (
                  <div>
                    <label className="block text-sm font-semibold text-[#444] dark:text-white mb-2">
                      {t('payment.phoneNumber') || 'Phone Number'}
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={paymentDetails.phoneNumber}
                      onChange={handleInputChange}
                      placeholder={t('payment.enterPhoneNumber') || 'Enter phone number'}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-300 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                      required
                    />
                  </div>
                )}

                {selectedPaymentMethod && (
                  <div>
                    <label className="block text-sm font-semibold text-[#444] dark:text-white mb-2">
                      {t('payment.otp') || 'OTP (Optional)'}
                    </label>
                    <input
                      type="text"
                      name="otp"
                      value={paymentDetails.otp}
                      onChange={handleInputChange}
                      placeholder={t('payment.enterOtp') || 'Enter OTP if required'}
                      className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-300 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                    />
                  </div>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={processing || !selectedPaymentMethod}
              className="w-full bg-yellow-300 hover:bg-yellow-400 text-[#444] font-semibold py-3 px-6 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {processing 
                ? (t('payment.processing') || 'Processing...') 
                : (t('payment.payNow') || `Pay $${bookingRequest.post.Price}`)}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Payment;
