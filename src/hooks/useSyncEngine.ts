import {useEffect,useRef} from 'react';
import {SyncEngine} from '../services/syncEngine';
import {deviceManager} from '../services/deviceManager';
import {useSessionStore} from '../store/sessionStore';
export function useSyncEngine(){const ref=useRef<SyncEngine|null>(null);const {activeTimeline,room,intensity,waterEnabled,strobeEnabled,isPlaying}=useSessionStore();useEffect(()=>{if(!ref.current)ref.current=new SyncEngine((e)=>{deviceManager.execute(e,room.devices,intensity,{waterEnabled,strobeEnabled});});},[]);useEffect(()=>{const eng=ref.current;if(!eng)return;if(isPlaying&&activeTimeline)eng.start(activeTimeline.effects,room.calibrationDelayMs);else eng.pause();return ()=>eng.pause();},[isPlaying,activeTimeline,room.calibrationDelayMs]);return ref;}
