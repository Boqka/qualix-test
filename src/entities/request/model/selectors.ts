import { requestsSlice } from './requestsSlice';

type StateWithRequests = {
  requests: ReturnType<typeof requestsSlice.reducer>;
};

export const selectAllRequests = (state: StateWithRequests) => state.requests.items;

export const selectRequestById = (id: string) => (state: StateWithRequests) =>
  state.requests.items.find((r) => r.id === id);
