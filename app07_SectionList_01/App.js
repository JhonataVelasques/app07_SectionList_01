import React from 'react';
import { View, Text, SectionList, TouchableOpacity, Alert, Platform, StyleSheet } from 'react-native';

// Dados dos alunos diretamente no código (evita problemas de importação JSON)
const dados_Alunos = [
  {
    "id": "1",
    "nome": "Maria",
    "curso": "ADS",
    "cpf": "123.456.789-00",
    "nascimento": "10/01/1986",
    "ano": "2022"
  },
  {
    "id": "2",
    "nome": "João",
    "curso": "ADS",
    "cpf": "234.567.890-11",
    "nascimento": "15/03/1990",
    "ano": "2023"
  },
  {
    "id": "3",
    "nome": "Pedro",
    "curso": "Info",
    "cpf": "345.678.901-22",
    "nascimento": "22/07/1995",
    "ano": "2021"
  },
  {
    "id": "4",
    "nome": "Ana",
    "curso": "ESOFT",
    "cpf": "456.789.012-33",
    "nascimento": "05/11/1988",
    "ano": "2024"
  },
  {
    "id": "5",
    "nome": "Carlos",
    "curso": "Info",
    "cpf": "567.890.123-44",
    "nascimento": "30/12/1992",
    "ano": "2023"
  },
  {
    "id": "6",
    "nome": "Beatriz",
    "curso": "ADS",
    "cpf": "678.901.234-55",
    "nascimento": "18/06/1989",
    "ano": "2022"
  }
];

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 50,
  },
  cabecalho: {
    backgroundColor: '#4CAF50',
    padding: 15,
    marginTop: 10,
    marginBottom: 5,
    borderRadius: 5,
  },
  cabecalhoTexto: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
  },
  item: {
    backgroundColor: '#ffffff',
    padding: 12,
    marginVertical: 4,
    marginHorizontal: 10,
    borderRadius: 5,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1,
  },
  itemTexto: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
  },
  tituloPrincipal: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
    color: '#333',
  },
  subtitulo: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
  }
});

function App() {
  // Organizar dados por curso para o SectionList
  const organizarPorCurso = () => {
    const cursosMap = new Map();
    
    dados_Alunos.forEach(aluno => {
      if (!cursosMap.has(aluno.curso)) {
        cursosMap.set(aluno.curso, []);
      }
      cursosMap.get(aluno.curso).push(aluno);
    });
    
    const sections = [];
    cursosMap.forEach((alunos, curso) => {
      sections.push({
        title: curso,
        data: alunos,
      });
    });
    
    return sections;
  };

  function mostrarDetalhes(aluno) {
    const mensagem = `CPF: ${aluno.cpf}\nNascimento: ${aluno.nascimento}\nAno: ${aluno.ano}`;

    if (Platform.OS === 'web') {
      window.alert(`${aluno.nome}\n\n${mensagem}`);
    } else {
      Alert.alert(aluno.nome, mensagem);
    }
  }

  function mostrarItem({ item }) {
    return (
      <TouchableOpacity 
        style={estilos.item}
        onPress={() => mostrarDetalhes(item)}
      >
        <Text style={estilos.itemTexto}>{item.nome}</Text>
      </TouchableOpacity>
    );
  }

  function mostrarCabecalhoLista({ section }) {
    return (
      <View style={estilos.cabecalho}>
        <Text style={estilos.cabecalhoTexto}>{section.title}</Text>
      </View>
    );
  }

  function extrairId(item) {
    return item.id;
  }

  const sections = organizarPorCurso();

  return (
    <View style={estilos.container}>
      <Text style={estilos.tituloPrincipal}>Lista de Alunos por Curso</Text>
      <Text style={estilos.subtitulo}>Clique no nome para ver detalhes</Text>
      
      <SectionList
        sections={sections}
        keyExtractor={extrairId}
        renderItem={mostrarItem}
        renderSectionHeader={mostrarCabecalhoLista}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

export default App;