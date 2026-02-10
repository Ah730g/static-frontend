import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserContext } from '../contexts/UserContext';
import { useLanguage } from '../contexts/LanguageContext';

function IdentityVerification() {
  const { user } = useUserContext();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    document_type: 'id_card',
    document_front_url: null,
    document_back_url: null,
    full_name: '',
    document_number: '',
    date_of_birth: '',
    place_of_birth: '',
    nationality: '',
    issue_date: '',
    expiry_date: '',
    address: '',
  });
  const [frontUploading, setFrontUploading] = useState(false);
  const [backUploading, setBackUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Mock verification status - simulate pending for demo
  const identityStatus = user?.identity_status || 'none';

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (field, file) => {
    if (file) {
      // In real app, this would upload to server
      // For static version, just simulate
      const mockUrl = URL.createObjectURL(file);
      setFormData((prev) => ({
        ...prev,
        [field]: mockUrl,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (frontUploading || backUploading) {
      alert('Please wait for documents to finish uploading.');
      return;
    }

    if (!formData.document_front_url) {
      alert('Please upload the front document first.');
      return;
    }

    setSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setSuccess(true);
      setTimeout(() => {
        navigate('/about');
      }, 2000);
    }, 1000);
  };

  const getStatusMessage = () => {
    if (!identityStatus || identityStatus === 'none') return null;

    switch (identityStatus) {
      case 'pending':
        return {
          title: 'Verification Under Review',
          message: 'Your identity documents have been submitted and are under review by our admin team. You will be notified once the review is complete.',
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
        };
      case 'approved':
        return {
          title: 'Verification Approved',
          message: 'Your identity has been verified. You can now create posts.',
          color: 'text-green-600',
          bgColor: 'bg-green-50',
        };
      case 'rejected':
        return {
          title: 'Verification Rejected',
          message: 'Your verification was rejected. Please resubmit with correct documents.',
          color: 'text-red-600',
          bgColor: 'bg-red-50',
        };
      default:
        return null;
    }
  };

  const statusInfo = getStatusMessage();

  return (
    <div className="px-5 mx-auto max-w-[1366px] py-8 dark:bg-gray-900">
      <h2 className="font-bold text-3xl mb-6 dark:text-white">Identity Verification</h2>

      {statusInfo && (
        <div className={`${statusInfo.bgColor} border-l-4 ${statusInfo.color.replace('text-', 'border-')} p-4 mb-6 rounded-md`}>
          <h3 className={`font-bold text-lg ${statusInfo.color} mb-2`}>{statusInfo.title}</h3>
          <p className="text-gray-700 dark:text-gray-300">{statusInfo.message}</p>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border-l-4 border-green-600 p-4 mb-6 rounded-md">
          <p className="text-green-700 font-semibold">
            Verification submitted successfully! Your documents are under review.
          </p>
        </div>
      )}

      {(identityStatus === 'none' || identityStatus === 'rejected' || !identityStatus) && (
        <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 p-6 rounded-md shadow-md">
          <div className="mb-6 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-md">
            <h4 className="font-bold text-lg mb-2">📋 Instructions</h4>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300">
              <li>Select your document type (ID Card or Passport)</li>
              <li>Upload a clear photo or PDF of the front of your document</li>
              <li>Optionally upload the back of your document (recommended for ID cards)</li>
              <li>Make sure the document is clear and all information is visible</li>
            </ul>
          </div>

          <div className="mb-6">
            <label htmlFor="document_type" className="block font-semibold text-sm mb-2 dark:text-white">
              Document Type
            </label>
            <select
              id="document_type"
              value={formData.document_type}
              onChange={(e) => setFormData((prev) => ({ ...prev, document_type: e.target.value }))}
              className="border border-gray-300 outline-none py-3 px-4 rounded-md w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
              required
            >
              <option value="id_card">ID Card</option>
              <option value="passport">Passport</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block font-semibold text-sm mb-2 dark:text-white">
              Document Front (Required) <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => handleFileChange('document_front_url', e.target.files[0])}
              className="w-full p-3 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
              required
            />
            {formData.document_front_url && (
              <p className="text-sm text-green-600 mt-2">✓ Front document uploaded</p>
            )}
          </div>

          <div className="mb-6">
            <label className="block font-semibold text-sm mb-2 dark:text-white">
              Document Back (Optional)
            </label>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={(e) => handleFileChange('document_back_url', e.target.files[0])}
              className="w-full p-3 border border-gray-300 rounded-md dark:bg-gray-700 dark:text-white dark:border-gray-600"
            />
            {formData.document_back_url && (
              <p className="text-sm text-green-600 mt-2">✓ Back document uploaded</p>
            )}
          </div>

          {/* Manual Input Fields */}
          <div className="mb-6 border-t pt-6">
            <h3 className="font-bold text-lg mb-4 dark:text-white">Identity Information</h3>
            
            <div className="mb-4">
              <label htmlFor="full_name" className="block font-semibold text-sm mb-2 dark:text-white">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="full_name"
                name="full_name"
                value={formData.full_name}
                onChange={handleInputChange}
                className="border border-gray-300 outline-none py-3 px-4 rounded-md w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
                required
                placeholder="Enter your full name as shown on document"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="document_number" className="block font-semibold text-sm mb-2 dark:text-white">
                Document Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="document_number"
                name="document_number"
                value={formData.document_number}
                onChange={handleInputChange}
                className="border border-gray-300 outline-none py-3 px-4 rounded-md w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
                required
                placeholder="Enter document number"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="date_of_birth" className="block font-semibold text-sm mb-2 dark:text-white">
                Date of Birth <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                id="date_of_birth"
                name="date_of_birth"
                value={formData.date_of_birth}
                onChange={handleInputChange}
                className="border border-gray-300 outline-none py-3 px-4 rounded-md w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="place_of_birth" className="block font-semibold text-sm mb-2 dark:text-white">
                Place of Birth
              </label>
              <input
                type="text"
                id="place_of_birth"
                name="place_of_birth"
                value={formData.place_of_birth}
                onChange={handleInputChange}
                className="border border-gray-300 outline-none py-3 px-4 rounded-md w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
                placeholder="Enter place of birth"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="nationality" className="block font-semibold text-sm mb-2 dark:text-white">
                Nationality
              </label>
              <input
                type="text"
                id="nationality"
                name="nationality"
                value={formData.nationality}
                onChange={handleInputChange}
                className="border border-gray-300 outline-none py-3 px-4 rounded-md w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
                placeholder="Enter nationality"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="issue_date" className="block font-semibold text-sm mb-2 dark:text-white">
                  Issue Date
                </label>
                <input
                  type="date"
                  id="issue_date"
                  name="issue_date"
                  value={formData.issue_date}
                  onChange={handleInputChange}
                  className="border border-gray-300 outline-none py-3 px-4 rounded-md w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
                />
              </div>

              <div>
                <label htmlFor="expiry_date" className="block font-semibold text-sm mb-2 dark:text-white">
                  Expiry Date
                </label>
                <input
                  type="date"
                  id="expiry_date"
                  name="expiry_date"
                  value={formData.expiry_date}
                  onChange={handleInputChange}
                  className="border border-gray-300 outline-none py-3 px-4 rounded-md w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
                />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="address" className="block font-semibold text-sm mb-2 dark:text-white">
                Address
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                rows="3"
                className="border border-gray-300 outline-none py-3 px-4 rounded-md w-full dark:bg-gray-700 dark:text-white dark:border-gray-600"
                placeholder="Enter your address"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || !formData.document_front_url || !formData.full_name || !formData.document_number || !formData.date_of_birth}
            className="bg-yellow-300 hover:bg-yellow-400 text-[#444] font-semibold py-3 px-6 rounded-md transition duration-300 ease disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            {submitting ? 'Submitting...' : 'Submit Verification'}
          </button>
        </form>
      )}

      {(identityStatus === 'approved' || user?.identity_status === 'approved') && (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-md shadow-md">
          <button
            onClick={() => navigate('/post/add')}
            className="bg-yellow-300 hover:bg-yellow-400 text-[#444] font-semibold py-3 px-6 rounded-md transition duration-300 ease"
          >
            Create Post
          </button>
        </div>
      )}
    </div>
  );
}

export default IdentityVerification;
