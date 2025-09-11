import { StyleSheet, Text, Touchable, TouchableOpacity, View, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useState, useEffect } from 'react';
import api from '../componentes/Api';

export default function TelCad() {
  
  const navigation = useNavigation();

  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [saldo, setSaldo] = useState('');
  return (
    <View style={styles.container}>
        <Text>Cadastro de Cliente</Text>

        <View>
            <TextInput
                placeholder="Digite seu nome"
                value="{nome}"
                onChangeText={(value)=> setNome(value)}
            />
            <TextInput
                placeholder="Digite seu CPF"
                value="{cpf}"
                onChangeText={(value)=> setCpf(value)}
            />
            <TextInput
                placeholder="Digite seu Saldo"
                value="{saldo}"
                onChangeText={(value)=> setSaldo(value)}
            />

            <TouchableOpacity style={styles.btn}>
                <Text style={styles.txtbtn} onPress={async ()=> {
                    try{
                        const resp = await api.post('clientes', {
                            nome: nome,
                            cpf:cpf,
                            saldo: saldo
                        });
                        alert(JSON.stringify(resp.data.message));
                        navigation.navigate('ListarClientes' as never);
                    }
                    catch{
                        alert("Deu Merda Burro")
                    }
                }}
                >Cadastrar</Text>
            </TouchableOpacity>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo:{
    fontSize:35,
    fontWeight:'bold'
  },
  bloco:{
  width:'100%'
  },
  btn:{
    backgroundColor:'gray',
    marginLeft:'10%',
    marginRight:'10%',
    marginTop:20,
    padding:20,
    borderRadius:20
  },
  txtbtn:{
    textAlign:'center',
    fontSize:20,
    color:'white'
  }
});
