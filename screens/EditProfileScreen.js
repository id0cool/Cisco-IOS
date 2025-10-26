import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    Image,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    Alert,
    Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';


export default function EditProfileScreen() { 
    return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Título principal */}
        <Text style={styles.mainTitle}>.</Text>
        <Text style={styles.mainTitle}>Cisco IOS AF3</Text>
        <Text style={styles.subtitle}>Almacenaje, memoria y archivos</Text>

        {/* Definición del sistema operativo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>¿Qué tipos de memorias y sistemas de archivos manejan y cómo operan? </Text>
          <View style={styles.bulletContainer}>
            <Text style={styles.bullet}>• RAM (Random Access Memory): </Text>
          </View>
          <Text style={styles.paragraph}>
            Es una memoria volátil que almacena la configuración en ejecución, las tablas de enrutamiento y los procesos activos. Se borra al reiniciar el dispositivo.
          </Text>
          <View style={styles.bulletContainer}>
            <Text style={styles.bullet}>• Flash: </Text>
          </View>
          <Text style={styles.paragraph}>
            Es una memoria no volátil que se utiliza para almacenar la imagen del sistema operativo Cisco IOS y archivos de configuración de respaldo. La información persiste incluso después de un reinicio. 
          </Text>
                    <View style={styles.bulletContainer}>
            <Text style={styles.bullet}>• NVRAM (Non-Volatile RAM): </Text>
          </View>
          <Text style={styles.paragraph}>
            Es una memoria no volátil que almacena el archivo de configuración de inicio (startup-config), el cual se carga cuando el dispositivo arranca. 
          </Text>
          <View style={styles.bulletContainer}>
            <Text style={styles.bullet}>• ROM (Read-Only Memory): </Text>
          </View>
          <Text style={styles.paragraph}>
            Contiene el programa de arranque (bootstrap) que se utiliza para inicializar el dispositivo y cargar el sistema operativo desde la Flash o la RAM. 
          </Text>
        </View>

        {/* Componentes y funciones */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Errores en la administracion memoria</Text>
          <Text style={styles.paragraph}>
            Los dispositivos de red de Cisco tienen una clasificacion dependiendo de la gravedad del error que se produzca en la administracion de memoria.
          </Text>
          <Text style={styles.paragraph}>
            Catastrófico: Circunstancias bastante comunes provocan que todo el sistema falle, que un subsistema importante deje de funcionar o que otros dispositivos de la red se interrumpan. No existe solución alternativa. Ejemplo: El enrutador se bloquea cuando ingresa el comando -isdn bind-l3iua-backhaul dpnss-.
          </Text>
          <Text style={styles.paragraph}>
            Moderado: Las cosas fallan en circunstancias inusuales, o algunas funciones menores no funcionan en absoluto, o fallan pero existe una solución alternativa de bajo impacto. Este es el nivel más alto para errores de documentación. Ejemplo : LAT no funciona a menos que tenga una dirección IP en la interfaz.
          </Text>
         <Text style={styles.paragraph}>
           Severo: Las funciones importantes no se pueden utilizar y no hay solución alternativa, pero las demás funciones y el resto de la red funcionan normalmente. Ejemplo: se ignoran las direcciones IP auxiliares.
          </Text>
          <Text style={styles.paragraph}>
            Menor: Los sistemas fallan en circunstancias muy inusuales, pero el funcionamiento se recupera prácticamente sin intervención. Los usuarios no necesitan instalar soluciones alternativas y el impacto en el rendimiento es aceptable. Ejemplo : El primer segmento de cada conexión TCP siempre se retransmite
          </Text>
         <Text style={styles.paragraph}>
           Cosmético: El defecto no causa ningún efecto perjudicial real sobre la funcionalidad del sistema. Ejemplo: La palabra "conexión" está escrita incorrectamente "conexión" en una pantalla.
          </Text>
         <Text style={styles.paragraph}>
            Realce: Esto representa una solicitud de una nueva funcionalidad o de una mejora de una característica que se ofrece actualmente.
          </Text>
        </View>

        {/* Archivos principales */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Estado de los problemas de memoria</Text>
          <Text style={styles.paragraph}>
             El estado puede cambiar con frecuencia a lo largo del ciclo de vida de un error. Por ejemplo, si el estado es Solucionado, lo más probable es que el error se solucione en una nueva versión del software, como se muestra en las versiones corregidas conocidas.
          </Text>
          <View style={styles.subsection}>
            <Text style={styles.subsectionTitle}>• Abierto:</Text>
            <Text style={styles.paragraph}>
              El error no se ha solucionado
            </Text>
          </View>
            <View style={styles.subsection}>
            <Text style={styles.subsectionTitle}>• Fijado:</Text>
            <Text style={styles.paragraph}>
              El error se ha corregido
            </Text>
          </View>
             <View style={styles.subsection}>
            <Text style={styles.subsectionTitle}>• Otro:</Text>
            <Text style={styles.paragraph}>
              El error es u duplicado de otro error
            </Text>
          </View>
            <View style={styles.subsection}>
            <Text style={styles.subsectionTitle}>• Finalizado:</Text>
            <Text style={styles.paragraph}>
              Se tomo la desicion de no corregir el error
            </Text>
          </View>

        </View>

        {/* Interfaz de Usuario */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Diferencia entre los sistemas operativos de redes</Text>
          <Text style={styles.paragraph}>
            •	Cisco IOS : Se encuentra en redes sin fronteras (es decir, redes que permiten que cualquier persona, en cualquier lugar y con cualquier dispositivo, se conecte a una red corporativa). Por ejemplo, un router Cisco serie 3900 ISR2 ejecuta Cisco IOS.
          </Text>
          <Text style={styles.paragraph}>
            •	Cisco NX-OS : Se encuentra en los switches Cisco Nexus ubicados en centros de datos. Por ejemplo, un switch Cisco Nexus de la serie 7000 ejecuta Cisco NX-OS.
          </Text>
          <Text style={styles.paragraph}>
            •	Cisco IOS-XR : Disponible en routers de proveedores de servicios Cisco. Por ejemplo, un router Cisco XR serie 12000 ejecuta Cisco IOS-XR. 
          </Text>
            <Text style={styles.paragraph}>
            Durante un tiempo, dentro de Cisco, hubo tres grupos organizativamente separados que desarrollaron estos sistemas operativos. Afortunadamente, estos tres grupos se han consolidado bajo una unidad organizativa común dentro de Cisco. Esta consolidación organizativa ya ha generado una mayor coherencia entre estos diversos sistemas operativos. Sin embargo, aún existen diferencias significativas.
          </Text>
        </View>

        {/* Sistema de archivos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sistema de Archivos</Text>
          <Text style={styles.paragraph}>
            Visualización de los sistemas de archivos disponibles: Para mostrar los sistemas de archivos disponibles en su conmutador, utilice el comando EXEC privilegiado show file systems como se muestra en este ejemplo:-Visualización de información sobre archivos en un sistema de archivos-.
          </Text>
          <Text style={styles.paragraph}>
            Puede ver una lista del contenido de un sistema de archivos antes de manipularlo. Por ejemplo, antes de copiar un nuevo archivo de configuración a la memoria flash, conviene verificar que el sistema de archivos no contenga ya un archivo de configuración con el mismo nombre. De igual forma, antes de copiar un archivo de configuración flash a otra ubicación, conviene verificar su nombre para usarlo en otro comando.
          </Text>
        </View>

        {/* Espacio al final */}
        <View style={styles.footer} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 20,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  section: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff6b6b',
    marginBottom: 12,
  },
  subsection: {
    marginTop: 12,
    marginBottom: 8,
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  paragraph: {
    fontSize: 15,
    color: '#444',
    lineHeight: 24,
    marginBottom: 12,
    textAlign: 'justify',
  },
  bulletContainer: {
    marginLeft: 12,
    marginBottom: 12,
  },
  bullet: {
    fontSize: 15,
    color: '#444',
    lineHeight: 24,
    marginBottom: 6,
  },
  footer: {
    height: 30,
  },
   image: {
    width: 100,        // Ancho fijo
    height: 100,       // Alto fijo
    borderRadius: 50,  // Para hacerla circular (opcional)
  },


});


