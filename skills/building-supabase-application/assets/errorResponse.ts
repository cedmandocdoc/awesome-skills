interface ErrorBody {
  code: string;
  message: string;
  details?: string | null;
  hint?: string | null;
}

export function errorResponse({ code, message, details = null, hint = null }: ErrorBody, status: number) {
  return Response.json({ code, message, details, hint }, { status });
}
