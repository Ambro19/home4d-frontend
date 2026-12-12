import React from 'react';
import {TouchableOpacity,Text,StyleSheet} from 'react-native';
import {Effect} from '../types';
import {colors} from '../constants/theme';
import {formatMs} from '../utils/time';
const map:Record<string,string>={wind:colors.cyan,light:colors.yellow,bass:colors.purple,mist:colors.blue,strobe:'#FF6B9D'};
export function EffectBlock({effect,selected,onPress,width}:{effect:Effect;selected:boolean;onPress:()=>void;width:number}){return <TouchableOpacity onPress={onPress} style={[s.block,{backgroundColor:map[effect.type],opacity:selected?1:0.75,borderWidth:selected?2:0,borderColor:'#fff',width}]}><Text style={s.label}>{effect.type.toUpperCase()} {effect.intensity}%</Text><Text style={s.time}>{formatMs(effect.startTimeMs)}</Text></TouchableOpacity>;}
const s=StyleSheet.create({block:{height:44,borderRadius:8,padding:6,justifyContent:'center'},label:{color:'#000',fontWeight:'800',fontSize:11},time:{color:'#000',fontSize:10}});
