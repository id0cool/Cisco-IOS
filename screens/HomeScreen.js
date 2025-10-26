// screens/HomeScreen.js
import React from 'react';
import {
  SafeAreaView, View, Text, TextInput, StyleSheet,
  ScrollView, TouchableOpacity, Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';


export default function HomeScreen() {
  return (
      <ScrollView style={styles.container}>
        <View style={styles.content}>
          {/* Título principal */}
          <Text style={styles.mainTitle}>.</Text>
          <Text style={styles.mainTitle}>Cisco IOS AF1</Text>
          <Text style={styles.subtitle}>Arquitectura, desempeño y tipos de sistemas operativos</Text>
  
          {/* Introducción */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Introducción</Text>
            <Text style={styles.paragraph}>
              Cisco IOS (Sistema Operativo de Interred) es el sistema operativo propietario que ejecuta routers y switches de Cisco, proporcionando funciones como enrutamiento, conmutación, gestión y seguridad para la infraestructura de red. Se caracteriza por su interfaz de línea de comandos (CLI) modal, su arquitectura modular y su capacidad para adaptarse a las tecnologías cambiantes mediante actualizaciones dinámicas de software.
            </Text>
          </View>
  
          {/* Definición del sistema operativo */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Definición del Sistema Operativo</Text>
            <Text style={styles.paragraph}>
              Cisco se creó en 1984 por Leonard Bosack y Sandy Lerner, quienes fundaron la empresa en San Francisco, California, en el centro de Silicon Valley. Ellos eran científicos informáticos de la Universidad de Stanford.
            </Text>
            <Text style={styles.paragraph}>
              El Cisco IOS se creó en 1985. Fue escrito por William Yeager y proporcionó la funcionalidad de enrutamiento y conmutación necesaria para las aplicaciones de red.
            </Text>
          </View>
  
          {/* Componentes y funciones */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>¿Cuáles son los componentes y funciones del sistema operativo?</Text>
            <Text style={styles.paragraph}>
              Los sistemas operativos de red son similares al sistema operativo de una PC. Mediante una GUI, un sistema operativo de PC permite que el usuario realice lo siguiente:
            </Text>
            <View style={styles.bulletContainer}>
              <Text style={styles.bullet}>• Utilice un mouse para hacer selecciones y ejecutar programas.</Text>
              <Text style={styles.bullet}>• Introduzca texto y comandos de texto.</Text>
              <Text style={styles.bullet}>• Vea resultados en un monitor.</Text>
            </View>
            <Text style={styles.paragraph}>
              Un sistema operativo basado en CLI como el Cisco IOS en un switch o router, permite que un técnico de red realice lo siguiente:
            </Text>
            <View style={styles.bulletContainer}>
              <Text style={styles.bullet}>• Utilice un teclado para ejecutar programas de red basados en la CLI.</Text>
              <Text style={styles.bullet}>• Utilice un teclado para introducir texto y comandos basados en texto.</Text>
              <Text style={styles.bullet}>• Vea resultados en un monitor.</Text>
            </View>
            <Text style={styles.paragraph}>
              Los dispositivos de red de Cisco ejecutan versiones especiales de Cisco IOS. La versión de IOS depende del tipo de dispositivo que se utilice y de las características necesarias. Si bien todos los dispositivos traen un IOS y un conjunto de características predeterminados, es posible actualizar el conjunto de características o la versión de IOS para obtener capacidades adicionales.
            </Text>
          </View>
  
          {/* Archivos principales */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Archivos Principales</Text>
            <Text style={styles.paragraph}>
              Los archivos principales de Cisco IOS son: la imagen del sistema operativo, que se almacena en la memoria flash; el archivo de configuración de inicio (startup-config), que se guarda en la NVRAM; y el archivo de configuración en ejecución (running-config), que reside en la memoria RAM.
            </Text>
            
            <View style={styles.subsection}>
              <Text style={styles.subsectionTitle}>• Imagen del sistema operativo (IOS image):</Text>
              <Text style={styles.paragraph}>
                Es el software principal del sistema operativo y se almacena en la memoria flash. Esta es una memoria de estado sólido que guarda el sistema operativo de forma permanente.
              </Text>
            </View>
  
            <View style={styles.subsection}>
              <Text style={styles.subsectionTitle}>• Archivo de configuración de inicio (startup-config):</Text>
              <Text style={styles.paragraph}>
                Es la configuración que se carga cuando el dispositivo se enciende. Se almacena en la NVRAM, que es una memoria no volátil, por lo que conserva la información incluso cuando el dispositivo se apaga.
              </Text>
            </View>
  
            <View style={styles.subsection}>
              <Text style={styles.subsectionTitle}>• Archivo de configuración en ejecución (running-config):</Text>
              <Text style={styles.paragraph}>
                Es la configuración activa que se está utilizando actualmente. Se carga en la RAM, que es una memoria volátil, por lo que la configuración se pierde si el dispositivo se reinicia.
              </Text>
            </View>
  
            <View style={styles.subsection}>
              <Text style={styles.subsectionTitle}>• Memoria ROM (Read-Only Memory):</Text>
              <Text style={styles.paragraph}>
                Contiene un microcódigo básico de inicio y se utiliza como último recurso si no se encuentra una imagen de IOS en la memoria flash.
              </Text>
            </View>
          </View>
  
          {/* Interfaz de Usuario */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Interfaz de Usuario</Text>
            <Text style={styles.paragraph}>
              Una GUI como Windows, macOS, Linux KDE, Apple iOS o Android le permite al usuario interactuar con el sistema utilizando un entorno de iconos gráficos, menús y ventanas. La GUI es más fácil de usar y requiere menos conocimiento de la estructura de comandos subyacente que controla el sistema. Por este motivo, muchas personas prefieren los entornos GUI.
            </Text>
            <Text style={styles.paragraph}>
              Sin embargo, las GUI no siempre pueden proporcionar todas las funcionalidades que hay disponibles en la CLI. Las GUI también pueden fallar, colapsar o simplemente no operar como se les indica. Por eso, se suele acceder a los dispositivos de red mediante una CLI. La CLI consume menos recursos y es muy estable en comparación con una GUI.
            </Text>
            <Text style={styles.paragraph}>
              La familia de sistemas operativos de red utilizados en muchos dispositivos Cisco se llama Cisco Internetwork Operating System (IOS). Cisco IOS se utiliza en muchos routers y switches de Cisco, independientemente del tipo o tamaño del dispositivo. Cada router o tipo de switch de dispositivo utiliza una versión diferente de Cisco IOS. Otros sistemas operativos de Cisco incluyen IOS XE, IOS XR y NX-OS.
            </Text>
          </View>
  
          {/* Sistema de archivos */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Sistema de Archivos</Text>
            <Text style={styles.paragraph}>
              Cisco IOS tiene un sistema de archivos llamado Cisco IOS File System (IFS) que administra archivos en diferentes ubicaciones de memoria como la memoria Flash (para el sistema operativo), la NVRAM (para la configuración de inicio) y la RAM (para la configuración en ejecución). Además, puede interactuar con sistemas de archivos en red a través de servidores como TFTP y FTP.
            </Text>
            <Text style={styles.paragraph}>
              El Sistema de Archivos IOS (IFS) es el Sistema de Archivos Integrado para Cisco IOS, que proporciona una interfaz única para administrar todos los archivos en un router Cisco. Para los dispositivos Cisco, actúa como una capa de acceso unificada a almacenamiento como memoria flash, NVRAM y sistemas de archivos en red.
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
  });