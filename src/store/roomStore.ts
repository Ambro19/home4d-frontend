import {create} from 'zustand';
import {Device,Room} from '../types';
import {mockRoom} from '../utils/mockData';
interface S{room:Room;testingDeviceId:string|null;setCalibration:(ms:number)=>void;setFanPower:(v:number)=>void;toggleDevice:(id:string)=>void;setTesting:(id:string|null)=>void;updateDevice:(id:string,patch:Partial<Device>)=>void;}
export const useRoomStore=create<S>((set)=>({room:mockRoom,testingDeviceId:null,setCalibration:(calibrationDelayMs)=>set((s)=>({room:{...s.room,calibrationDelayMs}})),setFanPower:(fanPower)=>set((s)=>({room:{...s.room,fanPower}})),toggleDevice:(id)=>set((s)=>({room:{...s.room,devices:s.room.devices.map((d)=>d.id===id?{...d,isConnected:!d.isConnected}:d)}})),setTesting:(testingDeviceId)=>set({testingDeviceId}),updateDevice:(id,patch)=>set((s)=>({room:{...s.room,devices:s.room.devices.map((d)=>d.id===id?{...d,...patch}:d)}}))}));
