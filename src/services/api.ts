import axios from 'axios';
const baseURL=process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000';
export const api=axios.create({baseURL,timeout:10000});
export const timelinesApi={list:(movieId?:string)=>api.get('/timelines',{params:{movieId}}).then(r=>r.data),get:(id:string)=>api.get(`/timelines/${id}`).then(r=>r.data),create:(p:any)=>api.post('/timelines',p).then(r=>r.data)};
export const roomsApi={get:(id:string)=>api.get(`/rooms/${id}`).then(r=>r.data),save:(p:any)=>api.post('/rooms',p).then(r=>r.data)};
export const devicesApi={test:(id:string)=>api.post(`/devices/${id}/test`).then(r=>r.data)};
