import React from 'react';
import {View,Text,TouchableOpacity,StyleSheet} from 'react-native';
import {useSessionStore} from '../store/sessionStore';
import {colors,spacing} from '../constants/theme';
import {formatMs} from '../utils/time';
export function LiveSessionScreen(){const {isPlaying,setPlaying,elapsedMs,activeTimeline,reset}=useSessionStore();return <View style={s.root}><Text style={s.title}>Live 4D Session</Text><Text style={s.movie}>{activeTimeline?.title}</Text><Text style={s.time}>{formatMs(elapsedMs)}</Text><TouchableOpacity style={s.main} onPress={()=>setPlaying(!isPlaying)}><Text style={s.mainText}>{isPlaying?'PAUSE EFFECTS':'START EFFECTS'}</Text></TouchableOpacity><TouchableOpacity style={s.stop} onPress={reset}><Text style={s.stopText}>Stop & Reset</Text></TouchableOpacity></View>;}
const s=StyleSheet.create({root:{flex:1,backgroundColor:colors.bg,padding:spacing.md,justifyContent:'center'},title:{color:colors.cyan,fontWeight:'800'},movie:{color:colors.text,fontSize:26,fontWeight:'900',marginTop:8},time:{color:colors.text,fontSize:56,fontWeight:'900',marginTop:20,textAlign:'center'},main:{backgroundColor:colors.cyan,padding:18,borderRadius:16,alignItems:'center',marginTop:30},mainText:{color:'#000',fontWeight:'900'},stop:{padding:14,alignItems:'center',marginTop:12},stopText:{color:colors.red,fontWeight:'800'}});
