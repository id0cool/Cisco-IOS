import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native'; // ← AQUÍ el cambio

export default function NotificationsScreen() {
 return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Título principal */}
        <Text style={styles.mainTitle}>.</Text>
        <Text style={styles.mainTitle}>Cisco IOS AF4</Text>
        <Text style={styles.subtitle}>Multitarea y seguridad: sistemas distribuidas</Text>

        {/* Introducción */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Seguridad y firewall en cisco IOS</Text>
          <Text style={styles.paragraph}>
            El firewall de Cisco IOS es un sistema de seguridad integrado en el sistema oparativo de red de Cisco que usa para proteger las redes. Ofrece control de tráfico, protección contra amenazas y políticas de acceso seguro, y funciona principalmente a través de la implementación de firewall basado en zonas (ZBFW), que permite la definición de diferentes zonas de seguridad (como inside y outside) para gestionar el flujo de tráfico entre ellas.
          </Text>
          <View style={styles.bulletContainer}>
            <Text style={styles.bullet}>•	Inspección de paquetes con estado: Rastrea el estado de las conexiones de red activas para tomar decisiones de seguridad más informadas.  </Text>
            <Text style={styles.bullet}>•	Control de acceso basado en contexto: Permite crear reglas de seguridad más sofisticadas que consideran el contexto del tráfico.  </Text>
            <Text style={styles.bullet}>•	Prevención de intrusiones: Proporciona un nivel adicional de protección contra actividades maliciosas.  </Text>
            <Text style={styles.bullet}>•	Traducción de direcciones de red (NAT): Oculta las direcciones IP internas de la red. </Text>
            <Text style={styles.bullet}>•	Proxy de autenticación: Actúa como intermediario para autenticar a los usuarios. </Text>
            <Text style={styles.bullet}>•	Mapeo de puerto a aplicación: Permite controlar el tráfico en función de las aplicaciones que lo utilizan. </Text>
            <Text style={styles.bullet}>•	Firewall basado en zonas (ZBFW): Es el método de configuración moderno que organiza las interfaces de red en zonas lógicas (como inside, outside o DMZ) y aplica políticas de seguridad entre ellas.</Text>
          </View>
        </View>

        {/* Definición del sistema operativo */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Evitar Vulnerabilidades </Text>
          <Text style={styles.paragraph}>
            Dado que IOS necesita conocer la contraseña en texto plano para ciertos usos (p. ej., autenticación CHAP ), las contraseñas introducidas en la CLI se cifran débilmente de forma predeterminada como texto cifrado de tipo 7, como solo texto sin capacidade de ser visualizado. Esto está diseñado para evitar ataques de espionaje al visualizar las configuraciones del router y no es seguro. Se descifran fácilmente con el software "getpass", disponible desde 1995, o "ios7crypt" y ahora en Cisco IOS.
          </Text>
        </View>

        {/* Componentes y funciones */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Escalabilidad y sistemas distribuidos </Text>
          <Text style={styles.paragraph}>
           La función Escalabilidad para cisco IOS esta conformada por un Estado permite que la Traducción de Direcciones de Red con Estados (SNAT) esto hace que controle el cambio de estado del Protocolo de Enrutador en Espera Activa (HSRP) hasta que se complete el intercambio de información NAT. Esto envia mensajes a todos los usuarios mediante un proceso de retransmisión.  
          </Text>
          <Text style={styles.paragraph}>
            Esto previene que tu red va a cambiar. Es probable que su número de usuarios aumente, pueden encontrarse en cualquier lugar y utilizarán una amplia variedad de dispositivos. Tu red debe ser capaz de cambiar junto con sus usuarios. Escalabilidad es el término para una red que puede crecer sin perder la disponibilidad y la fiabilidad. Esto se comprende en los siguientes pasos:
          </Text>
          <View style={styles.bulletContainer}>
            <Text style={styles.bullet}>•	Utilizar equipos ampliables y modulares o dispositivos agrupados que puedan actualizarse fácilmente para aumentar las capacidades. Los módulos de dispositivos pueden añadirse al equipo existente para apoyar nuevas características y dispositivos sin necesidad de grandes actualizaciones del equipo. Algunos dispositivos pueden integrarse en un grupo para que actúen como un solo dispositivo a fin de simplificar la gestión y la configuración.</Text>
            <Text style={styles.bullet}>•	Diseñar una red jerárquica que incluya módulos que puedan añadirse, actualizarse y modificarse, según sea necesario, sin afectar el diseño de las demás áreas funcionales de la red. Por ejemplo, crear una capa de acceso separada que pueda ampliarse sin afectar a la distribución y las capas básicas de la red del campus.</Text>
            <Text style={styles.bullet}>•	Crear una estrategia de direcciones IPv4 e IPv6 que sea jerárquica. Una cuidadosa planificación de las direcciones elimina la necesidad de volver a direccionar la red para dar soporte a usuarios y servicios adicionales.</Text>
           <Text style={styles.bullet}>•	Elegir routers o switches multi-capas para limitar las transmisiones y filtrar otro tráfico no deseado de la red. Utilizar dispositivos de Capa 3 para filtrar y reducir el tráfico al núcleo de la red.</Text>
          </View>
        </View>


   {/* Componentes y funciones */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>perímetro de servicio de acceso seguro (SASE)</Text>
          <Text style={styles.paragraph}>
           SASE es el futuro estado de la seguridad de la red. La arquitectura de SASE une las funciones de redes y seguridad en la nube para conectar a los usuarios con las aplicaciones y los datos que necesitan, donde sea que residan, en donde estén. SASE le permite:
          </Text>
          <View style={styles.bulletContainer}>
          <Text style={styles.bullet}>•	Conectar la fuerza de trabajo con las aplicaciones sin inconvenientes</Text>
          <Text style={styles.bullet}>•	Controlar el acceso mediante el cumplimiento de políticas de seguridad simplificadas</Text>
          <Text style={styles.bullet}>•	Unir las funciones de redes y seguridad para cumplir con las demandas de la multinube a escala</Text>
          <Text style={styles.bullet}>•	Consolidar un solo proveedor para optimizar las operaciones y cerrar las brechas</Text>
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