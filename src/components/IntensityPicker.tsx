import React from 'react';
import {View,TouchableOpacity,Text,StyleSheet} from 'react-native';
import {Intensity} from '../types';
import {colors} from '../constants/theme';
const opts:{id:Intensity;label:string}[]=[{id:'chill',label:'Chill'},{id:'normal',label:'Normal'},{id:'full',label:'Full 4DX Mode'}];
export function IntensityPicker({value,onChange}:{value:Intensity;onChange:(v:Intensity)=>void}){return <View style={s.wrap}>{opts.map(o=><TouchableOpacity key={o.id} onPress={()=>onChange(o.id)} style={[s.pill,value===o.id&&s.active]}><Text style={[s.text,value===o.id&&s.activeText]}>{o.label}</Text></TouchableOpacity>)}</View>;}
const s=StyleSheet.create({wrap:{flexDirection:'row',gap:8},pill:{flex:1,paddingVertical:10,borderRadius:999,backgroundColor:colors.surface2,alignItems:'center',borderWidth:1,borderColor:colors.border},active:{backgroundColor:colors.cyan},text:{color:colors.text,fontWeight:'700'},activeText:{color:'#000'}});
