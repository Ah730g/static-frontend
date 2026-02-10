import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { apartments } from '../mock';
import { users } from '../mock';
import { useUserContext } from '../contexts/UserContext';
import Slider from '../components/Slider';
import Map from '../components/Map';

function EstateInfo() {
  const { id } = useParams();
  const { t, language } = useLanguage();
  const { user } = useUserContext();
  const [isSaved, setIsSaved] = useState(false);
  const estate = apartments.find(apt => apt.id === parseInt(id));
  const owner = estate ? users.find(u => u.id === estate.user_id) : null;

  if (!estate || !owner) {
    return (
      <div className="px-5 mx-auto max-w-[1366px] dark:bg-gray-900 min-h-[calc(100vh-100px)] flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Apartment not found</p>
      </div>
    );
  }

  const availableDurations = estate.duration_prices || [];

  return (
    <div className="relative px-5 mx-auto max-w-[1366px] max-md:max-w-[640px] max-lg:max-w-[768px] max-xl:max-w-[1280px] lg:flex lg:justify-between min-h-[calc(100vh-100px)] py-5 dark:bg-gray-900">
      <div className={`lg:w-3/5 max-lg:mb-5 overflow-y-auto max-h-[calc(100vh-120px)] ${
        language === 'ar' ? 'lg:pl-14' : 'lg:pr-14'
      }`}>
        {/* Images Slider at the top */}
        {estate.images && estate.images.length > 0 && (
          <div className="mb-6">
            <Slider images={estate.images} />
          </div>
        )}
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-4">
            <h2 className="font-bold text-3xl dark:text-white">{estate.Title}</h2>
            <span className="flex text-sm items-center gap-1 text-[#444] dark:text-gray-300">
              <img src="/pin.png" alt="" className="w-4" />
              {estate.Address}
            </span>
            <span className="bg-yellow-100 dark:bg-yellow-600 p-1 text-xl w-fit rounded-md font-light dark:text-white">
              $ {estate.Price}
            </span>
          </div>
          <div className="user-info py-3 px-8 bg-yellow-100 dark:bg-yellow-600 flex flex-col gap-3 justify-center items-center rounded-md">
            <img
              src={owner.avatar || '/avatar.png'}
              alt=""
              className="w-10 h-10 rounded-full object-cover"
            />
            <span className="font-semibold dark:text-gray-900">{owner.name}</span>
            {owner.reputation && owner.reputation.total_reviews > 0 && (
              <div className="flex flex-col items-center gap-1 mt-2 pt-2 border-t border-gray-300 w-full">
                <div className="flex items-center gap-1">
                  <span className="text-yellow-500">⭐</span>
                  <span className="font-semibold text-sm dark:text-gray-900">
                    {owner.reputation.average_rating.toFixed(1)}
                  </span>
                </div>
                <span className="text-xs text-gray-600 dark:text-gray-700">
                  ({owner.reputation.total_reviews} {t('rating.reviews') || 'reviews'})
                </span>
              </div>
            )}
          </div>
        </div>
        <p className="mt-5 leading-5 text-sm dark:text-gray-300">
          {estate.Description}
        </p>
      </div>
      <div className="flex-1 bg-[#fcf5f3] dark:bg-gray-800 px-5 max-md:mb-5 max-md:py-5 overflow-y-auto max-h-[calc(100vh-120px)]">
        <div className="flex flex-col gap-4 pb-4">
          <h2 className="font-bold dark:text-white">General</h2>
          <div className="bg-white dark:bg-gray-700 rounded-md px-3 py-2 flex flex-col gap-3">
            <div className="flex gap-2 items-center">
              <img src="/utility.png" alt="" className="w-6" />
              <div>
                <p className="font-bold -mb-1 dark:text-white">Utilities</p>
                <span className="text-sm dark:text-gray-300">
                  {estate.utilities_policy} is responsible
                </span>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <img src="/pet.png" alt="" className="w-6" />
              <div>
                <p className="font-bold -mb-1 dark:text-white">Pet Policy</p>
                <span className="text-sm dark:text-gray-300">
                  {estate.pet_policy ? 'Allowed' : 'Not Allowed'}
                </span>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <img src="/fee.png" alt="" className="w-6" />
              <div>
                <p className="font-bold -mb-1 dark:text-white">Property Fees</p>
                <span className="text-sm dark:text-gray-300">
                  {estate.income_policy || 'Must have 3x the rent in total household income'}
                </span>
              </div>
            </div>
          </div>

          <h2 className="font-bold dark:text-white">Room Sizes</h2>
          <div className="flex justify-between">
            <div className="bg-white dark:bg-gray-700 p-2 rounded-sm flex gap-2">
              <img src="/size.png" alt="" className="w-6" />
              <span className="dark:text-white">{estate.total_size}</span>
            </div>
            <div className="bg-white dark:bg-gray-700 p-2 rounded-sm flex gap-2">
              <img src="/bed.png" alt="" className="w-6" />
              <span className="dark:text-white">{estate.Bedrooms} bed</span>
            </div>
            <div className="bg-white dark:bg-gray-700 p-2 rounded-sm flex gap-2">
              <img src="/bath.png" alt="" className="w-6" />
              <span className="dark:text-white">{estate.Bathrooms} bathroom</span>
            </div>
          </div>

          {/* Apartment Details Section */}
          {(estate.floor_number || 
            estate.has_elevator !== null && estate.has_elevator !== undefined || 
            estate.floor_condition || 
            estate.has_internet !== null && estate.has_internet !== undefined || 
            estate.has_electricity !== null && estate.has_electricity !== undefined || 
            estate.has_air_conditioning !== null && estate.has_air_conditioning !== undefined || 
            estate.building_condition) && (
            <>
              <h2 className="font-bold dark:text-white">{t('apartments.apartmentDetails') || 'Apartment Details'}</h2>
              <div className="bg-white dark:bg-gray-700 rounded-md px-3 py-2 flex flex-col gap-3">
                {estate.floor_number && (
                  <div className="flex gap-2 items-center">
                    <img src="/size.png" alt="" className="w-6" />
                    <div>
                      <p className="font-bold -mb-1 dark:text-white">{t('apartments.floorNumber') || 'Floor Number'}</p>
                      <span className="text-sm dark:text-gray-300">Floor {estate.floor_number}</span>
                    </div>
                  </div>
                )}
                
                {estate.has_elevator !== null && estate.has_elevator !== undefined && (
                  <div className="flex gap-2 items-center">
                    <img src="/utility.png" alt="" className="w-6" />
                    <div>
                      <p className="font-bold -mb-1 dark:text-white">{t('apartments.elevator') || 'Elevator'}</p>
                      <span className="text-sm dark:text-gray-300">
                        {estate.has_elevator ? (t('apartments.yes') || 'Yes') : (t('apartments.no') || 'No')}
                      </span>
                    </div>
                  </div>
                )}
                
                {estate.floor_condition && (
                  <div className="flex gap-2 items-center">
                    <img src="/fee.png" alt="" className="w-6" />
                    <div>
                      <p className="font-bold -mb-1 dark:text-white">{t('apartments.floorCondition') || 'Floor Condition'}</p>
                      <span className="text-sm capitalize dark:text-gray-300">{estate.floor_condition}</span>
                    </div>
                  </div>
                )}
                
                {estate.building_condition && (
                  <div className="flex gap-2 items-center">
                    <img src="/fee.png" alt="" className="w-6" />
                    <div>
                      <p className="font-bold -mb-1 dark:text-white">{t('apartments.buildingCondition') || 'Building Condition'}</p>
                      <span className="text-sm capitalize dark:text-gray-300">{estate.building_condition}</span>
                    </div>
                  </div>
                )}
                
                {(estate.has_internet !== null && estate.has_internet !== undefined || 
                  estate.has_electricity !== null && estate.has_electricity !== undefined || 
                  estate.has_air_conditioning !== null && estate.has_air_conditioning !== undefined) && (
                  <div className="flex gap-4 flex-wrap pt-2 border-t border-gray-200 dark:border-gray-600">
                    {estate.has_internet !== null && estate.has_internet !== undefined && estate.has_internet && (
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center bg-green-100 dark:bg-green-900">
                          <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                          </svg>
                        </div>
                        <span className="text-sm font-semibold dark:text-white">{t('apartments.internet') || 'Internet'}</span>
                      </div>
                    )}
                    
                    {estate.has_electricity !== null && estate.has_electricity !== undefined && estate.has_electricity && (
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center bg-yellow-100 dark:bg-yellow-900">
                          <svg className="w-4 h-4 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                        <span className="text-sm font-semibold dark:text-white">{t('apartments.electricity') || 'Electricity'}</span>
                      </div>
                    )}
                    
                    {estate.has_air_conditioning !== null && estate.has_air_conditioning !== undefined && estate.has_air_conditioning && (
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center bg-cyan-100 dark:bg-cyan-900">
                          <svg className="w-4 h-4 text-cyan-600 dark:text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                          </svg>
                        </div>
                        <span className="text-sm font-semibold dark:text-white">{t('apartments.airConditioning') || 'Air Conditioning'}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </>
          )}

          <h2 className="font-bold dark:text-white">Nearby Places</h2>
          <div className="bg-white dark:bg-gray-700 rounded-md px-3 py-2 flex justify-between">
            <div className="flex gap-2 items-center">
              <img src="/school.png" alt="" className="w-6" />
              <div>
                <p className="font-bold -mb-1 dark:text-white">School</p>
                <span className="text-sm dark:text-gray-300">{estate.school}</span>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <img src="/bus.png" alt="" className="w-6" />
              <div>
                <p className="font-bold -mb-1 dark:text-white">Bus Stop</p>
                <span className="text-sm dark:text-gray-300">{estate.bus}</span>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <img src="/restaurant.png" alt="" className="w-6" />
              <div>
                <p className="font-bold -mb-1 dark:text-white">Restaurant</p>
                <span className="text-sm dark:text-gray-300">
                  {estate.resturant}
                </span>
              </div>
            </div>
          </div>

          {/* Available Rental Durations */}
          {availableDurations.length > 0 && (
            <div className="border-t pt-4 mt-4">
              <h2 className="font-bold mb-3 dark:text-white">{t('booking.availableDurations') || 'Available Rental Durations'}</h2>
              <div className="flex flex-wrap gap-3">
                {availableDurations.map((dp) => {
                  const labels = {
                    day: t('booking.daily') || 'Daily',
                    week: t('booking.weekly') || 'Weekly',
                    month: t('booking.monthly') || 'Monthly',
                    year: t('booking.yearly') || 'Yearly',
                  };
                  return (
                    <div key={dp.duration_type} className="bg-yellow-100 dark:bg-yellow-600 px-4 py-2 rounded-md">
                      <span className="font-semibold capitalize dark:text-gray-900">{labels[dp.duration_type] || dp.duration_type}: </span>
                      <span className="text-green-600 dark:text-green-300 font-bold">${dp.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <h2 className="font-bold dark:text-white">Location</h2>
          <div className="w-full h-44">
            <Map data={[estate]} />
          </div>

          <div className="buttons flex flex-col gap-3">
            {user && user.id !== estate.user_id && estate.status !== 'rented' && (
              <button
                className="w-full p-4 flex gap-2 items-center justify-center cursor-pointer rounded-md transition bg-yellow-300 hover:bg-yellow-400 text-[#444] dark:bg-yellow-600 dark:hover:bg-yellow-700 dark:text-gray-900"
              >
                <span className="font-semibold text-sm">
                  {t('booking.requestBooking') || 'Request Booking'}
                </span>
              </button>
            )}
            <div className="flex justify-between items-center gap-3">
              <div className="border p-4 flex gap-2 bg-white dark:bg-gray-700 items-center cursor-pointer border-[#fece51] rounded-md">
                <img src="/chat.png" alt="" className="w-4" />
                <span className="font-semibold text-sm dark:text-white">Send a Message</span>
              </div>
              <div
                className={`border p-4 flex gap-2 ${
                  isSaved ? 'bg-green-500 text-white' : 'bg-white dark:bg-gray-700'
                } items-center cursor-pointer border-[#fece51] rounded-md`}
                onClick={() => setIsSaved(!isSaved)}
              >
                <img src="/save.png" alt="" className="w-4" />
                <span className="font-semibold text-sm dark:text-white">
                  {isSaved ? 'Saved' : 'Save the Place'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EstateInfo;
