import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('login');
  const [mobile, setMobile] = useState('');
  const [pickup, setPickup] = useState('Pune Station');
  const [drop, setDrop] = useState('Hinjewadi');
  const [km, setKm] = useState('16');
  const [vehicle, setVehicle] = useState(25);
  const fare = (parseFloat(km) || 0) * vehicle;
  const driverShare = fare * 0.9;
  const ownerShare = fare * 0.1;

  if (screen === 'login') return (
    <ScrollView style={s.c}>
      <View style={s.tri}><View style={[s.b,{backgroundColor:'#f97316'}]}/><View style={[s.b,{backgroundColor:'#fff'}]}/><View style={[s.b,{backgroundColor:'#16a34a'}]}/></View>
      <Text style={s.title}>🚕 Hindustani Taxi</Text>
      <Text style={s.sub}>23 भाषा • भारतभर सेवा</Text>
      <TextInput style={s.in} placeholder="मोबाईल नंबर" keyboardType="phone-pad" value={mobile} onChangeText={setMobile}/>
      <TouchableOpacity style={s.btn}><Text style={s.bt}>OTP पाठवा</Text></TouchableOpacity>
      <TouchableOpacity style={s.btn2} onPress={()=>setScreen('passenger')}><Text style={s.bt}>👤 प्रवासी डेमो</Text></TouchableOpacity>
      <TouchableOpacity style={s.btn2} onPress={()=>setScreen('driver')}><Text style={s.bt}>🚗 ड्रायव्हर डेमो</Text></TouchableOpacity>
      <TouchableOpacity style={s.btn2} onPress={()=>setScreen('admin')}><Text style={s.bt}>🛡️ ॲडमिन डेमो</Text></TouchableOpacity>
    </ScrollView>
  );

  if (screen === 'passenger') return (
    <ScrollView style={s.c}>
      <Text style={s.title}>👤 प्रवासी</Text>
      <Text style={s.card}>💰 वॉलेट: ₹1000</Text>
      <TextInput style={s.in} value={pickup} onChangeText={setPickup} placeholder="पिकअप"/>
      <TextInput style={s.in} value={drop} onChangeText={setDrop} placeholder="ड्रॉप"/>
      <TextInput style={s.in} value={km} onChangeText={setKm} keyboardType="numeric" placeholder="km"/>
      <View style={s.row}>
        <TouchableOpacity style={s.chip} onPress={()=>setVehicle(20)}><Text>Auto ₹20/km</Text></TouchableOpacity>
        <TouchableOpacity style={s.chip} onPress={()=>setVehicle(22)}><Text>Non-AC ₹22/km</Text></TouchableOpacity>
        <TouchableOpacity style={s.chip} onPress={()=>setVehicle(25)}><Text>AC ₹25/km</Text></TouchableOpacity>
      </View>
      <Text style={s.card}>भाडे: ₹{fare}{'\n'}ड्रायव्हर 90%: ₹{driverShare}{'\n'}मालक 10%: ₹{ownerShare}</Text>
      <Text style={s.card}>पेमेंट: UPI / Wallet / Cash</Text>
      <TouchableOpacity style={s.btn}><Text style={s.bt}>🚕 टॅक्सी बुक करा</Text></TouchableOpacity>
      <TouchableOpacity onPress={()=>setScreen('login')}><Text style={s.link}>← मागे</Text></TouchableOpacity>
    </ScrollView>
  );

  if (screen === 'driver') return (
    <ScrollView style={s.c}>
      <Text style={s.title}>🚗 ड्रायव्हर</Text>
      <Text style={s.card}>✅ Verified{'\n'}पूर्ण राईड: 12{'\n'}कमाई: ₹4320{'\n'}मालक 10% बाकी: ₹480</Text>
      <Text style={s.card}>KYC:{'\n'}गाडी नंबर{'\n'}DL + फोटो{'\n'}PUC + फोटो{'\n'}Insurance + फोटो</Text>
      <TouchableOpacity style={s.btn}><Text style={s.bt}>✅ राईड पूर्ण करा</Text></TouchableOpacity>
      <TouchableOpacity onPress={()=>setScreen('login')}><Text style={s.link}>← मागे</Text></TouchableOpacity>
    </ScrollView>
  );

  return (
    <ScrollView style={s.c}>
      <Text style={s.title}>🛡️ ॲडमिन</Text>
      <Text style={s.card}>KYC मंजूर / नाकार{'\n'}EXPIRED कागदपत्रे{'\n'}10% कमिशन मंजुरी{'\n'}पैसे काढणे मंजूर{'\n'}सर्व हिशेब</Text>
      <TouchableOpacity style={s.btn}><Text style={s.bt}>✅ मंजूर करा</Text></TouchableOpacity>
      <TouchableOpacity onPress={()=>setScreen('login')}><Text style={s.link}>← मागे</Text></TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  c:{flex:1,padding:20,backgroundColor:'#fff7ed',marginTop:40},
  tri:{flexDirection:'row',height:12,marginBottom:20},
  b:{flex:1},
  title:{fontSize:30,fontWeight:'bold',textAlign:'center',marginVertical:12},
  sub:{textAlign:'center',marginBottom:20},
  in:{borderWidth:1,borderColor:'#ccc',borderRadius:10,padding:14,marginVertical:8,backgroundColor:'#fff'},
  btn:{backgroundColor:'#f97316',padding:16,borderRadius:10,marginVertical:8},
  btn2:{backgroundColor:'#16a34a',padding:16,borderRadius:10,marginVertical:8},
  bt:{color:'#fff',textAlign:'center',fontWeight:'bold',fontSize:16},
  card:{backgroundColor:'#fff',padding:16,borderRadius:10,marginVertical:8,fontSize:16,lineHeight:24},
  row:{flexDirection:'row',flexWrap:'wrap',gap:8,marginVertical:8},
  chip:{backgroundColor:'#ffedd5',padding:10,borderRadius:20},
  link:{textAlign:'center',margin:20,fontSize:16}
});
