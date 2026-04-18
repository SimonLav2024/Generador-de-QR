# Generador de Códigos QR Personalizado 📱

Una aplicación web profesional para generar códigos QR con opciones avanzadas de personalización.

## Características ✨

- ✅ Genera códigos QR desde texto o URLs
- ✅ **Personalización de colores** - Elige colores oscuro y claro
- ✅ **Forma del QR** - 6 estilos diferentes para los módulos
- ✅ **Estilo de esquinas** - Cuadradas, redondeadas o extra redondeadas
- ✅ **Marco/Borde** - Marco ajustable con separación y esquinas redondeadas
- ✅ **Logo integrado** - Añade tu logo directamente en el QR sin perder funcionalidad
- ✅ **Ajuste de tamaño del logo** - Control deslizante para el tamaño
- ✅ **Texto decorativo** - Añade un encabezado atractivo debajo del QR
- ✅ **Personalización del texto** - Color, tamaño, fuente y estilo (negrita)
- ✅ **Interfaz moderna y responsive** - Funciona en móviles y desktop
- ✅ **Descarga en múltiples formatos** - PNG, JPG y PDF
- ✅ **Vista previa del logo** - Ve tu logo antes de generar

## Cómo usar 🚀

### Paso 1: Ingresa el contenido
1. Abre el archivo `index.html` en tu navegador
2. Ingresa el texto, URL o datos que deseas codificar

### Paso 2: Personaliza (Opcional)
- **Color oscuro**: Elige el color de las líneas del QR (por defecto: negro)
- **Color claro**: Elige el color de fondo (por defecto: blanco)
- **Forma del módulo**: Elige entre 6 estilos diferentes para los módulos
- **Estilo de esquinas**: Personaliza las esquinas del patrón de posicionamiento
- **Grosor del marco**: Ajusta el tamaño del borde exterior (0-50px)
- **Color del marco**: Elige el color del borde
- **Separación QR-Marco**: Crea espacio entre el QR y el marco (0-50px)
- **Radio de esquinas del marco**: Aplica esquinas redondeadas al marco (0-50px)
- **Logo**: Sube una imagen PNG, JPG o GIF (máx. 1MB) - **Se integra en el QR**
- **Tamaño del logo**: Ajusta con el deslizador (5-40%)
- **Texto decorativo**: Añade un mensaje atractivo debajo del QR
- **Personalización del texto**: Color, fuente, tamaño y estilo

### Paso 3: Generar y Descargar
1. Haz clic en "Generar QR" (o presiona Enter)
2. Ver el QR generado con todas tus personalizaciones
3. Selecciona el formato de descarga (PNG, JPG o PDF)
4. Haz clic en "Descargar QR" para obtener la imagen

**Formatos disponibles:**
- **PNG** - Imagen con transparencia, ideal para diseño
- **JPG** - Imagen comprimida, tamaño más pequeño
- **PDF** - Documento PDF listo para imprimir o distribuir

### Limpieza
- Usa "Limpiar todo" para resetear todos los valores y comenzar de nuevo

## Opciones de Personalización 🎨

### Colores
- **Color Oscuro**: Determina el color de las barras/módulos del QR
- **Color Claro**: Determina el color de fondo

### Forma del QR
- **Forma del módulo**: 6 estilos diferentes
  - **Cuadrado**: Clásico y tradicional
  - **Puntos**: Puntos circulares modernos
  - **Redondeado**: Módulos con esquinas redondeadas
  - **Extra Redondeado**: Módulos muy redondeados
  - **Clásico**: Estilo minimalista
  - **Clásico Redondeado**: Estilo minimalista con bordes suaves
  
- **Estilo de esquinas**: Elige cómo se ven las esquinas del patrón de posicionamiento
  - **Cuadradas**: Esquinas rectas
  - **Redondeadas**: Esquinas ligeramente redondeadas
  - **Extra Redondeadas**: Esquinas muy redondeadas

### Marco/Borde
- **Grosor del marco**: Ajusta el tamaño del borde exterior (0-50px)
- **Color del marco**: Personaliza el color del borde
- **Separación QR-Marco**: Crea espacio entre el QR y el marco (0-50px)
- **Radio de esquinas**: Crea esquinas redondeadas en el marco (0-50px)
- Marco completamente personalizable y separado del QR

### Logo
- Sube tu logo, marca o imagen de perfil
- Se integra automáticamente en el centro del QR
- **El QR sigue siendo funcional y escaneable** gracias al nivel de corrección de errores alto
- El logo se adapta automáticamente al tamaño que especifiques
- Tamaño ajustable (5% a 40% del QR)
- Ideal para branding y personalización corporativa

### Texto Decorativo (Nuevo)
- **Texto**: Ingresa un mensaje atractivo (máximo 40 caracteres)
- **Color del texto**: Elige el color del mensaje
- **Tamaño**: Ajusta el tamaño de la fuente (8-32px)
- **Estilo de fuente**: Selecciona entre 6 tipos diferentes
- **Negrita**: Activa/desactiva el texto en negrita
- **Espaciado**: Ajusta la distancia entre el QR y el texto

## Archivos 📁

- `index.html` - Estructura HTML con formulario de personalización
- `style.css` - Estilos modernos y responsive
- `script.js` - Lógica de generación, personalización y descarga
- `img/` - Carpeta para almacenar imágenes (opcional)
- `README.md` - Este archivo

## Librerías utilizadas 📚

- **QR Code Styling** - Librería avanzada para generar códigos QR con estilos personalizables
  - Versión: 1.5.0
  - CDN: https://cdn.jsdelivr.net/npm/qr-code-styling@1.5.0/lib/qr-code-styling.min.js
  - Características: Soporte para múltiples formas, estilos de esquinas y personalización avanzada

- **jsPDF** - Librería para generar documentos PDF
  - Versión: 2.5.1
  - CDN: https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js
  - Características: Generación de PDF desde canvas

## Características técnicas ⚙️

- **Nivel de corrección de errores**: Alto (H) - Hasta 30% de recuperación
- **Tamaño base del QR**: 250x250 píxeles
- **Formato de descarga**: PNG (sin compresión)
- **Compatible con navegadores modernos**
- **Interfaz totalmente responsiva**
- **Procesamiento en cliente** (sin servidor requerido)
- **Logo integrado**: La librería QR Code Styling integra el logo directamente en el QR, manteniendo la funcionalidad gracias al nivel de corrección de errores

## Navegadores compatibles 🌐

- Chrome/Chromium (versión 60+)
- Firefox (versión 55+)
- Safari (versión 11+)
- Edge (versión 79+)
- Opera (versión 47+)

## Cómo funciona el logo integrado 🎯

El logo está **completamente integrado en el código QR**, no simplemente superpuesto:

1. **Integración nativa**: La librería QR Code Styling coloca el logo dentro del patrón del QR
2. **Corrección de errores**: El nivel de corrección de errores alto (30%) permite que el código funcione incluso con el logo ocupando espacio
3. **Compatibilidad**: El QR sigue siendo 100% escaneable y funcional
4. **Branding**: Ideal para agregar logos corporativos sin afectar la funcionalidad

**Ventajas**:
- ✅ Código QR profesional y personalizado
- ✅ Mantiene funcionalidad completa
- ✅ Compatible con todos los lectores QR
- ✅ Perfecto para marketing y branding

## Requisitos del Logo 📷

- **Formatos**: PNG, JPG, JPEG, GIF
- **Tamaño máximo**: 1MB
- **Recomendación**: Imagen cuadrada con fondo transparente o blanco
- **Logo integrado**: El logo se integra directamente en el código QR sin afectar su funcionalidad
- **Escaneo garantizado**: Gracias al nivel de corrección de errores alto (30%), el código sigue siendo completamente funcional

## Consejos de uso 💡

1. **Logo integrado**: El logo ahora está integrado DENTRO del código QR
   - No tapa el código, sino que forma parte de él
   - El QR sigue siendo escaneable con el logo
   - Ideal para branding profesional

2. **Formato PNG**: Usa para diseño digital y web
   - Mantiene transparencia
   - Calidad máxima
   - Tamaño más grande

3. **Formato JPG**: Usa para reducir tamaño
   - Compresión con buena calidad
   - Ideal para compartir por email
   - Tamaño archivo más pequeño

4. **Formato PDF**: Usa para impresión y distribución
   - Listo para imprimir
   - Ideal para documentos
   - Compatible con cualquier sistema

5. **Fondo del logo**: Usa logos con fondo transparente para mejor integración
   - Logos cuadrados funcionan mejor
   - Mantén contraste suficiente con el fondo del QR

6. **Tamaño del logo**: Experimenta con diferentes tamaños (10-25% recomendado)
   - Tamaños pequeños son más seguros para escaneo
   - Tamaños grandes dan más presencia visual

7. **Forma del QR**: Combina con diferentes formas de módulos
   - Puntos o redondeados funcionan bien con logos
   - Cuadrado es el más tradicional con logos

8. **Esquinas del QR**: Personaliza las esquinas del patrón para un mejor resultado
   - Redondeadas dan un aspecto más moderno
   - Cuadradas son más tradicionales

9. **Separación del marco**: Ajusta la separación QR-Marco para crear un efecto visual atractivo (5-15px recomendado)

10. **Esquinas redondeadas del marco**: Usa radio de esquinas (10-20px) para un diseño moderno

11. **Marco decorativo**: Combina separación + radio de esquinas para un resultado profesional

12. **Prueba de escaneo**: Siempre prueba tu QR con tu teléfono antes de usarlo
    - El nivel de corrección de errores alto garantiza funcionalidad incluso con logo

¡Disfruta creando códigos QR profesionales y personalizados! 🎉

## Versión
v4.2 - Descarga en múltiples formatos (PNG, JPG, PDF)

