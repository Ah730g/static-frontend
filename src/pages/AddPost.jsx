import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useUserContext } from "../contexts/UserContext";
import { useLanguage } from "../contexts/LanguageContext";
import { apartments } from "../mock/apartments";
import UploadWidget from "../components/UploadWidget";

function AddPost() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useUserContext();
  const { t, language } = useLanguage();
  const [lat, setLat] = useState("");
  const [len, setLen] = useState("");
  const [avatarURL, setAvatarURL] = useState([]);
  const [imagesUploading, setImagesUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [postId, setPostId] = useState(null);
  const [durationPrices, setDurationPrices] = useState([]);
  const [gettingLocation, setGettingLocation] = useState(false);

  // Mock properties data
  const properties = [
    { id: 1, name: "Apartment" },
    { id: 2, name: "Villa" },
    { id: 3, name: "House" },
    { id: 4, name: "Studio" }
  ];

  // Check if editing or initialize with mock images
  React.useEffect(() => {
    const editId = searchParams.get('edit');
    if (editId) {
      setIsEditing(true);
      setPostId(editId);
      const post = apartments.find(apt => apt.id === parseInt(editId));
      if (post) {
        setLat(post.latitude?.toString() || "");
        setLen(post.longitude?.toString() || "");
        // Convert images array to URLs array
        const imageUrls = post.images?.map(img => typeof img === 'string' ? img : img.Image_URL || img.url).filter(Boolean) || [];
        setAvatarURL(imageUrls);
        setDurationPrices(post.duration_prices || []);
      }
     }
  }, [searchParams]);

  const handleLocation = () => {
    if (!navigator.geolocation) {
      alert(t("addPost.geolocationNotSupported") || "Geolocation is not supported by your browser");
      return;
    }

    setGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;
        setLat(latitude.toFixed(6));
        setLen(longitude.toFixed(6));
        setGettingLocation(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        setGettingLocation(false);
      }
    );
  };

  const onSubmit = (e, isDraft = false) => {
    e.preventDefault();
    if (imagesUploading) {
      alert("Please wait for images to finish uploading");
      return;
    }

    setSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      if (isDraft) {
        alert(t("apartments.draftSaved") || "Draft saved successfully");
      } else {
        alert(isEditing ? (t("apartments.apartmentUpdated") || "Apartment updated successfully") : (t("apartments.apartmentCreated") || "Apartment created successfully"));
      }
      navigate("/about");
    }, 1000);
  };

  const getFieldError = (fieldName) => {
    return null; // No validation errors in static version
  };

  return (
    <div
      className="px-5 mx-auto max-w-[1366px] max-md:max-w-[640px] max-lg:max-w-[768px] max-xl:max-w-[1280px]
     lg:flex lg:justify-between h-[calc(100vh-100px)] overflow-hidden gap-5"
    >
      <div className={`inputs lg:w-3/5 w-full flex flex-col gap-12 mb-3 overflow-y-scroll relative ${
        language === 'ar' ? 'lg:pl-10' : 'lg:pr-10'
      }`}>
        <h2 className="font-bold text-3xl dark:text-white">{t("addPost.title") || "Add New Post"}</h2>
        
        <form
          className="items flex gap-y-5 gap-x-2 justify-between flex-wrap items-center"
          onSubmit={onSubmit}
        >
          <div className="title-item flex flex-col">
            <label htmlFor="title" className="font-semibold text-sm dark:text-white">
              {t("addPost.titleLabel") || "Title"}
            </label>
            <input
              type="text"
              name="title"
              id="title"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="price-item flex flex-col">
            <label htmlFor="price" className="font-semibold text-sm dark:text-white">
              {t("addPost.price") || "Price"}
            </label>
            <input
              type="number"
              name="price"
              id="price"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="address-item flex flex-col">
            <label htmlFor="address" className="font-semibold text-sm dark:text-white">
              {t("addPost.address") || "Address"}
            </label>
            <input
              type="text"
              name="address"
              id="address"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="des-item flex flex-col w-full outline-none">
            <label htmlFor="des" className="font-semibold text-sm dark:text-white">
              {t("addPost.description") || "Description"}
            </label>
            <textarea
              name="des"
              id="des"
              className="h-[200px] w-full border rounded-md resize-none py-5 px-3 outline-none dark:bg-gray-800 dark:text-white dark:border-gray-600"
            ></textarea>
          </div>
          <div className="city-item flex flex-col">
            <label htmlFor="city" className="font-semibold text-sm dark:text-white">
              {t("addPost.city") || "City"}
            </label>
            <input
              type="text"
              name="city"
              id="city"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="bed-item flex flex-col">
            <label htmlFor="bed-num" className="font-semibold text-sm dark:text-white">
              {t("addPost.bedroomNumber") || "Bedrooms"}
            </label>
            <input
              type="number"
              name="bed-num"
              id="bed-num"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="bath-item flex flex-col">
            <label htmlFor="bath-num" className="font-semibold text-sm dark:text-white">
              {t("addPost.bathroomNumber") || "Bathrooms"}
            </label>
            <input
              type="number"
              name="bath-num"
              id="bath-num"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="lat-item flex flex-col">
            <label htmlFor="lat" className="font-semibold text-sm dark:text-white">
              {t("addPost.latitude") || "Latitude"}
            </label>
            <input
              type="text"
              name="lat"
              id="lat"
              value={lat}
              onChange={(e) => setLat(e.target.value)}
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="len-item flex flex-col">
            <label htmlFor="len" className="font-semibold text-sm dark:text-white">
              {t("addPost.longitude") || "Longitude"}
            </label>
            <input
              type="text"
              name="len"
              id="len"
              value={len}
              onChange={(e) => setLen(e.target.value)}
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="type-item flex flex-col">
            <label htmlFor="type" className="font-semibold text-sm dark:text-white">
              {t("addPost.type") || "Type"}
            </label>
            <select
              name="type"
              id="type"
              defaultValue="rent"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            >
              <option value="rent">{t("search.rent") || "Rent"}</option>
              <option value="buy">{t("search.buy") || "Buy"}</option>
            </select>
          </div>
          <div className="property-item flex flex-col">
            <label htmlFor="prop" className="font-semibold text-sm dark:text-white">
              {t("addPost.property") || "Property Type"}
            </label>
            <select
              name="prop"
              id="prop"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            >
              {properties.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.name}
                </option>
              ))}
            </select>
          </div>
          <div className="utilities-item flex flex-col">
            <label htmlFor="utl-policy" className="font-semibold text-sm dark:text-white">
              {t("addPost.utilitiesPolicy") || "Utilities Policy"}
            </label>
            <select
              name="utl-policy"
              id="utl-policy"
              defaultValue="owner"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            >
              <option value="owner">{t("addPost.ownerResponsible") || "Owner Responsible"}</option>
              <option value="tenant">{t("addPost.tenantResponsible") || "Tenant Responsible"}</option>
              <option value="share">{t("addPost.shared") || "Shared"}</option>
            </select>
          </div>
          <div className="pet-item flex flex-col">
            <label htmlFor="pet-policy" className="font-semibold text-sm dark:text-white">
              {t("addPost.petPolicy") || "Pet Policy"}
            </label>
            <select
              name="pet-policy"
              id="pet-policy"
              defaultValue="false"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            >
              <option value="true">{t("addPost.allowed") || "Allowed"}</option>
              <option value="false">{t("addPost.notAllowed") || "Not Allowed"}</option>
            </select>
          </div>
          <div className="income-item flex flex-col">
            <label htmlFor="income-policy" className="font-semibold text-sm dark:text-white">
              {t("addPost.incomePolicy") || "Income Policy"}
            </label>
            <input
              type="text"
              name="income-policy"
              id="income-policy"
              placeholder="e.g., 3x rent"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="total-size-item flex flex-col">
            <label htmlFor="total-size" className="font-semibold text-sm dark:text-white">
              {t("addPost.totalSize") || "Total Size (sqm)"}
            </label>
            <input
              type="number"
              name="total-size"
              id="total-size"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="school-item flex flex-col">
            <label htmlFor="school" className="font-semibold text-sm dark:text-white">
              {t("addPost.school") || "School Distance (m)"}
            </label>
            <input
              type="number"
              name="school"
              id="school"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="resturant-item flex flex-col">
            <label htmlFor="resturant" className="font-semibold text-sm dark:text-white">
              {t("addPost.restaurant") || "Restaurant Distance (m)"}
            </label>
            <input
              type="number"
              name="resturant"
              id="resturant"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>
          <div className="bus-item flex flex-col">
            <label htmlFor="bus" className="font-semibold text-sm dark:text-white">
              {t("addPost.bus") || "Bus Distance (m)"}
            </label>
            <input
              type="number"
              name="bus"
              id="bus"
              className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />
          </div>

          {/* Apartment Details Section */}
          <div className="apartment-details-section w-full border-t pt-4 mt-4">
            <h3 className="font-bold text-lg mb-4 dark:text-white">{t("addPost.apartmentDetails") || "Apartment Details"}</h3>
            
            <div className="flex flex-wrap gap-y-5 gap-x-2 justify-between items-center">
              <div className="floor-number-item flex flex-col">
                <label htmlFor="floor-number" className="font-semibold text-sm dark:text-white">
                  {t("addPost.floorNumber") || "Floor Number"}
                </label>
                <input
                  type="number"
                  name="floor-number"
                  id="floor-number"
                  className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
                />
              </div>
              
              <div className="floor-condition-item flex flex-col">
                <label htmlFor="floor-condition" className="font-semibold text-sm dark:text-white">
                  {t("addPost.floorCondition") || "Floor Condition"}
                </label>
                <select
                  name="floor-condition"
                  id="floor-condition"
                  className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
                >
                  <option value="">{t("addPost.selectOption") || "Select..."}</option>
                  <option value="excellent">{t("addPost.excellent") || "Excellent"}</option>
                  <option value="good">{t("addPost.good") || "Good"}</option>
                  <option value="fair">{t("addPost.fair") || "Fair"}</option>
                  <option value="poor">{t("addPost.poor") || "Poor"}</option>
                </select>
              </div>
              
              <div className="building-condition-item flex flex-col">
                <label htmlFor="building-condition" className="font-semibold text-sm dark:text-white">
                  {t("addPost.buildingCondition") || "Building Condition"}
                </label>
                <select
                  name="building-condition"
                  id="building-condition"
                  className="border outline-none py-5 px-3 rounded-md w-[230px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
                >
                  <option value="">{t("addPost.selectOption") || "Select..."}</option>
                  <option value="new">{t("addPost.new") || "New"}</option>
                  <option value="renovated">{t("addPost.renovated") || "Renovated"}</option>
                  <option value="old">{t("addPost.old") || "Old"}</option>
                </select>
              </div>
              
              <div className="amenities-checkboxes w-full flex flex-wrap gap-4 mt-2">
                <label htmlFor="has-elevator" className="font-semibold text-sm flex items-center gap-2 cursor-pointer dark:text-white">
                  <input
                    type="checkbox"
                    name="has-elevator"
                    id="has-elevator"
                    className="w-5 h-5"
                  />
                  {t("addPost.hasElevator") || "Has Elevator"}
                </label>
                
                <label htmlFor="has-internet" className="font-semibold text-sm flex items-center gap-2 cursor-pointer dark:text-white">
                  <input
                    type="checkbox"
                    name="has-internet"
                    id="has-internet"
                    className="w-5 h-5"
                  />
                  {t("addPost.hasInternet") || "Has Internet"}
                </label>
                
                <label htmlFor="has-electricity" className="font-semibold text-sm flex items-center gap-2 cursor-pointer dark:text-white">
                  <input
                    type="checkbox"
                    name="has-electricity"
                    id="has-electricity"
                    className="w-5 h-5"
                  />
                  {t("addPost.hasElectricity") || "Has Electricity"}
                </label>
                
                <label htmlFor="has-air-conditioning" className="font-semibold text-sm flex items-center gap-2 cursor-pointer dark:text-white">
                  <input
                    type="checkbox"
                    name="has-air-conditioning"
                    id="has-air-conditioning"
                    className="w-5 h-5"
                  />
                  {t("addPost.hasAirConditioning") || "Has Air Conditioning"}
                </label>
              </div>
            </div>
          </div>

          {/* Duration Pricing Section */}
          <div className="duration-prices-section w-full border-t pt-4 mt-4">
            <h3 className="font-bold text-lg mb-4 dark:text-white">{t("addPost.durationPricing") || "Rental Duration Pricing"}</h3>
            
            {['day', 'week', 'month', 'year'].map((durationType) => {
              const existing = durationPrices.find(dp => dp.duration_type === durationType);
              return (
                <div key={durationType} className="flex items-center gap-3 mb-3">
                  <input
                    type="checkbox"
                    id={`duration-${durationType}`}
                    checked={!!existing}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setDurationPrices([...durationPrices, { duration_type: durationType, price: 0 }]);
                      } else {
                        setDurationPrices(durationPrices.filter(dp => dp.duration_type !== durationType));
                      }
                    }}
                    className="w-5 h-5"
                  />
                  <label htmlFor={`duration-${durationType}`} className="font-semibold capitalize min-w-[80px] dark:text-white">
                    {t(`addPost.${durationType}`) || durationType}:
                  </label>
                  {existing && (
                    <input
                      type="number"
                      placeholder={t("addPost.price") || "Price"}
                      value={existing.price}
                      onChange={(e) => {
                        setDurationPrices(durationPrices.map(dp =>
                          dp.duration_type === durationType
                            ? { ...dp, price: parseFloat(e.target.value) || 0 }
                            : dp
                        ));
                      }}
                      className="border outline-none py-2 px-3 rounded-md w-[150px] dark:bg-gray-800 dark:text-white dark:border-gray-600"
                      min="0"
                      step="0.01"
                    />
                  )}
                </div>
              );
            })}
          </div>
          
          <button 
            type="submit"
            disabled={imagesUploading || submitting}
            className="bg-green-600 h-[86px] text-white font-semibold rounded-md w-[230px] hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (t("addPost.creating") || "Creating...") : (t("addPost.create") || "Create")}
          </button>
          <button
            type="button"
            onClick={(e) => onSubmit(e, true)}
            disabled={imagesUploading || submitting}
            className="bg-yellow-300 h-[86px] text-[#444] font-semibold rounded-md w-[230px] hover:bg-yellow-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (t("addPost.savingDraft") || "Saving draft...") : (t("addPost.saveAsDraft") || "Save as Draft")}
          </button>
          <button
            type="button"
            className="bg-green-600 h-[86px] text-white font-semibold rounded-md w-[230px] flex justify-center items-center cursor-pointer transition hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={handleLocation}
            disabled={gettingLocation}
          >
            {gettingLocation ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                <span>{t("addPost.gettingLocation") || "Getting Location..."}</span>
              </div>
            ) : (
              t("addPost.currentLocation") || "Current Location"
            )}
          </button>
        </form>
      </div>
      <div className="right lg:w-2/5 w-full lg:bg-[#fcf5f3] dark:lg:bg-gray-800 overflow-y-scroll h-auto px-2 flex flex-col justify-center items-center gap-3 max-lg:mt-5">
        <div className="w-full">
          <UploadWidget
            value={avatarURL}
            onChange={setAvatarURL}
            onUploadingChange={setImagesUploading}
            folder="/posts"
            label={t("addPost.addPhotos") || "Add photos"}
          />
        </div>
      </div>
    </div>
  );
}

export default AddPost;
