import { FavouriteIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAppStore } from '@/stores/useAppStore';

const FavoriteButton = ({ doctor, className }) => {
  const isFavorite = useAppStore((state) => state.favoriteIds.includes(doctor.id));
  const toggleFavorite = useAppStore((state) => state.toggleFavorite);

  return (
    <Button
      variant='ghost'
      size='icon'
      aria-pressed={isFavorite}
      aria-label={`Favorite ${doctor.name}`}
      className={cn('text-iodine hover:text-iodine', className)}
      onClick={() => toggleFavorite(doctor.id)}>
      <HugeiconsIcon
        icon={FavouriteIcon}
        className={cn('size-5', isFavorite && '[&_path]:fill-current')}
      />
    </Button>
  );
};

export default FavoriteButton;
