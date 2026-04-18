// Variables globales
let qrCanvas = null;
let logoImage = null;
let downloadFormat = 'png';

const qrInput = document.getElementById('qrInput');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const clearBtn = document.getElementById('clearBtn');
const qrContainer = document.getElementById('qrContainer');

// Elementos de personalización del QR
const darkColor = document.getElementById('darkColor');
const lightColor = document.getElementById('lightColor');
const qrShape = document.getElementById('qrShape');
const cornerStyle = document.getElementById('cornerStyle');
const borderWidth = document.getElementById('borderWidth');
const borderColor = document.getElementById('borderColor');
const borderSeparation = document.getElementById('borderSeparation');
const borderRadius = document.getElementById('borderRadius');
const logoUpload = document.getElementById('logoUpload');
const clearLogoBtn = document.getElementById('clearLogoBtn');
const logoSize = document.getElementById('logoSize');
const logoPreview = document.getElementById('logoPreview');

// Elementos de texto decorativo
const qrText = document.getElementById('qrText');
const textColor = document.getElementById('textColor');
const textSize = document.getElementById('textSize');
const textFont = document.getElementById('textFont');
const textBold = document.getElementById('textBold');
const textSpacing = document.getElementById('textSpacing');

// Elementos de texto de color
const darkColorText = document.getElementById('darkColorText');
const lightColorText = document.getElementById('lightColorText');
const borderColorText = document.getElementById('borderColorText');
const logoSizeValue = document.getElementById('logoSizeValue');
const textColorText = document.getElementById('textColorText');

// Eventos principales
generateBtn.addEventListener('click', generarQR);
downloadBtn.addEventListener('click', descargarQR);
clearBtn.addEventListener('click', limpiarTodo);

// Evento para cambiar formato de descarga
const formatButtons = document.querySelectorAll('.btn-format');
formatButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Remover clase activa de todos los botones
        formatButtons.forEach(btn => btn.classList.remove('btn-format-active'));
        // Agregar clase activa al botón clickeado
        e.target.classList.add('btn-format-active');
        // Actualizar formato seleccionado
        downloadFormat = e.target.getAttribute('data-format');
    });
});

// Permitir generar QR al presionar Enter
qrInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generarQR();
    }
});

// Eventos de personalización del QR
darkColor.addEventListener('change', (e) => {
    darkColorText.textContent = e.target.value;
    if (qrCanvas) generarQR();
});

lightColor.addEventListener('change', (e) => {
    lightColorText.textContent = e.target.value;
    if (qrCanvas) generarQR();
});

qrShape.addEventListener('change', () => {
    if (qrCanvas) generarQR();
});

cornerStyle.addEventListener('change', () => {
    if (qrCanvas) generarQR();
});

borderWidth.addEventListener('change', () => {
    if (qrCanvas) generarQR();
});

borderColor.addEventListener('change', (e) => {
    borderColorText.textContent = e.target.value;
    if (qrCanvas) generarQR();
});

borderSeparation.addEventListener('change', () => {
    if (qrCanvas) generarQR();
});

borderRadius.addEventListener('change', () => {
    if (qrCanvas) generarQR();
});

logoSize.addEventListener('input', (e) => {
    logoSizeValue.textContent = e.target.value + '%';
    if (qrCanvas) generarQR();
});

// Evento para cargar logo
logoUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    
    if (!file) return;

    // Validar tamaño
    if (file.size > 1024 * 1024) {
        alert('La imagen es demasiado grande. Máximo 1MB');
        logoUpload.value = '';
        return;
    }

    const reader = new FileReader();
    
    reader.onload = (event) => {
        const img = new Image();
        
        img.onload = () => {
            logoImage = img;
            
            // Mostrar preview
            logoPreview.innerHTML = '';
            const imgClone = img.cloneNode();
            logoPreview.appendChild(imgClone);
            clearLogoBtn.style.display = 'inline-block';
            
            // Regenerar QR con logo
            if (qrCanvas) generarQR();
        };
        
        img.onerror = () => {
            alert('Error al cargar la imagen');
            logoUpload.value = '';
        };
        
        img.src = event.target.result;
    };
    
    reader.onerror = () => {
        alert('Error al leer el archivo');
    };
    
    reader.readAsDataURL(file);
});

// Botón para eliminar logo
clearLogoBtn.addEventListener('click', () => {
    logoImage = null;
    logoUpload.value = '';
    logoPreview.innerHTML = '';
    clearLogoBtn.style.display = 'none';
    if (qrCanvas) generarQR();
});

// Eventos de personalización del texto
qrText.addEventListener('input', () => {
    if (qrCanvas) generarQR();
});

textColor.addEventListener('change', (e) => {
    textColorText.textContent = e.target.value;
    if (qrCanvas) generarQR();
});

textSize.addEventListener('change', () => {
    if (qrCanvas) generarQR();
});

textFont.addEventListener('change', () => {
    if (qrCanvas) generarQR();
});

textBold.addEventListener('change', () => {
    if (qrCanvas) generarQR();
});

textSpacing.addEventListener('change', () => {
    if (qrCanvas) generarQR();
});

// Función principal para generar QR
function generarQR() {
    const valor = qrInput.value.trim();

    // Validar que haya contenido
    if (!valor) {
        alert('Por favor, ingresa un texto o URL');
        qrInput.focus();
        return;
    }

    try {
        // Construir opciones del QR
        const qrOptions = {
            width: 250,
            height: 250,
            data: valor,
            dotsOptions: {
                color: darkColor.value,
                type: qrShape.value
            },
            cornersSquareOptions: {
                color: darkColor.value,
                type: cornerStyle.value
            },
            cornersDotOptions: {
                color: darkColor.value,
                type: cornerStyle.value
            },
            backgroundOptions: {
                color: lightColor.value
            },
            errorCorrectionLevel: 'H'
        };

        // Agregar logo si existe
        if (logoImage) {
            const logoPercentage = parseInt(logoSize.value);
            qrOptions.image = logoImage.src;
            qrOptions.imageOptions = {
                hideBackgroundDots: true,
                imageSize: logoPercentage / 100,
                margin: 0
            };
        }

        // Crear nuevo QR con QRCodeStyling
        const qrcodeStyle = new QRCodeStyling(qrOptions);

        // Crear un contenedor temporal
        const tempContainer = document.createElement('div');
        tempContainer.style.display = 'none';
        document.body.appendChild(tempContainer);

        // Dibujar en el contenedor temporal
        qrcodeStyle.append(tempContainer);

        // Esperar a que se dibuje el canvas
        setTimeout(() => {
            const tempCanvas = tempContainer.querySelector('canvas');
            
            if (!tempCanvas) {
                document.body.removeChild(tempContainer);
                alert('Error al generar el código QR');
                return;
            }

            // Clonar el canvas para procesarlo
            const qrCanvasClone = tempCanvas.cloneNode();
            const ctxClone = qrCanvasClone.getContext('2d');
            ctxClone.drawImage(tempCanvas, 0, 0);

            // Procesar QR con marco y texto (el logo ya está integrado)
            qrCanvas = procesarQR(qrCanvasClone);
            
            // Limpiar contenedor y mostrar resultado
            qrContainer.innerHTML = '';
            qrContainer.appendChild(qrCanvas);
            qrContainer.classList.add('active');
            
            // Habilitar botón de descarga y mostrar opciones de formato
            downloadBtn.disabled = false;
            document.getElementById('downloadFormatSection').style.display = 'block';
            
            // Eliminar contenedor temporal
            document.body.removeChild(tempContainer);
            
            console.log('Código QR generado exitosamente');
        }, 100);

    } catch (error) {
        console.error('Error:', error);
        alert('Error al generar el código QR');
    }
}

// Función para procesar el QR (añadir marco separado y texto)
function procesarQR(qrCanvas) {
    const border = parseInt(borderWidth.value);
    const separation = parseInt(borderSeparation.value);
    const radius = parseInt(borderRadius.value);
    const decorativeText = qrText.value.trim();
    const spacing = parseInt(textSpacing.value);
    
    // Calcular dimensiones
    const qrSize = qrCanvas.width; // 250x250
    const qrWithSeparation = qrSize + (separation * 2); // QR + espacio de separación
    const frameSize = qrWithSeparation + (border * 2); // Marco alrededor
    
    // Calcular altura total (marco + espacios + texto si existe)
    let totalHeight = frameSize;
    let textHeight = 0;
    
    if (decorativeText) {
        const fontSize = parseInt(textSize.value);
        textHeight = fontSize + spacing * 2;
        totalHeight += textHeight;
    }
    
    // Crear canvas final
    const canvas = document.createElement('canvas');
    canvas.width = frameSize;
    canvas.height = totalHeight;
    
    const ctx = canvas.getContext('2d');
    
    // Dibujar fondo blanco
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Dibujar marco exterior con radio de esquinas
    ctx.fillStyle = borderColor.value;
    ctx.beginPath();
    
    if (radius > 0) {
        // Esquinas redondeadas
        ctx.moveTo(radius, 0);
        ctx.lineTo(frameSize - radius, 0);
        ctx.arcTo(frameSize, 0, frameSize, radius, radius);
        ctx.lineTo(frameSize, frameSize - radius);
        ctx.arcTo(frameSize, frameSize, frameSize - radius, frameSize, radius);
        ctx.lineTo(radius, frameSize);
        ctx.arcTo(0, frameSize, 0, frameSize - radius, radius);
        ctx.lineTo(0, radius);
        ctx.arcTo(0, 0, radius, 0, radius);
    } else {
        // Esquinas rectas
        ctx.rect(0, 0, frameSize, frameSize);
    }
    ctx.fill();
    
    // Dibujar espacio interior (separación)
    ctx.fillStyle = 'white';
    const innerX = border;
    const innerY = border;
    const innerSize = qrWithSeparation;
    
    ctx.beginPath();
    if (radius > 0 && radius >= border) {
        // Esquinas redondeadas interiores
        const innerRadius = Math.max(0, radius - border);
        ctx.moveTo(innerX + innerRadius, innerY);
        ctx.lineTo(innerX + innerSize - innerRadius, innerY);
        ctx.arcTo(innerX + innerSize, innerY, innerX + innerSize, innerY + innerRadius, innerRadius);
        ctx.lineTo(innerX + innerSize, innerY + innerSize - innerRadius);
        ctx.arcTo(innerX + innerSize, innerY + innerSize, innerX + innerSize - innerRadius, innerY + innerSize, innerRadius);
        ctx.lineTo(innerX + innerRadius, innerY + innerSize);
        ctx.arcTo(innerX, innerY + innerSize, innerX, innerY + innerSize - innerRadius, innerRadius);
        ctx.lineTo(innerX, innerY + innerRadius);
        ctx.arcTo(innerX, innerY, innerX + innerRadius, innerY, innerRadius);
    } else {
        ctx.rect(innerX, innerY, innerSize, innerSize);
    }
    ctx.fill();
    
    // Dibujar QR en el centro (con espacio de separación del marco)
    const qrX = border + separation;
    const qrY = border + separation;
    ctx.drawImage(qrCanvas, qrX, qrY);
    
    // El logo ahora está integrado en el QR (no se dibuja manualmente)
    
    // Añadir texto decorativo si existe
    if (decorativeText) {
        const fontSize = parseInt(textSize.value);
        const fontFamily = textFont.value;
        const fontWeight = textBold.checked ? 'bold' : 'normal';
        
        // Configurar fuente
        ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
        ctx.fillStyle = textColor.value;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        
        // Dibujar texto centrado debajo del QR
        const textY = frameSize + spacing;
        const textX = canvas.width / 2;
        
        ctx.fillText(decorativeText, textX, textY);
    }
    
    return canvas;
}

// Función para descargar el QR en el formato seleccionado
function descargarQR() {
    if (!qrCanvas) {
        alert('Primero debes generar un código QR');
        return;
    }

    try {
        // Generar nombre del archivo con timestamp
        const fecha = new Date();
        const timestamp = fecha.toISOString().split('T')[0] + '_' + 
                         fecha.getHours() + '-' + 
                         fecha.getMinutes() + '-' + 
                         fecha.getSeconds();
        
        const link = document.createElement('a');

        if (downloadFormat === 'png') {
            // Descargar como PNG
            link.href = qrCanvas.toDataURL('image/png');
            link.download = `codigo_qr_${timestamp}.png`;
        } else if (downloadFormat === 'jpg') {
            // Descargar como JPG
            link.href = qrCanvas.toDataURL('image/jpeg', 0.95);
            link.download = `codigo_qr_${timestamp}.jpg`;
        } else if (downloadFormat === 'pdf') {
            // Descargar como PDF usando jsPDF
            const { jsPDF } = window.jspdf;
            
            // Calcular dimensiones
            const imgWidth = qrCanvas.width;
            const imgHeight = qrCanvas.height;
            
            // Crear documento PDF con tamaño personalizado
            const pdf = new jsPDF({
                orientation: imgWidth > imgHeight ? 'l' : 'p',
                unit: 'px',
                format: [imgWidth + 40, imgHeight + 40]
            });
            
            // Agregar imagen al PDF
            const imgData = qrCanvas.toDataURL('image/png');
            pdf.addImage(imgData, 'PNG', 20, 20, imgWidth, imgHeight);
            
            // Descargar PDF
            pdf.save(`codigo_qr_${timestamp}.pdf`);
            console.log('Código QR descargado en PDF');
            return;
        }
        
        // Descargar PNG o JPG
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log(`Código QR descargado en ${downloadFormat.toUpperCase()}`);
    } catch (error) {
        console.error('Error al descargar:', error);
        alert('Error al descargar el código QR');
    }
}

// Función para limpiar todo
function limpiarTodo() {
    qrInput.value = '';
    qrContainer.innerHTML = '';
    qrContainer.classList.remove('active');
    downloadBtn.disabled = true;
    document.getElementById('downloadFormatSection').style.display = 'none';
    downloadFormat = 'png';
    
    // Resetear botones de formato
    const formatButtons = document.querySelectorAll('.btn-format');
    formatButtons.forEach((btn, index) => {
        if (index === 0) {
            btn.classList.add('btn-format-active');
        } else {
            btn.classList.remove('btn-format-active');
        }
    });
    
    qrCanvas = null;
    logoImage = null;
    logoUpload.value = '';
    logoPreview.innerHTML = '';
    clearLogoBtn.style.display = 'none';
    
    // Resetear valores de personalización del QR
    darkColor.value = '#000000';
    darkColorText.textContent = '#000000';
    lightColor.value = '#ffffff';
    lightColorText.textContent = '#ffffff';
    qrShape.value = 'square';
    cornerStyle.value = 'square';
    borderWidth.value = '10';
    borderColor.value = '#ffffff';
    borderColorText.textContent = '#ffffff';
    borderSeparation.value = '0';
    borderRadius.value = '0';
    logoSize.value = '20';
    logoSizeValue.textContent = '20%';
    
    // Resetear valores de personalización del texto
    qrText.value = '';
    textColor.value = '#333333';
    textColorText.textContent = '#333333';
    textSize.value = '16';
    textFont.value = 'Arial';
    textBold.checked = false;
    textSpacing.value = '15';
    
    qrInput.focus();
}

// Enfocar input al cargar la página
window.addEventListener('load', () => {
    qrInput.focus();
});
