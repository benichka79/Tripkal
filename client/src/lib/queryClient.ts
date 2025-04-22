import { QueryClient, QueryFunction } from "@tanstack/react-query";

async function throwIfResNotOk(res: Response) {
  if (!res.ok) {
    const text = (await res.text()) || res.statusText;
    throw new Error(`${res.status}: ${text}`);
  }
}

export async function apiRequest<T = any>(
  methodOrUrl: string | RequestInit,
  url?: string,
  data?: any,
): Promise<T> {
  let response: Response;
  
  // Handle overloaded function signature
  if (typeof methodOrUrl === 'string' && url === undefined) {
    // If only URL is provided (GET request)
    response = await fetch(methodOrUrl, {
      method: 'GET',
      credentials: "include",
    });
  } else if (typeof methodOrUrl !== 'string') {
    // If first param is options object
    response = await fetch(methodOrUrl as unknown as string, {
      ...methodOrUrl as RequestInit,
      credentials: "include",
    });
  } else {
    // Normal usage with method, url, and data
    const options: RequestInit = {
      method: methodOrUrl,
      credentials: "include",
    };
    
    if (data) {
      options.headers = { 
        "Content-Type": "application/json",
        ...options.headers
      };
      options.body = JSON.stringify(data);
    }
    
    response = await fetch(url!, options);
  }

  await throwIfResNotOk(response);
  return await response.json();
}

export async function apiRequestPost<T = any>(
  url: string,
  data?: unknown,
): Promise<T> {
  const res = await fetch(url, {
    method: 'POST',
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
    credentials: "include",
  });

  await throwIfResNotOk(res);
  return await res.json();
}

type UnauthorizedBehavior = "returnNull" | "throw";
export const getQueryFn: <T>(options: {
  on401: UnauthorizedBehavior;
}) => QueryFunction<T> =
  ({ on401: unauthorizedBehavior }) =>
  async ({ queryKey }) => {
    const res = await fetch(queryKey[0] as string, {
      credentials: "include",
    });

    if (unauthorizedBehavior === "returnNull" && res.status === 401) {
      return null;
    }

    await throwIfResNotOk(res);
    return await res.json();
  };

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: getQueryFn({ on401: "throw" }),
      refetchInterval: false,
      refetchOnWindowFocus: false,
      staleTime: Infinity,
      retry: false,
    },
    mutations: {
      retry: false,
    },
  },
});
