import { paths } from './schema.gen';

type TUrl = keyof paths;
type THttpMethods = 'get' | 'post' | 'put' | 'delete' | 'patch';
type TWithoutNever<T extends Record<string, unknown>> = {
  [K in keyof T as T[K] extends never | undefined ? never : K]: T[K];
};
type TStrict<T> = { [K in keyof T]: T[K] } & { [K: string]: never };

type TMethod<Url extends TUrl> = keyof TWithoutNever<{
  [K in keyof paths[Url] as K extends THttpMethods ? K : never]: paths[Url][K];
}>;

type TOptions<Url extends TUrl, Method extends TMethod<Url>> = TWithoutNever<
  TStrict<{
    body: paths[Url][Method] extends {
      requestBody?: { content: infer Content };
    }
      ? Content extends { 'application/json': infer Body }
        ? Body
        : never
      : never;
    query: paths[Url][Method] extends { parameters: { query?: infer Query } }
      ? Query
      : never;
    header: paths[Url][Method] extends { parameters: { header?: infer Header } }
      ? Header
      : never;
    cookie: paths[Url][Method] extends { parameters: { cookie?: infer Cookie } }
      ? Cookie
      : never;
    path: paths[Url][Method] extends { parameters: { path?: infer Path } }
      ? Path
      : never;
  }>
>;

type TApiReqArgs<Url extends TUrl, Method extends TMethod<Url>> = [
  url: Url,
  method: Method,
  options: TOptions<Url, Method>,
];

type TApiReqResponse<Url extends TUrl, Method extends TMethod<Url>> = Promise<
  paths[Url][Method] extends {
    responses: infer Responses;
  }
    ? Responses extends {
        200: { content: { 'application/json': infer Result } };
      }
      ? Result
      : Responses extends {
            201: { content: { 'application/json': infer Result } };
          }
        ? Result
        : Responses extends {
              202: { content: { 'application/json': infer Result } };
            }
          ? Result
          : Responses extends {
                203: { content: { 'application/json': infer Result } };
              }
            ? Result
            : Responses extends {
                  206: { content: { 'application/json': infer Result } };
                }
              ? Result
              : Responses extends {
                    207: { content: { 'application/json': infer Result } };
                  }
                ? Result
                : void
    : void
>;

export type TApiReq = <Url extends TUrl, Method extends TMethod<Url>>(
  ...args: TApiReqArgs<Url, Method>
) => TApiReqResponse<Url, Method>;
