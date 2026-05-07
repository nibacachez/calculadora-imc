/* ============================================
   CALCULADORA IMC - LÓGICA JAVASCRIPT
   Archivo: script.js
   Descripción: Contiene toda la lógica de la aplicación
   incluyendo cálculos, validaciones y manipulación del DOM.
   
   FUNCIONES PRINCIPALES:
   - calcularIMC(peso, altura)
   - validarDatos(peso, altura)
   - clasificarIMC(imc)
   - mostrarResultado(imc)
   - manejarEnvio(event)
   ============================================ */

/* ============================================
   VARIABLES GLOBALES Y ALMACENAMIENTO
   ============================================ */

let historialCalculos = [];
let mostrandoHistorial = false;

/* Cargar historial del localStorage al iniciar la página */
document.addEventListener('DOMContentLoaded', function() {
    const historialGuardado = localStorage.getItem('imc_historial');
    if (historialGuardado) {
        historialCalculos = JSON.parse(historialGuardado);
        // Si hay historial previo, actualiza la vista
        actualizarVistaHistorial();
    }
});

/* ============================================
   FUNCIÓN: calcularIMC()
   
   Propósito:
   Calcula el Índice de Masa Corporal usando 
   la fórmula: IMC = peso / (altura^2)
   
   Parámetros:
   - peso (number): Peso en kilogramos
   - altura (number): Altura en metros
   
   Retorna:
   - number: IMC redondeado a 2 decimales
   
   Ejemplo:
   calcularIMC(70, 1.75) → 22.86
   ============================================ */

function calcularIMC(peso, altura) {
    const imc = peso / (altura * altura);
    
    // Redondear a 2 decimales para evitar 
    // problemas de precisión flotante
    return Math.round(imc * 100) / 100;
}

/* ============================================
   FUNCIÓN: validarDatos()
   
   Propósito:
   Valida que los datos ingresados sean correctos
   antes de realizar el cálculo. Verifica:
   1. Campos no vacíos
   2. Valores numéricos válidos
   3. Valores positivos
   4. Rangos realistas
   
   MEJORA DE IA APLICADA:
   Se añadieron validaciones específicas para rangos:
   - Peso: 20 - 300 kg (rango realista para humanos)
   - Altura: 0.5 - 2.5 metros (rango realista)
   Esto evita datos absurdos y proporciona
   retroalimentación clara al usuario.
   
   Parámetros:
   - peso (string o number): Valor del peso
   - altura (string o number): Valor de la altura
   
   Retorna:
   - object: {valido: boolean, mensaje: string}
   
   Ejemplo:
   validarDatos('', '1.75') → 
   {valido: false, mensaje: '❌ Por favor, completa...'}
   
   validarDatos('70', '1.75') → 
   {valido: true, mensaje: ''}
   ============================================ */

function validarDatos(peso, altura) {
    
    // Validación 1: Verificar campos vacíos
    if (peso === '' || altura === '') {
        return {
            valido: false,
            mensaje: '❌ Por favor, completa todos los campos.'
        };
    }

    // Validación 2: Convertir a números
    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);

    // Validación 3: Verificar que sean números válidos
    if (isNaN(pesoNum) || isNaN(alturaNum)) {
        return {
            valido: false,
            mensaje: '❌ Los valores deben ser números válidos.'
        };
    }

    // Validación 4: Verificar que sean positivos
    if (pesoNum <= 0 || alturaNum <= 0) {
        return {
            valido: false,
            mensaje: '❌ El peso y la altura deben ser valores positivos.'
        };
    }

    // Validación 5: Rangos realistas para peso (MEJORA DE IA)
    if (pesoNum < 20 || pesoNum > 300) {
        return {
            valido: false,
            mensaje: '❌ El peso debe estar entre 20 y 300 kg.'
        };
    }

    // Validación 6: Rangos realistas para altura (MEJORA DE IA)
    if (alturaNum < 0.5 || alturaNum > 2.5) {
        return {
            valido: false,
            mensaje: '❌ La altura debe estar entre 0.5 y 2.5 metros.'
        };
    }

    // Si pasó todas las validaciones
    return {
        valido: true,
        mensaje: ''
    };
}

/* ============================================
   FUNCIÓN: clasificarIMC()
   
   Propósito:
   Clasifica el IMC según los rangos establecidos
   por organismos de salud internacionales.
   
   Clasificación:
   - Bajo peso: < 18.5 (Color: Azul #2196f3)
   - Normal: 18.5 - 24.9 (Color: Verde #4caf50)
   - Sobrepeso: 25 - 29.9 (Color: Naranja #ff9800)
   - Obesidad: ≥ 30 (Color: Rojo #f44336)
   
   Parámetros:
   - imc (number): Valor del IMC a clasificar
   
   Retorna:
   - object: Objeto con:
     * clasificacion (string): Nombre de la categoría
     * clase (string): Clase CSS para estilos
     * color (string): Color en hexadecimal
     * consejo (string): Mensaje recomendado
   
   Ejemplo:
   clasificarIMC(22.86) → 
   {
     clasificacion: 'Peso Normal',
     clase: 'normal',
     color: '#4caf50',
     consejo: '¡Excelente! Mantén este estilo...'
   }
   ============================================ */

function clasificarIMC(imc) {
    
    if (imc < 18.5) {
        return {
            clasificacion: 'Bajo Peso',
            clase: 'bajo-peso',
            color: '#2196f3',
            consejo: 'Consulta con un nutricionista. Un peso muy bajo puede afectar tu salud.'
        };
    } 
    else if (imc >= 18.5 && imc < 25) {
        return {
            clasificacion: 'Peso Normal',
            clase: 'normal',
            color: '#4caf50',
            consejo: '¡Excelente! Mantén este estilo de vida saludable.'
        };
    } 
    else if (imc >= 25 && imc < 30) {
        return {
            clasificacion: 'Sobrepeso',
            clase: 'sobrepeso',
            color: '#ff9800',
            consejo: 'Aumenta la actividad física y revisa tu alimentación.'
        };
    } 
    else {
        return {
            clasificacion: 'Obesidad',
            clase: 'obesidad',
            color: '#f44336',
            consejo: 'Se recomienda consultar a un profesional de salud.'
        };
    }
}

/* ============================================
   FUNCIÓN: mostrarResultado()
   
   Propósito:
   Manipula el DOM para mostrar el resultado
   del cálculo con estilos y mensajes apropiados.
   
   Manipulaciones del DOM realizadas:
   1. Cambia clases CSS del elemento resultado
   2. Modifica textContent de múltiples elementos
   3. Oculta el mensaje de error si existe
   
   Parámetros:
   - imc (number): Valor del IMC a mostrar
   
   Retorna:
   - void (sin retorno)
   
   Efectos secundarios:
   - Cambia la visibilidad y estilos del resultado
   - Oculta el mensaje de error
   ============================================ */

function mostrarResultado(imc) {
    const elementoResultado = document.getElementById('resultado');
    const clasificacion = clasificarIMC(imc);

    // Actualizar clases CSS para cambiar color
    elementoResultado.className = 'resultado visible ' + clasificacion.clase;

    // Actualizar contenido de texto con textContent
    document.getElementById('imcValor').textContent = imc.toFixed(2);
    document.getElementById('clasificacionTexto').textContent = clasificacion.clasificacion;
    document.getElementById('clasificacionDetalle').textContent = 
        `Tu IMC es ${imc.toFixed(2)} - ${clasificacion.clasificacion}`;
    document.getElementById('consejo').textContent = clasificacion.consejo;

    // Asegurarse de que no hay mensaje de error visible
    ocultarError();
}

/* ============================================
   FUNCIÓN: manejarEnvio()
   
   Propósito:
   Maneja el evento submit del formulario.
   Orquesta todo el flujo: validación → 
   cálculo → visualización → historial
   
   Parámetros:
   - event (Event): Evento del formulario
   
   Retorna:
   - void (sin retorno)
   
   Flujo:
   1. Prevenir envío por defecto (preventDefault)
   2. Obtener valores de los inputs
   3. Validar datos
   4. Si hay error, mostrar mensaje y salir
   5. Calcular IMC
   6. Mostrar resultado
   7. Agregar al historial
   8. Limpiar estado de inputs
   ============================================ */

function manejarEnvio(event) {
    // Prevenir envío del formulario por defecto
    event.preventDefault();

    // Obtener valores de los campos
    const peso = document.getElementById('peso').value;
    const altura = document.getElementById('altura').value;

    // Validar datos antes de calcular
    const validacion = validarDatos(peso, altura);

    if (!validacion.valido) {
        // Si hay error, mostrar mensaje y salir
        mostrarError(validacion.mensaje);
        ocultarResultado();
        return;
    }

    // Calcular IMC con los valores numéricos
    const imc = calcularIMC(parseFloat(peso), parseFloat(altura));

    // Mostrar resultado en la interfaz
    mostrarResultado(imc);

    // Guardar en el historial
    agregarAlHistorial(parseFloat(peso), parseFloat(altura), imc);

    // Limpiar estados visuales de error
    limpiarEstadoInputs();
}

/* ============================================
   FUNCIÓN: validarEnTiempoReal()
   
   Propósito:
   Valida los campos mientras el usuario escribe.
   MEJORA SUGERIDA POR IA para mejorar experiencia.
   
   Beneficio:
   Proporciona retroalimentación inmediata al usuario
   sin esperar a que haga clic en "Calcular".
   
   Parámetros:
   - ninguno (accede directamente al DOM)
   
   Retorna:
   - void (sin retorno)
   
   Efectos secundarios:
   - Remueve clase 'input-error' cuando hay valores válidos
   ============================================ */

function validarEnTiempoReal() {
    const peso = document.getElementById('peso');
    const altura = document.getElementById('altura');

    // Si hay valor en peso y es válido, remover error
    if (peso.value && parseFloat(peso.value) > 0) {
        peso.classList.remove('input-error');
    }

    // Si hay valor en altura y es válido, remover error
    if (altura.value && parseFloat(altura.value) > 0) {
        altura.classList.remove('input-error');
    }
}

/* ============================================
   FUNCIÓN: mostrarError()
   
   Propósito:
   Muestra un mensaje de error en el DOM
   y marca los inputs con clase de error.
   
   Parámetros:
   - mensaje (string): Texto del error a mostrar
   
   Retorna:
   - void (sin retorno)
   
   Efectos secundarios:
   - Hace visible el elemento de error
   - Añade clase 'input-error' a los inputs
   ============================================ */

function mostrarError(mensaje) {
    const elementoError = document.getElementById('mensajeError');
    
    // Mostrar el mensaje
    elementoError.textContent = mensaje;
    elementoError.classList.add('visible');

    // Marcar inputs con estilos de error
    document.getElementById('peso').classList.add('input-error');
    document.getElementById('altura').classList.add('input-error');
}

/* ============================================
   FUNCIÓN: ocultarError()
   
   Propósito:
   Oculta el mensaje de error del DOM.
   
   Parámetros:
   - ninguno
   
   Retorna:
   - void (sin retorno)
   
   Efectos secundarios:
   - Remueve clase 'visible' del elemento de error
   - Limpia estados de inputs
   ============================================ */

function ocultarError() {
    const elementoError = document.getElementById('mensajeError');
    elementoError.classList.remove('visible');
    limpiarEstadoInputs();
}

/* ============================================
   FUNCIÓN: ocultarResultado()
   
   Propósito:
   Oculta la sección de resultado del DOM.
   
   Parámetros:
   - ninguno
   
   Retorna:
   - void (sin retorno)
   
   Efectos secundarios:
   - Remueve clase 'visible' del resultado
   ============================================ */

function ocultarResultado() {
    const elementoResultado = document.getElementById('resultado');
    elementoResultado.classList.remove('visible');
}

/* ============================================
   FUNCIÓN: limpiarEstadoInputs()
   
   Propósito:
   Limpia las clases de error de los inputs
   después de resolver un error.
   
   Parámetros:
   - ninguno
   
   Retorna:
   - void (sin retorno)
   
   Efectos secundarios:
   - Remueve clase 'input-error' de ambos inputs
   ============================================ */

function limpiarEstadoInputs() {
    document.getElementById('peso').classList.remove('input-error');
    document.getElementById('altura').classList.remove('input-error');
}

/* ============================================
   FUNCIÓN: limpiarCampos()
   
   Propósito:
   Limpia el formulario y reestablece el estado inicial.
   EXTENSIÓN OPCIONAL IMPLEMENTADA
   
   Acciones realizadas:
   1. Vacía los campos de entrada
   2. Oculta el resultado
   3. Oculta el mensaje de error
   4. Limpia clases de error
   5. Coloca el foco en el campo de peso
   
   Parámetros:
   - ninguno
   
   Retorna:
   - void (sin retorno)
   ============================================ */

function limpiarCampos() {
    // Vaciar valores
    document.getElementById('peso').value = '';
    document.getElementById('altura').value = '';
    
    // Ocultar resultado y error
    ocultarResultado();
    ocultarError();
    
    // Limpiar estados visuales
    limpiarEstadoInputs();
    
    // Colocar foco en el primer campo
    document.getElementById('peso').focus();
}

/* ============================================
   FUNCIÓN: agregarAlHistorial()
   
   Propósito:
   Añade un registro de cálculo al historial.
   EXTENSIÓN OPCIONAL IMPLEMENTADA
   
   Acciones realizadas:
   1. Crea un objeto registro con datos del cálculo
   2. Lo añade al inicio del array de historial
   3. Limita a últimos 10 registros
   4. Guarda en localStorage (persistencia)
   5. Actualiza la vista del historial
   
   Parámetros:
   - peso (number): Peso usado en el cálculo
   - altura (number): Altura usada en el cálculo
   - imc (number): Resultado del IMC
   
   Retorna:
   - void (sin retorno)
   
   Nota sobre localStorage:
   Permite que el historial persista incluso
   si el usuario cierra y reabre la página.
   ============================================ */

function agregarAlHistorial(peso, altura, imc) {
    // Obtener hora actual en formato local
    const ahora = new Date();
    const hora = ahora.toLocaleTimeString('es-ES', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });

    // Crear objeto de registro
    const registro = {
        peso: peso,
        altura: altura,
        imc: imc,
        fecha: hora,
        clasificacion: clasificarIMC(imc).clasificacion
    };

    // Agregar al inicio del historial (unshift)
    historialCalculos.unshift(registro);

    // Limitar a últimos 10 registros
    if (historialCalculos.length > 10) {
        historialCalculos.pop();
    }

    // Guardar en localStorage para persistencia
    localStorage.setItem('imc_historial', JSON.stringify(historialCalculos));

    // Actualizar visualización del historial
    actualizarVistaHistorial();
}

/* ============================================
   FUNCIÓN: toggleHistorial()
   
   Propósito:
   Muestra u oculta la sección del historial.
   Alterna entre visible e invisible.
   
   Parámetros:
   - ninguno
   
   Retorna:
   - void (sin retorno)
   
   Efectos secundarios:
   - Cambia el estado booleano mostrandoHistorial
   - Modifica display CSS de la sección
   ============================================ */

function toggleHistorial() {
    const seccionHistorial = document.getElementById('historialSeccion');
    
    // Alternar estado booleano
    mostrandoHistorial = !mostrandoHistorial;
    
    // Mostrar u ocultar según el estado
    seccionHistorial.style.display = mostrandoHistorial ? 'block' : 'none';
}

/* ============================================
   FUNCIÓN: actualizarVistaHistorial()
   
   Propósito:
   Actualiza la visualización del historial en el DOM
   renderizando cada registro de cálculo.
   
   Parámetros:
   - ninguno
   
   Retorna:
   - void (sin retorno)
   
   Lógica:
   1. Si no hay registros, mostrar mensaje vacío
   2. Si hay registros, generar HTML dinámicamente
   3. Usar map() para iterar y join() para concatenar
   ============================================ */

function actualizarVistaHistorial() {
    const listaHistorial = document.getElementById('historialLista');

    // Si no hay registros, mostrar mensaje
    if (historialCalculos.length === 0) {
        listaHistorial.innerHTML = '<div class="historial-lista vacia">Sin registros aún</div>';
        return;
    }

    // Generar HTML para cada registro
    listaHistorial.innerHTML = historialCalculos.map((registro, index) => `
        <div class="item-historial">
            <span>${registro.peso} kg / ${registro.altura} m = ${registro.imc.toFixed(2)}</span>
            <span>${registro.fecha}</span>
        </div>
    `).join('');
}

/* ============================================
   ERROR DETECTABLE Y SOLUCIÓN IMPLEMENTADA
   (SEGÚN SUGERENCIA DE IA)
   
   PROBLEMA IDENTIFICADO:
   Problemas potenciales de precisión flotante
   si el usuario ingresa valores muy grandes o
   con muchos decimales.
   
   Ejemplo del error:
   21.4142135... podría mostrarse incorrectamente
   
   SOLUCIONES APLICADAS:
   
   1. Función calcularIMC():
      - Usa Math.round(imc * 100) / 100
      - Esto redondea a 2 decimales de forma segura
   
   2. Función mostrarResultado():
      - Usa toFixed(2) al mostrar valores
      - Garantiza siempre 2 decimales en la interfaz
   
   3. Función validarDatos():
      - Usa parseFloat() correctamente
      - Valida rangos realistas
   
   RESULTADO:
   La precisión es consistente y predecible,
   evitando confusiones al usuario.
   ============================================ */
