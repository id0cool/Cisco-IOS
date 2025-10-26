// navigation.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, Text, ScrollView, StyleSheet } from 'react-native'; // ← AQUÍ el cambio

// Pestañas
import HomeScreen from './screens/HomeScreen';            // Explorar (tu pantalla principal)
import EditProfileScreen from './screens/EditProfileScreen'; // Perfil
import NotificationsScreen from './screens/NotificationsScreen';


function MapScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Título principal */}
        <Text style={styles.mainTitle}>.</Text>
        <Text style={styles.mainTitle}>Cisco IOS AF2</Text>
        <Text style={styles.subtitle}>Multitarea y Control de concurrencia</Text>

        {/* Introducción */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Concurrencia en Cisco IOS</Text>
          <Text style={styles.paragraph}>
            La concurrencia en el contexto de Cisco IOS es la gestión de múltiples procesos en un dispositivo de red (donde Cisco IOS es el sistema operativo)
          </Text>
          <Text style={styles.paragraph}>
            Modos de operación: IOS utiliza modos de operación con diferentes niveles de privilegios para gestionar la concurrencia de comandos de forma segura. Los modos incluyen el de usuario EXEC (comandos limitados para monitoreo) y el de EXEC privilegiado (donde se pueden ejecutar comandos de configuración).
          </Text>
          <Text style={styles.paragraph}>
           Gestión de procesos: Cisco IOS permite ejecutar varios procesos de forma concurrente. Por ejemplo, puedes monitorear una interfaz mientras configuras otra, o ejecutar comandos de diagnóstico que no bloqueen las operaciones de red en curso.
          </Text>
        </View>

        {/* Definición del sistema operativo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Definición concurrencia</Text>
          <Text style={styles.paragraph}>
            La concurrencia permite que una unidad central de procesamiento (CPU) ejecute varias tareas simultáneamente durante un determinado periodo de tiempo. Estas tareas o procesos no dependen unos de otros.
          </Text>
          <Text style={styles.paragraph}>
           La concurrencia facilita la transición rápida entre diferentes aplicaciones en un ordenador, por ejemplo; parece que diferentes procesos se están ejecutando exactamente al mismo tiempo.
          </Text>
        </View>

        {/* Componentes y funciones */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Tipos de concurrencia</Text>
          <Text style={styles.paragraph}>
            Los procesos que se ejecutan de forma concurrente en un sistema operativo Cisco IOS se pueden clasificar como:
          </Text>
          <View style={styles.bulletContainer}>
            <Text style={styles.bullet}>• Proceso independiente: Es aquel que ejecuta sin requerir la ayuda o cooperación de otros procesos. Un claro ejemplo de procesos independientes son los diferentes shells que se ejecutan de forma simultánea en un sistema. </Text>
            <Text style={styles.bullet}>• Procesos cooperantes: Son aquellos que están diseñados para trabajar conjuntamente en alguna actividad, para lo que deben ser capaces de comunicarse e interactuar entre ellos</Text>
          </View> 
        </View>

        {/* Archivos principales */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Modelos de programación concurrente y las características de cada uno</Text>
          <Text style={styles.paragraph}>
            Modelo bloqueante deferido: Se establece un mecanismo para registrar la ocurrencia de eventos y la ejecución de tareas en respuesta a diferentes tipos de eventos, al final de un ciclo de ejecución.
          </Text>
          <Text style={styles.paragraph}>
            Concurrente, no paralelo por defecto: Este modelo permite describir la ocurrencia de diferentes eventos intercaladamente en un sólo hilo, y responder a eventos que serían bloqueantes con el registro de un evento. De esta manera se consigue un uso óptimo de recursos, pero no se modela el acceso a capacidades paralelas. Memoria local El alcance de los recursos es análogo al de un programa secuencial.
          </Text>
        </View>

        {/* Interfaz de Usuario */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Modelos de programacion concurrente y sus procesos</Text>
          <Text style={styles.paragraph}>
            Algunos ejemplos de concurrencia de procesos son servidores de peticiones en el que distintos procesos escriben en un registro de actividad (ENABLE) Un proceso de presentación debe esperar a que todos los procesos de cálculo terminen.
          </Text>
          <Text style={styles.paragraph}>
           Los tipos de interacciones entre procesos concurrentes son:
          </Text>
          <View style={styles.bulletContainer}>
            <Text style={styles.bullet}>• Independientes: Los procesos no tienen ninguna interrelación entre sí.  </Text>
            <Text style={styles.bullet}>• Competidores: Los procesos requieren usar recursos comunes en régimen exclusivo. </Text>
            <Text style={styles.bullet}>• Cooperativos: Los procesos funcionan en cooperación. </Text>
          </View> 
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


const Tab = createBottomTabNavigator();

export default function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#ff6b6b',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Explorar: 'home-outline',
            Mapa: 'map-outline',
            Perfil: 'person-outline',
            Notificaciones: 'notifications-outline', // Nuevo ícono
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="AF1" component={HomeScreen} />
      <Tab.Screen name="AF2" component={MapScreen} />
      <Tab.Screen name="AF3" component={EditProfileScreen} />
      <Tab.Screen name="AF4" component={NotificationsScreen}/>

    </Tab.Navigator>
  );
}
