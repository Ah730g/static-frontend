import React from 'react';
import Filter from '../components/Filter';
import EstateCard from '../components/EstateCard';
import Map from '../components/Map';
import { useLanguage } from '../contexts/LanguageContext';
import { apartments } from '../mock';

function ListPage() {
  const { t, language } = useLanguage();

  return (
    <div className="px-5 mx-auto max-w-[1366px] max-md:max-w-[640px] max-lg:max-w-[768px] max-xl:max-w-[1280px] lg:flex lg:justify-between h-[calc(100vh-100px)] dark:bg-gray-900">
      <div className={`content lg:w-3/5 flex flex-col gap-12 overflow-y-scroll mb-3 ${
        language === 'ar' ? 'lg:pl-24' : 'lg:pr-24'
      }`}>
        <Filter properties={[]} loading={() => {}} onFilterChange={() => {}} />
        {apartments && apartments.length > 0 ? (
          <>
            <div className="flex flex-col gap-5 mt-5">
              {apartments.map((es) => (
                <EstateCard key={es.id} estate={es} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              {t('apartments.noResults') || 'No posts found. Try adjusting your filters.'}
            </p>
          </div>
        )}
      </div>
      <div className="map lg:flex-1 md:bg-[#fcf5f3] dark:md:bg-gray-800">
        <Map data={apartments || []} />
      </div>
    </div>
  );
}

export default ListPage;
