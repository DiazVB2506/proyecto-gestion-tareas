# Reporte Final: Proyecto Integrador de Desarrollo y Orquestación

## 1. Flujo Colaborativo en Código Abierto (Fork y Pull Request)
* **Fork:** Es una copia completa e independiente del repositorio de un proyecto de código abierto que se clona en tu cuenta personal de GitHub. Permite realizar modificaciones y experimentos sin afectar el código original.
* **Pull Request (PR):** Es una solicitud formal que se envía a los mantenedores del repositorio original para proponer la integración de los cambios o mejoras realizados en tu fork hacia la rama principal del proyecto oficial.

## 2. Contenedores vs. Máquinas Virtuales (Uso del Kernel)
La diferencia fundamental radica en la **arquitectura de virtualización y el kernel**:
* **Máquina Virtual (VM):** Virtualiza el hardware completo. Cada VM incluye su propio Sistema Operativo huésped con un Kernel independiente, lo que genera mayor consumo de memoria, almacenamiento y tiempos de arranque lentos.
* **Contenedor (Docker):** Virtualiza a nivel del sistema operativo. Todos los contenedores **comparten el Kernel del SO anfitrión**, empaquetando únicamente la aplicación y sus dependencias necesarias. Esto los hace ultraligeros, rápidos de iniciar y altamente eficientes.

## 3. Escalabilidad con Kubernetes (Pods y Services)
Para escalar el "Sistema de Gestión de Tareas" ante un tráfico masivo, Kubernetes administra los recursos de la siguiente manera:
* **Pods:** Es la unidad mínima de ejecución en Kubernetes. Envuelve el contenedor Docker de nuestra aplicación. Frente a un pico de demanda, el *Horizontal Pod Autoscaler (HPA)* replica automáticamente los Pods según la carga de CPU/memoria.
* **Services:** Actúa como un punto de acceso de red único e IP estable que funciona como **balanceador de carga**, distribuyendo las peticiones de red entrantes equitativamente entre los múltiples Pods activos para evitar saturaciones.

## 4. Portabilidad y la solución a "En mi máquina funcionaba"
La **contenerización (Docker)** elimina este problema clásico porque encapsula en un único paquete (imagen) la aplicación junto a la versión exacta del runtime (Node.js/Python), librerías, dependencias y variables de entorno. Al ejecutar la imagen en cualquier servidor o computadora, el entorno es idéntico al de desarrollo, garantizando un comportamiento determinista.

## 5. Ética en el Desarrollo y Licencia de Software
* **Licencia elegida:** Licencia MIT.
* **Justificación e Importancia:** Elegir la Licencia MIT es una decisión permisiva que fomenta la colaboración y el reúso del código en la comunidad, garantizando la autoría de la obra. Proteger la propiedad intelectual es un compromiso ético que busca dar transparencia sobre las condiciones de uso, deslindar responsabilidades legales por fallas en el software y garantizar la protección de los datos de los usuarios mediante buenas prácticas de seguridad.