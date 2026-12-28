import { ProjectTile } from '@/components/FavoriteProjects/ProjectTile';
import { Carousel } from '@/components/ui/Carousel';
import { useProjects } from '@/hooks/useProjects';

/** The projects Shiran marked as favourites, in this page's big tiles. `linked={false}` shows them without leaving the page. */
export function ProjectTiles({ linked = true }: { linked?: boolean }) {
  const { projects } = useProjects();
  const favourites = projects.filter((project) => project.favourite);
  if (favourites.length === 0) return null;
  return (
    <Carousel
      label='בתים שתכננתי'
      items={favourites}
      getKey={(project) => project.id}
      itemClassName='basis-[86%] md:basis-[calc(50%-0.75rem)]'
      renderItem={(project) => <ProjectTile project={project} linked={linked} className='aspect-[1/1.1] rounded-tile md:aspect-[4/3]' />}
    />
  );
}
