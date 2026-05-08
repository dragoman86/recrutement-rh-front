import { throwError } from 'rxjs';

export function handleApiError(error: unknown) {
  console.error('API error', error);
  return throwError(() => error);
}
