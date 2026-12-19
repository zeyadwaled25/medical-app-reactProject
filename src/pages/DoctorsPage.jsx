import {
  FavouriteIcon,
  Search01Icon,
  UserSearch01Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useState } from 'react';
import DayFilter from '@/components/DayFilter';
import DoctorCard from '@/components/DoctorCard';
import DoctorsSkeleton from '@/components/DoctorsSkeleton';
import ErrorMessage from '@/components/ErrorMessage';
import PageHeader from '@/components/PageHeader';
import PageMessage from '@/components/PageMessage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select';
import { useDebounce } from '@/hooks/useDebounce';
import { useFetch } from '@/hooks/useFetch';
import { getDoctors } from '@/services/api';
import { useAppStore } from '@/stores/useAppStore';

const PAGE_SIZE = 6;

const DoctorsPage = () => {
  const { data, loading, error, reload } = useFetch(getDoctors);
  const doctors = data ?? [];
  const favoriteIds = useAppStore((state) => state.favoriteIds);

  // Filters belong to this page only, so they stay in local state
  const [search, setSearch] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [day, setDay] = useState('');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [page, setPage] = useState(1);

  const searchText = useDebounce(search).trim().toLowerCase();

  const specialties = [...new Set(doctors.map((doctor) => doctor.specialty))].sort();

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchText) &&
      (!specialty || doctor.specialty === specialty) &&
      (!day || doctor.workingDays.includes(day)) &&
      (!onlyFavorites || favoriteIds.includes(doctor.id)),
  );

  const pageCount = Math.max(1, Math.ceil(filteredDoctors.length / PAGE_SIZE));
  // Removing a favorite can leave the user on a page that no longer exists
  const currentPage = Math.min(page, pageCount);
  const visibleDoctors = filteredDoctors.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const clearFilters = () => {
    setSearch('');
    setSpecialty('');
    setDay('');
    setOnlyFavorites(false);
    setPage(1);
  };

  return (
    <>
      <PageHeader title='Which day can you see a doctor?'>
        <div className='mt-6 space-y-3'>
          <DayFilter
            selectedDay={day}
            onChange={(newDay) => {
              setDay(newDay);
              setPage(1);
            }}
          />

          <div className='grid gap-3 sm:grid-cols-[1fr_14rem_auto]'>
            <div className='relative'>
              <HugeiconsIcon
                icon={Search01Icon}
                className='pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground'
              />
              {/* Controlled input: React state holds the value */}
              <Input
                type='search'
                aria-label='Search doctors by name'
                placeholder='Search by doctor name'
                className='pl-9'
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <NativeSelect
              aria-label='Filter by specialty'
              className='w-full'
              value={specialty}
              onChange={(e) => {
                setSpecialty(e.target.value);
                setPage(1);
              }}>
              <NativeSelectOption value=''>All specialties</NativeSelectOption>
              {specialties.map((name) => (
                <NativeSelectOption key={name} value={name}>
                  {name}
                </NativeSelectOption>
              ))}
            </NativeSelect>

            <Button
              variant={onlyFavorites ? 'default' : 'outline'}
              aria-pressed={onlyFavorites}
              className={onlyFavorites ? '' : 'border-input bg-card dark:bg-card'}
              onClick={() => {
                setOnlyFavorites((prev) => !prev);
                setPage(1);
              }}>
              <HugeiconsIcon icon={FavouriteIcon} />
              Favorites
            </Button>
          </div>
        </div>
      </PageHeader>

      <section aria-label='Doctors' className='mx-auto max-w-6xl px-4 pt-8 sm:px-6'>
        {loading && <DoctorsSkeleton />}

        {!loading && error && (
          <ErrorMessage
            title='Doctors could not be loaded'
            error={error}
            onRetry={reload}
          />
        )}

        {!loading && !error && filteredDoctors.length === 0 && (
          <PageMessage
            icon={UserSearch01Icon}
            title='No doctors match your filters'
            description={
              onlyFavorites && favoriteIds.length === 0
                ? 'You have no favorites yet. Press the heart on a doctor to add one.'
                : 'Try another day, another specialty or a shorter name.'
            }>
            <Button onClick={clearFilters}>Show all doctors</Button>
          </PageMessage>
        )}

        {!loading && !error && filteredDoctors.length > 0 && (
          <>
            <p aria-live='polite' className='mb-4 text-sm text-muted-foreground'>
              {filteredDoctors.length === 1
                ? '1 doctor'
                : `${filteredDoctors.length} doctors`}
            </p>

            <div className='grid gap-4 md:grid-cols-2 lg:grid-cols-3'>
              {visibleDoctors.map((doctor) => (
                <DoctorCard key={doctor.id} doctor={doctor} />
              ))}
            </div>

            {pageCount > 1 && (
              <nav
                aria-label='Pages'
                className='mt-8 flex items-center justify-center gap-4'>
                <Button
                  variant='outline'
                  disabled={currentPage === 1}
                  onClick={() => setPage(currentPage - 1)}>
                  Previous
                </Button>
                <span className='text-sm'>
                  Page {currentPage} of {pageCount}
                </span>
                <Button
                  variant='outline'
                  disabled={currentPage === pageCount}
                  onClick={() => setPage(currentPage + 1)}>
                  Next
                </Button>
              </nav>
            )}
          </>
        )}
      </section>
    </>
  );
};

export default DoctorsPage;
