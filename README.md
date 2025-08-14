# Lightweight wrapper for api client

## Axios example

```ts
export const apiReq: TApiReq = async (url, method, options) => {
  const fullPath = hasPath(options) ? fillPathParams(url, options.path) : url;

  // axiosInstance is imported from the existing application, along with its interceptors
  return axiosInstance({
    url: fullPath,
    method: String(method),
    params: hasQuery(options) ? options.query : undefined,
    headers: {
      cookie: { ...(hasCookie(options) ? options.cookie : null) },
      ...(hasHeader(options) ? options.header : null),
    },
    data: hasBody(options) ? options.body : undefined,
  });
};

// Substitute parameters in the path
const fillPathParams = (path: string, params: Record<string, string>) => {
  return path.replace(/{(\w+)}/g, (_, key) => {
    const value = params[key];

    if (value === undefined) {
      throw new Error(`Required path parameter "${key}" is missing`);
    }

    return encodeURIComponent(value);
  });
};

const hasPath = (v: TAny): v is { path: TAny } =>
  v?.path !== null && typeof v?.path === 'object' && !Array.isArray(v?.path);

const hasQuery = (v: TAny): v is { query: TAny } => !!v?.query;

const hasCookie = (v: TAny): v is { cookie: TAny } => !!v?.cookie;

const hasHeader = (v: TAny): v is { header: TAny } => !!v?.header;

const hasBody = (v: TAny): v is { body: TAny } => !!v?.body;
```

### Type-Safe requests

```ts
apiReq('/api/users', 'get', {
  cookie: { 'get-cookie': '' },
  header: { 'X-Common-Header': '' },
  query: { queryParam: '' },
});
```
