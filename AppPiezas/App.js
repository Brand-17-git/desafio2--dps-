import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  FlatList, 
  SafeAreaView,
  Modal // Importado para que tu compañero lo use
} from 'react-native';

export default function App() {
  // ==========================================
  // --- ESTADOS LÓGICOS ( Brandon - 60% ) ---
  // ==========================================
  const [piezas, setPiezas] = useState([]);
  const [nombre, setNombre] = useState('');
  const [marca, setMarca] = useState('');
  const [serie, setSerie] = useState('');
  const [precio, setPrecio] = useState('');
  const [fecha, setFecha] = useState('');
  const [mostrarFormulario, setMostrarFormulario] = useState(false);

  // ------------------------------------------
  // TRABAJO DE COMPAÑERO: Estados para el Modal
  // (Debe usarlos para mostrar el detalle de la pieza)
  // ------------------------------------------
  const [modalVisible, setModalVisible] = useState(false);
  const [piezaSeleccionada, setPiezaSeleccionada] = useState(null);

  // ==========================================
  // --- FUNCIONALIDAD CORE ( Brandon ) ---
  // ==========================================
  const guardarPieza = () => {
    if (!nombre || !marca || !serie || !precio || !fecha) {
      Alert.alert("Error", "Todos los campos son obligatorios");
      return;
    }

    const nuevaPieza = {
      id: Date.now().toString(),
      nombre, marca, serie, precio, fecha
    };

    // Ordenar automáticamente por fecha
    const listaNueva = [...piezas, nuevaPieza].sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
    
    setPiezas(listaNueva);
    limpiarFormulario();
    setMostrarFormulario(false);
    Alert.alert("Éxito", "Pieza registrada correctamente");
  };

  const eliminarPieza = (id) => {
    Alert.alert(
      "Eliminar", "¿Estás seguro?",
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Eliminar", onPress: () => setPiezas(piezas.filter(p => p.id !== id)) }
      ]
    );
  };

  const limpiarFormulario = () => {
    setNombre(''); setMarca(''); setSerie(''); setPrecio(''); setFecha('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ---------------------------------------------------------
          TRABAJO DE COMPAÑERO: Estilizar el encabezado 
          (Puedes cambiar colores o fuentes en el objeto styles)
          --------------------------------------------------------- */}
      <Text style={styles.mainTitle}>Piezas Vehículo</Text>

      {!mostrarFormulario && (
        <TouchableOpacity style={styles.btnAgregar} onPress={() => setMostrarFormulario(true)}>
          <Text style={styles.btnText}>+ Nueva Pieza</Text>
        </TouchableOpacity>
      )}

      {mostrarFormulario && (
        <View style={styles.formularioCard}>
          <Text style={styles.formTitle}>Registro de datos</Text>
          <Text style={styles.label}>Pieza:</Text>
          <TextInput style={styles.input} value={nombre} onChangeText={setNombre} />
          <Text style={styles.label}>Marca:</Text>
          <TextInput style={styles.input} value={marca} onChangeText={setMarca} />
          <Text style={styles.label}>No. Serie:</Text>
          <TextInput style={styles.input} value={serie} onChangeText={setSerie} />
          <Text style={styles.label}>Fecha (AAAA-MM-DD):</Text>
          <TextInput style={styles.input} value={fecha} onChangeText={setFecha} />
          <Text style={styles.label}>Precio ($):</Text>
          <TextInput style={styles.input} value={precio} onChangeText={setPrecio} keyboardType="numeric" />

          <View style={styles.row}>
            <TouchableOpacity style={[styles.btnAction, styles.btnGuardar]} onPress={guardarPieza}>
              <Text style={styles.btnText}>Guardar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.btnAction, styles.btnCancelar]} onPress={() => setMostrarFormulario(false)}>
              <Text style={styles.btnText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* LISTADO PRINCIPAL */}
      <View style={styles.listaContainer}>
        {piezas.length === 0 ? (
          <Text style={styles.noData}>No hay piezas, Agregue una</Text>
        ) : (
          <FlatList
            data={piezas}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              /* ---------------------------------------------------------
                 TRABAJO DE COMPAÑERO: 
                 1. Al presionar este View, debe abrirse el Modal.
                 2. Usar setPiezaSeleccionada(item) y setModalVisible(true).
                 --------------------------------------------------------- */
              <TouchableOpacity 
                style={styles.itemLista}
                onPress={() => {
                  setPiezaSeleccionada(item);
                  setModalVisible(true);
                }}
              >
                <View style={styles.itemInfo}>
                  <Text style={styles.itemNombre}>{item.nombre}</Text>
                  <Text style={styles.itemFecha}>{item.fecha}</Text>
                </View>
                <TouchableOpacity style={styles.btnEliminar} onPress={() => eliminarPieza(item.id)}>
                  <Text style={styles.btnEliminarText}>Eliminar</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            )}
          />
        )}
      </View>

      {/* ---------------------------------------------------------
          TRABAJO DE COMPAÑERO: IMPLEMENTAR EL MODAL AQUÍ
          Debe mostrar: Nombre, Marca, Serie, Precio y Fecha.
          --------------------------------------------------------- */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalTitle}>Detalles de la Pieza</Text>
            {piezaSeleccionada && (
              <View>
                <Text>Tipo: {piezaSeleccionada.nombre}</Text>
                <Text>Marca: {piezaSeleccionada.marca}</Text>
                <Text>Serie: {piezaSeleccionada.serie}</Text>
                <Text>Precio: ${piezaSeleccionada.precio}</Text>
                <Text>Fecha: {piezaSeleccionada.fecha}</Text>
              </View>
            )}
            <TouchableOpacity
              style={[styles.btnAction, {marginTop: 20}]}
              onPress={() => setModalVisible(false)}
            >
              <Text>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // ---------------------------------------------------------
  // TRABAJO DE COMPAÑERO: Mejorar colores y márgenes aquí
  // ---------------------------------------------------------
  container: { flex: 1, backgroundColor: '#FFF', paddingHorizontal: 20, paddingTop: 40 },
  mainTitle: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginVertical: 20 },
  btnAgregar: { borderWidth: 1, padding: 12, alignItems: 'center', marginBottom: 20 },
  formularioCard: { borderWidth: 1, padding: 15, backgroundColor: '#f9f9f9' },
  formTitle: { textAlign: 'center', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  label: { fontSize: 14, fontWeight: 'bold' },
  input: { borderWidth: 1, padding: 8, marginBottom: 12, backgroundColor: '#fff' },
  row: { flexDirection: 'row', justifyContent: 'space-around' },
  btnAction: { borderWidth: 1, paddingVertical: 10, paddingHorizontal: 25 },
  btnText: { fontSize: 16 },
  listaContainer: { flex: 1, marginTop: 10 },
  itemLista: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, padding: 15, marginBottom: 10, borderRadius: 5 },
  itemInfo: { flex: 1 },
  itemNombre: { fontSize: 18, fontWeight: 'bold' },
  itemFecha: { fontSize: 14, color: '#666' },
  btnEliminar: { backgroundColor: '#ff4444', padding: 10, borderRadius: 5 },
  btnEliminarText: { color: '#fff', fontWeight: 'bold' },
  noData: { textAlign: 'center', marginTop: 50, fontSize: 16, color: '#999' },
  
  // Estilos base para el Modal (Él puede mejorarlos)
  centeredView: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalView: { backgroundColor: 'white', padding: 35, borderRadius: 10, width: '80%', elevation: 5 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15 }
});