document.addEventListener('DOMContentLoaded', () => {
    // Seleccionar todos los inputs
    const inputs = document.querySelectorAll('input[type="number"]');
    
    // Seleccionar elementos donde mostraremos los resultados
    const costoTotalDisplay = document.getElementById('costo-total');
    const precioVentaDisplay = document.getElementById('precio-venta');
    const gananciaNetaDisplay = document.getElementById('ganancia-neta');

    // Añadir event listener para que el cálculo sea en tiempo real al escribir
    inputs.forEach(input => {
        input.addEventListener('input', calculatePrice);
    });

    function calculatePrice() {
        // Obtener valores de los inputs
        const mercaderia = parseFloat(document.getElementById('costo-mercaderia').value) || 0;
        const transporte = parseFloat(document.getElementById('costo-transporte').value) || 0;
        const empaque = parseFloat(document.getElementById('costo-empaque').value) || 0;
        const otros = parseFloat(document.getElementById('otros-costos').value) || 0;
        const margen = parseFloat(document.getElementById('margen-ganancia').value) || 0;

        // Calcular el Costo Total
        const costoTotal = mercaderia + transporte + empaque + otros;

        // Calcular Precio de Venta
        let precioVenta = 0;
        let gananciaNeta = 0;

        if (costoTotal > 0) {
            // Calculamos la ganancia basada en un markup (porcentaje sobre el costo)
            gananciaNeta = costoTotal * (margen / 100);
            precioVenta = costoTotal + gananciaNeta;
        }

        // Formatear números a moneda estándar
        const formatCurrency = (value) => {
            return new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
                minimumFractionDigits: 2
            }).format(value);
        };

        // Actualizar la interfaz con animaciones sutiles
        costoTotalDisplay.textContent = formatCurrency(costoTotal);
        gananciaNetaDisplay.textContent = formatCurrency(gananciaNeta);
        precioVentaDisplay.textContent = formatCurrency(precioVenta);
    }
});
