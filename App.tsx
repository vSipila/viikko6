import { useState } from 'react';
import { Text, View, Button, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarcode] = useState(null);

  if (!permission) return <View />;

  if (!permission.granted) {

    return (

      <View style={styles.center}>
        <Text>Anna lupa</Text>
        <Button title="Anna lupa" onPress={requestPermission} />
      </View>
    );

  }


  if (barcode) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>barcode: {barcode}</Text>
        <Button title="Scan again" onPress={() => setBarcode(null)} />
      </View>
    );
  }



  return (
    <CameraView
      style={StyleSheet.absoluteFillObject}
      barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8'] }}
      onBarcodeScanned={(result) => setBarcode(result.data)}
    />
  );
}


const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    marginBottom: 20,
  },
});
