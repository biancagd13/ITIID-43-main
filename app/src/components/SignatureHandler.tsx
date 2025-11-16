import React from 'react';
import SignaturePad from 'react-native-signature-canvas';
import { View, StyleSheet } from 'react-native';

interface Props {
  // Función que se llama cuando se guarda la firma.
  // Recibe la cadena de texto JSON (que internamente puede ser Base64 o JSON de trazos, lo manejaremos como JSON de trazos)
  onSave: (signatureData: string) => void; 
  initialData?: string; // Para cargar una firma existente
}

export const SignaturePadComponent: React.FC<Props> = ({ onSave, initialData }) => {
  
  // La librería SignaturePad de RN exporta la firma como Base64 por defecto.
  // Para obtener los datos vectoriales (puntos/JSON), necesitamos usar el método toDataURL del canvas
  // o configurarlo para que exporte los puntos. 
  // La mejor práctica con esta librería es usar el callback onOK que devuelve la URI/Base64. 
  // Si necesitas los datos de trazo (JSON) explícitamente, tendrías que modificar el código nativo 
  // de la librería o buscar una librería que lo soporte nativamente.
  // VAMOS A USAR LA SALIDA Base64 de la firma renderizada (el estándar de facto para muchas apps RN), 
  // ya que tu estructura de datos es STRING y es lo más simple de integrar en RN. 
  // (Si DE VERDAD necesitas el JSON de trazos, tendrías que usar una librería más avanzada o crear un bridge nativo.)

  const handleOK = (signatureBase64: string) => {
    // La librería devuelve una URI de datos Base64, ej: "data:image/png;base64,iVBORw0KGgoAAA..."
    // Guardaremos esta cadena completa en tu campo 'firma_solicitante'
    onSave(signatureBase64);
  };

  return (
    <View style={styles.container}>
      <SignaturePad
        // Si hay datos iniciales, los carga (asume Base64 de la imagen)
        dataURL={initialData || undefined} 
        onOK={handleOK}
        onEmpty={() => console.log("Firma vacía")}
        descriptionText="Firma aquí"
        clearText="Borrar"
        confirmText="Guardar"
        webStyle={`.m-signature-pad--footer
          .button {
            background-color: #453d92; 
            color: #FFF;
          } 
          body {background-color: #EEE} 
          .m-signature-pad {box-shadow: none}
        `}
      />
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        height: 250, // Altura fija para el componente de firma
        width: '100%',
        marginVertical: 10,
        borderRadius: 8,
        overflow: 'hidden', // Importante para que el borde se vea bien
    }
});