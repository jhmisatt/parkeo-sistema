let usuarioActual = null;

// Alternar pestañas Login / Registro
document.getElementById('tab-login').addEventListener('click', () => {
    document.getElementById('form-login').classList.remove('oculto');
    document.getElementById('form-registro').classList.add('oculto');
    document.getElementById('tab-login').classList.add('activo');
    document.getElementById('tab-registro').classList.remove('activo');
});

document.getElementById('tab-registro').addEventListener('click', () => {
    document.getElementById('form-registro').classList.remove('oculto');
    document.getElementById('form-login').classList.add('oculto');
    document.getElementById('tab-registro').classList.add('activo');
    document.getElementById('tab-login').classList.remove('activo');
});

// Registro de usuario
document.getElementById('form-registro').addEventListener('submit', async (e) => {
    e.preventDefault();
    const datos = {
        nombre_completo: document.getElementById('reg-nombre').value,
        usuario: document.getElementById('reg-usuario').value,
        contrasena: document.getElementById('reg-contrasena').value
    };

    const res = await fetch('/api/auth/registro', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const json = await res.json();
    const msg = document.getElementById('mensaje-auth');
    msg.textContent = json.mensaje;
    msg.style.color = json.estado === 'ok' ? '#16a34a' : '#dc2626';
});

// Inicio de sesión
document.getElementById('form-login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const datos = {
        usuario: document.getElementById('login-usuario').value,
        contrasena: document.getElementById('login-contrasena').value
    };

    const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const json = await res.json();

    if (json.estado === 'ok') {
        usuarioActual = json.usuario;
        document.getElementById('vista-auth').classList.add('oculto');
        document.getElementById('vista-panel').classList.remove('oculto');
        document.getElementById('info-usuario').classList.remove('oculto');
        document.getElementById('nombre-sesion').textContent = `Hola, ${usuarioActual.nombre_completo}`;
        cargarDatosPanel();
    } else {
        const msg = document.getElementById('mensaje-auth');
        msg.textContent = json.mensaje;
        msg.style.color = '#dc2626';
    }
});

// Cerrar sesión
document.getElementById('btn-cerrar-sesion').addEventListener('click', () => {
    usuarioActual = null;
    document.getElementById('vista-panel').classList.add('oculto');
    document.getElementById('info-usuario').classList.add('oculto');
    document.getElementById('vista-auth').classList.remove('oculto');
});

// Cargar espacios y reservas integradas
async function cargarDatosPanel() {
    await cargarEspacios();
    await cargarReservas();
}

async function cargarEspacios() {
    const res = await fetch('/api/espacios');
    const json = await res.json();
    const contenedor = document.getElementById('grid-espacios');
    contenedor.innerHTML = '';

    json.datos.forEach((espacio) => {
        const div = document.createElement('div');
        div.className = `celda ${espacio.estado}`;
        div.innerHTML = `<strong>${espacio.codigo_celda}</strong><br><small>${espacio.tipo_vehiculo.toUpperCase()} - $${espacio.tarifa_hora}/h</small><br><span>${espacio.estado}</span>`;

        if (espacio.estado === 'libre') {
            div.addEventListener('click', () => {
                document.getElementById('res-id-espacio').value = espacio.id_espacio;
                document.getElementById('res-celda-texto').value = `${espacio.codigo_celda} ($${espacio.tarifa_hora}/h)`;
            });
        }
        contenedor.appendChild(div);
    });
}

// Confirmar reserva
document.getElementById('form-reserva').addEventListener('submit', async (e) => {
    e.preventDefault();
    const idEspacio = document.getElementById('res-id-espacio').value;
    if (!idEspacio) return alert('Selecciona primero una celda libre.');

    const datos = {
        id_usuario: usuarioActual.id_usuario,
        id_espacio: Number(idEspacio),
        placa_vehiculo: document.getElementById('res-placa').value,
        horas_estimadas: Number(document.getElementById('res-horas').value)
    };

    const res = await fetch('/api/reservas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    const json = await res.json();

    if (json.estado === 'ok') {
        const ticketDiv = document.getElementById('ticket-generado');
        ticketDiv.classList.remove('oculto');
        ticketDiv.innerHTML = `<strong>Ticket Generado:</strong> ${json.ticket.codigo_ticket}<br>Total a pagar: <strong>$${json.ticket.total_pagar}</strong>`;
        document.getElementById('form-reserva').reset();
        document.getElementById('res-id-espacio').value = '';
        cargarDatosPanel();
    } else {
        alert(json.mensaje);
    }
});

// Listar y liberar reservas activas
async function cargarReservas() {
    const res = await fetch('/api/reservas');
    const json = await res.json();
    const tbody = document.getElementById('tabla-reservas');
    tbody.innerHTML = '';

    json.datos.forEach((r) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${r.codigo_ticket}</td>
            <td>${r.codigo_celda}</td>
            <td>${r.placa_vehiculo}</td>
            <td>${r.horas_estimadas} h</td>
            <td>$${r.total_pagar}</td>
            <td><button class="btn-secundario" onclick="liberarCelda(${r.id_reserva})">Liberar</button></td>
        `;
        tbody.appendChild(tr);
    });
}

async function liberarCelda(idReserva) {
    await fetch(`/api/reservas/${idReserva}/liberar`, { method: 'PUT' });
    cargarDatosPanel();
}