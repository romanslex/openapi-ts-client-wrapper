import { TApiReq } from './wrapper';

const apiReq: TApiReq = async (url, method, options) => {
  return {} as any;
};

apiReq('/api/users', 'get', {
  cookie: { 'get-cookie': '' },
  header: { 'X-Common-Header': '' },
  query: { queryParam: '' },
});
