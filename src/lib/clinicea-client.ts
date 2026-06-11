export class CliniceaApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = "CliniceaApiError";
  }
}

export interface CliniceaClientConfig {
  baseUrl?: string;
  token?: string;
  sessionID?: string;
  authHeaderName?: "Authorization" | "Token" | "X-Clinicea-Token";
  tokenPrefix?: string;
  fetcher?: typeof fetch;
  requestInterceptors?: Array<(request: RequestInit) => RequestInit>;
  responseInterceptors?: Array<(response: Response) => Response | Promise<Response>>;
}

export interface CliniceaRequestOptions<TBody = unknown> {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  query?: Record<string, string | number | boolean | undefined>;
  body?: TBody;
  cache?: RequestCache;
}

function getBaseUrl(configBaseUrl?: string): string {
  const baseUrl =
    configBaseUrl ??
    process.env.CLINICEA_BASE_URL ??
    process.env.CLINICIA_BASE_URL;

  if (!baseUrl) {
    throw new CliniceaApiError(
      "Missing CLINICEA_BASE_URL environment variable",
      500
    );
  }

  return baseUrl.replace(/\/api\/v3\/?$/, "").replace(/\/$/, "");
}

function appendQuery(
  url: URL,
  query?: Record<string, string | number | boolean | undefined>
) {
  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });
}

async function parseResponse(response: Response): Promise<unknown> {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  return text || null;
}

export class CliniceaClient {
  private readonly fetcher: typeof fetch;
  private readonly requestInterceptors: Array<(request: RequestInit) => RequestInit>;
  private readonly responseInterceptors: Array<
    (response: Response) => Response | Promise<Response>
  >;

  constructor(private readonly config: CliniceaClientConfig = {}) {
    this.fetcher = config.fetcher ?? fetch;
    this.requestInterceptors = config.requestInterceptors ?? [];
    this.responseInterceptors = config.responseInterceptors ?? [];
  }

  async request<TResponse, TBody = unknown>(
    path: string,
    options: CliniceaRequestOptions<TBody> = {}
  ): Promise<TResponse> {
    const url = new URL(`${getBaseUrl(this.config.baseUrl)}${path}`);
    appendQuery(url, options.query);

    const token =
      this.config.token ?? process.env.CLINICEA_API_TOKEN ?? process.env.TOKEN;
    const sessionID =
      this.config.sessionID ?? process.env.CLINICEA_SESSION_ID ?? process.env.TOKEN;
    const authHeaderName =
      this.config.authHeaderName ??
      (process.env.CLINICEA_AUTH_HEADER as CliniceaClientConfig["authHeaderName"]) ??
      "Token";
    const tokenPrefix =
      this.config.tokenPrefix ?? process.env.CLINICEA_TOKEN_PREFIX ?? "";

    if (sessionID) {
      url.searchParams.set("sessionID", sessionID);
    }

    const headers = new Headers({
      Accept: "application/json",
      "Content-Type": "application/json",
    });

    if (token && authHeaderName) {
      headers.set(
        authHeaderName,
        tokenPrefix ? `${tokenPrefix} ${token}` : token
      );
    }

    let requestInit: RequestInit = {
      method: options.method ?? "GET",
      headers,
      cache: options.cache ?? "no-store",
      body: options.body === undefined ? undefined : JSON.stringify(options.body),
    };

    for (const interceptor of this.requestInterceptors) {
      requestInit = interceptor(requestInit);
    }

    let response = await this.fetcher(url, requestInit);

    for (const interceptor of this.responseInterceptors) {
      response = await interceptor(response);
    }

    const payload = await parseResponse(response);

    if (!response.ok) {
      throw new CliniceaApiError(
        `Clinicea request failed with status ${response.status}`,
        response.status,
        payload
      );
    }

    return payload as TResponse;
  }
}

export function createCliniceaClient(config?: CliniceaClientConfig) {
  return new CliniceaClient(config);
}
