import { useQuery } from '@tanstack/react-query';
import { fetchProject, isBackupProject } from '@/services/projects.service';
import { isNotFoundError, transformError } from '@/utils/errorHandler';
import { getClientErrorMessage } from '@/constants/errorMessages';
import { queryKeys } from '@/constants/queryKeys';
import { useProjects } from '@/hooks/useProjects';

/**
 * Resolves a project from the list cache when possible, otherwise fetches by id.
 * On a direct visit `directProject` starts as the copy that came with the page's
 * HTML (lib/pageData.ts), so there is a project to show before the API answers.
 */
export function useProject(projectId: string | undefined) {
  const { projects, isLoading: projectsLoading } = useProjects();

  const projectFromList = projectId
    ? projects.find((p) => p.id === projectId)
    : undefined;

  const detailFetchEnabled =
    Boolean(projectId) && !projectFromList && !projectsLoading;

  const {
    data: directProject,
    isLoading: directLoading,
    error: directError,
  } = useQuery({
    queryKey: projectId
      ? queryKeys.project(projectId)
      : queryKeys.projectDetailDisabled,
    queryFn: () => fetchProject(projectId!),
    enabled: detailFetchEnabled,
  });

  // The HTML's copy may outlive the project: a 404 from the API wins over it. It is
  // newer than the backup list shown when the API is down, so it wins over that.
  const pageCopy = isNotFoundError(directError) ? null : directProject;
  const project =
    projectFromList && !(pageCopy && isBackupProject(projectFromList))
      ? projectFromList
      : (pageCopy ?? null);
  const directErrorMessage = directError
    ? getClientErrorMessage(transformError(directError).errorKey)
    : null;

  return {
    project,
    projectsLoading,
    directLoading,
    directErrorMessage,
  };
}
