import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useUserContext } from '../contexts/UserContext';
import { mockContracts } from '../mock/contracts';

const ContractSigning = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, language } = useLanguage();
  const { user } = useUserContext();
  
  const [signing, setSigning] = useState(false);
  const [signatureType, setSignatureType] = useState('typed');
  const [typedSignature, setTypedSignature] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [confirmingPayment, setConfirmingPayment] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Get mock contract
  const contract = mockContracts.find(c => c.id === parseInt(id));

  if (!contract) {
    return (
      <div className="min-h-screen bg-[#fcf5f3] dark:bg-gray-900 flex items-center justify-center">
        <p className="text-[#444] dark:text-white">{t('contract.notFound') || 'Contract not found'}</p>
      </div>
    );
  }

  const isOwner = contract.post?.user_id === user?.id;
  const isRenter = contract.user_id === user?.id;
  const canSign = contract.status === 'pending_signing' && contract.payment_confirmed_by_owner && ((isOwner && !contract.owner_signature) || (isRenter && !contract.renter_signature));
  const bothSigned = contract.owner_signature && contract.renter_signature;
  const canConfirmPayment = isOwner && contract.status === 'pending' && !contract.payment_confirmed_by_owner && contract.payment?.status === 'paid';

  const ownerIdentity = contract.post?.user?.identityVerifications?.[0];
  const renterIdentity = contract.user?.identityVerifications?.[0];

  const handleSign = async () => {
    if (!contract) return;

    let signature = '';
    
    if (signatureType === 'typed') {
      signature = typedSignature.trim();
      if (!signature) {
        alert(t('contract.typedSignatureRequired') || 'Please enter your name');
        return;
      }
    } else if (signatureType === 'otp') {
      signature = otpCode.trim();
      if (!signature || signature.length !== 6) {
        alert(t('contract.otpRequired') || 'Please enter a valid 6-digit OTP code');
        return;
      }
    }

    const confirmed = window.confirm(t('contract.confirmSignMessage') || 'Are you sure you want to sign this contract? This action cannot be undone.');

    if (!confirmed) return;

    setSigning(true);
    
    // Simulate API call
    setTimeout(() => {
      setSigning(false);
      alert(t('contract.signedSuccessfully') || 'Contract signed successfully');
      navigate('/booking-requests');
    }, 1000);
  };

  const handleConfirmPayment = async () => {
    if (!contract) return;

    const confirmed = window.confirm(t('contract.confirmPaymentMessage') || 'Are you sure you have received the payment?');

    if (!confirmed) return;

    setConfirmingPayment(true);
    
    // Simulate API call
    setTimeout(() => {
      setConfirmingPayment(false);
      alert(t('contract.paymentConfirmed') || 'Payment confirmed successfully');
      navigate('/booking-requests');
    }, 1000);
  };

  const handleDelete = async () => {
    if (!contract) return;

    const confirmed = window.confirm(t('contract.confirmDelete') || 'Are you sure you want to delete this contract?');

    if (!confirmed) return;

    setDeleting(true);
    
    // Simulate API call
    setTimeout(() => {
      setDeleting(false);
      alert(t('contract.deletedSuccessfully') || 'Contract deleted successfully');
      navigate('/booking-requests');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#fcf5f3] dark:bg-gray-900 py-8 px-5">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-[#444] dark:text-white">
              {t('contract.contractDetails') || 'Contract Details'}
            </h1>
            <button
              onClick={() => alert('PDF download (UI only)')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-md transition flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t('contract.downloadPdf') || 'Download PDF'}
            </button>
          </div>

          {/* Contract Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.apartment') || 'Apartment'}</p>
              <p className="font-semibold text-[#444] dark:text-white">{contract.post?.Title || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.monthlyRent') || 'Monthly Rent'}</p>
              <p className="font-semibold text-[#444] dark:text-white">${contract.monthly_rent || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.startDate') || 'Start Date'}</p>
              <p className="font-semibold text-[#444] dark:text-white">
                {contract.start_date ? new Date(contract.start_date).toLocaleDateString() : 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.endDate') || 'End Date'}</p>
              <p className="font-semibold text-[#444] dark:text-white">
                {contract.end_date ? new Date(contract.end_date).toLocaleDateString() : 'N/A'}
              </p>
            </div>
          </div>

          {/* Owner Information */}
          <div className="mb-6 border-t pt-6">
            <h2 className="text-xl font-bold text-[#444] dark:text-white mb-4">
              {t('contract.ownerInformation') || 'Owner Information'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.name') || 'Name'}</p>
                <p className="font-semibold text-[#444] dark:text-white">{contract.post?.user?.name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.email') || 'Email'}</p>
                <p className="font-semibold text-[#444] dark:text-white">{contract.post?.user?.email || 'N/A'}</p>
              </div>
            </div>

            {/* Owner Identity Information */}
            {ownerIdentity && (
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md mt-4">
                <h3 className="font-semibold text-[#444] dark:text-white mb-3">
                  {t('contract.identityInformation') || 'Identity Information'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.fullName') || 'Full Name'}</p>
                    <p className="font-semibold text-[#444] dark:text-white">{ownerIdentity.full_name || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.documentNumber') || 'Document Number'}</p>
                    <p className="font-semibold text-[#444] dark:text-white">{ownerIdentity.document_number || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.documentType') || 'Document Type'}</p>
                    <p className="font-semibold text-[#444] dark:text-white">
                      {ownerIdentity.document_type === 'id_card' ? (t('contract.idCard') || 'ID Card') : (t('contract.passport') || 'Passport')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.dateOfBirth') || 'Date of Birth'}</p>
                    <p className="font-semibold text-[#444] dark:text-white">
                      {ownerIdentity.date_of_birth ? new Date(ownerIdentity.date_of_birth).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Renter Information */}
          <div className="mb-6 border-t pt-6">
            <h2 className="text-xl font-bold text-[#444] dark:text-white mb-4">
              {t('contract.renterInformation') || 'Renter Information'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.name') || 'Name'}</p>
                <p className="font-semibold text-[#444] dark:text-white">{contract.user?.name || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.email') || 'Email'}</p>
                <p className="font-semibold text-[#444] dark:text-white">{contract.user?.email || 'N/A'}</p>
              </div>
            </div>

            {/* Renter Identity Information */}
            {renterIdentity && (
              <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-md mt-4">
                <h3 className="font-semibold text-[#444] dark:text-white mb-3">
                  {t('contract.identityInformation') || 'Identity Information'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.fullName') || 'Full Name'}</p>
                    <p className="font-semibold text-[#444] dark:text-white">{renterIdentity.full_name || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.documentNumber') || 'Document Number'}</p>
                    <p className="font-semibold text-[#444] dark:text-white">{renterIdentity.document_number || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.documentType') || 'Document Type'}</p>
                    <p className="font-semibold text-[#444] dark:text-white">
                      {renterIdentity.document_type === 'id_card' ? (t('contract.idCard') || 'ID Card') : (t('contract.passport') || 'Passport')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#888] dark:text-gray-400 mb-1">{t('contract.dateOfBirth') || 'Date of Birth'}</p>
                    <p className="font-semibold text-[#444] dark:text-white">
                      {renterIdentity.date_of_birth ? new Date(renterIdentity.date_of_birth).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Terms and Conditions */}
          {contract.terms && (
            <div className="mb-6 border-t pt-6">
              <p className="text-sm text-[#888] dark:text-gray-400 mb-2">{t('contract.terms') || 'Terms and Conditions'}</p>
              <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-md">
                <p className="text-[#444] dark:text-white whitespace-pre-wrap">{contract.terms}</p>
              </div>
            </div>
          )}

          {/* Signing Status */}
          <div className="mb-6 border-t pt-6">
            <p className="text-sm text-[#888] dark:text-gray-400 mb-2">{t('contract.signingStatus') || 'Signing Status'}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-md ${contract.owner_signature ? 'bg-green-100 dark:bg-green-900/30' : 'bg-gray-100 dark:bg-gray-700'}`}>
                <p className="font-semibold text-[#444] dark:text-white mb-1">{t('contract.ownerSignature') || 'Owner Signature'}</p>
                <p className="text-sm text-[#888] dark:text-gray-400">
                  {contract.owner_signature ? (t('contract.signed') || 'Signed') : (t('contract.notSigned') || 'Not Signed')}
                </p>
              </div>
              <div className={`p-4 rounded-md ${contract.renter_signature ? 'bg-green-100 dark:bg-green-900/30' : 'bg-gray-100 dark:bg-gray-700'}`}>
                <p className="font-semibold text-[#444] dark:text-white mb-1">{t('contract.renterSignature') || 'Renter Signature'}</p>
                <p className="text-sm text-[#888] dark:text-gray-400">
                  {contract.renter_signature ? (t('contract.signed') || 'Signed') : (t('contract.notSigned') || 'Not Signed')}
                </p>
              </div>
            </div>
          </div>

          {/* Contract Status */}
          <div className="mb-6 border-t pt-6">
            <p className="text-sm text-[#888] dark:text-gray-400 mb-2">{t('contract.status') || 'Status'}</p>
            <span className={`inline-block px-4 py-2 rounded-md font-semibold ${
              contract.status === 'active' ? 'bg-blue-200 text-blue-800' :
              contract.status === 'signed' ? 'bg-green-200 text-green-800' :
              contract.status === 'pending_signing' ? 'bg-yellow-200 text-yellow-800' :
              contract.status === 'pending' ? 'bg-orange-200 text-orange-800' :
              'bg-gray-200 text-gray-800'
            }`}>
              {t(`contract.statuses.${contract.status}`) || contract.status}
            </span>
          </div>

          {/* Signing Section */}
          {canSign && (
            <div className="border-t pt-6 mt-6">
              <h2 className="text-xl font-bold text-[#444] dark:text-white mb-4">
                {t('contract.signContract') || 'Sign Contract'}
              </h2>

              <div className="mb-4">
                <p className="text-sm text-[#888] dark:text-gray-400 mb-2">{t('contract.signatureType') || 'Signature Type'}</p>
                <div className="flex gap-4">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="typed"
                      checked={signatureType === 'typed'}
                      onChange={(e) => setSignatureType(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-[#444] dark:text-white">{t('contract.typedSignature') || 'Typed Signature'}</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      value="otp"
                      checked={signatureType === 'otp'}
                      onChange={(e) => setSignatureType(e.target.value)}
                      className="mr-2"
                    />
                    <span className="text-[#444] dark:text-white">{t('contract.otpSignature') || 'OTP Verification'}</span>
                  </label>
                </div>
              </div>

              {signatureType === 'typed' && (
                <div className="mb-4">
                  <p className="text-sm text-[#888] dark:text-gray-400 mb-2">{t('contract.enterYourName') || 'Enter your name'}</p>
                  <input
                    type="text"
                    value={typedSignature}
                    onChange={(e) => setTypedSignature(e.target.value)}
                    placeholder={t('contract.yourName') || 'Your name'}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-300 dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                </div>
              )}

              {signatureType === 'otp' && (
                <div className="mb-4">
                  <p className="text-sm text-[#888] dark:text-gray-400 mb-2">{t('contract.enterOTP') || 'Enter 6-digit OTP code'}</p>
                  <input
                    type="text"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="000000"
                    maxLength={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-300 text-center text-2xl tracking-widest dark:bg-gray-700 dark:text-white dark:border-gray-600"
                  />
                </div>
              )}

              <button
                onClick={handleSign}
                disabled={signing}
                className="w-full bg-yellow-300 text-[#444] font-semibold py-3 rounded-md hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {signing ? (t('contract.signing') || 'Signing...') : (t('contract.sign') || 'Sign Contract')}
              </button>
            </div>
          )}

          {/* Confirm Payment Section (Owner Only) */}
          {canConfirmPayment && (
            <div className="border-t pt-6 mt-6">
              <h2 className="text-xl font-bold text-[#444] dark:text-white mb-4">
                {t('contract.confirmPayment') || 'Confirm Payment Receipt'}
              </h2>
              <p className="text-sm text-[#888] dark:text-gray-400 mb-4">
                {t('contract.confirmPaymentDescription') || 'Please confirm that you have received the payment.'}
              </p>
              <button
                onClick={handleConfirmPayment}
                disabled={confirmingPayment}
                className="w-full bg-green-500 text-white font-semibold py-3 rounded-md hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {confirmingPayment ? (t('contract.confirming') || 'Confirming...') : (t('contract.confirmPayment') || 'Confirm Payment Receipt')}
              </button>
            </div>
          )}

          {/* Delete Contract Button */}
          {contract.status === 'cancelled' && (isOwner || isRenter) && (
            <div className="border-t pt-6 mt-6">
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="w-full bg-red-500 text-white font-semibold py-3 rounded-md hover:bg-red-600 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {deleting ? (t('contract.deleting') || 'Deleting...') : (t('contract.deleteContract') || 'Delete Contract')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContractSigning;
