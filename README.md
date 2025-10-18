# API REST con Autenticación Básica

Este proyecto implementa una API REST con autenticación básica y un frontend para realizar login.

## 🚀 Características

- **Backend**: API REST con Node.js y Express
- **Autenticación**: JWT (JSON Web Tokens)
- **Frontend**: HTML, CSS y JavaScript vanilla
- **Almacenamiento**: localStorage para persistencia de sesión
- **Seguridad**: Contraseñas hasheadas con bcrypt

## 📋 Requisitos

- Node.js (versión 14 o superior)
- npm o yarn

## 🛠️ Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd api-rest-login
```

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor:
```bash
npm start
```

Para desarrollo con auto-reload:
```bash
npm run dev
```

## 🌐 Uso

1. Abre tu navegador en `http://localhost:3000`
2. Usa las credenciales de prueba:
   - **Admin**: admin@test.com / password
   - **Usuario**: user@test.com / password

## 📡 Endpoints de la API

### POST /login
Autentica un usuario y devuelve un token JWT.

**Request:**
```json
{
  "email": "admin@test.com",
  "password": "password"
}
```

**Response (éxito):**
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "email": "admin@test.com",
      "name": "Administrador"
    }
  }
}
```

**Response (error):**
```json
{
  "success": false,
  "message": "Credenciales inválidas"
}
```

### GET /verify
Verifica la validez de un token JWT.

**Headers:**
```
Authorization: Bearer <token>
```

## 🔧 Estructura del Proyecto

```
api-rest-login/
├── server.js          # Servidor principal
├── package.json       # Dependencias y scripts
├── public/            # Frontend
│   ├── index.html     # Página principal
│   ├── styles.css     # Estilos
│   └── script.js      # Lógica del frontend
└── README.md          # Documentación
```

## 🔐 Seguridad

- Las contraseñas están hasheadas con bcrypt
- Los tokens JWT tienen expiración de 24 horas
- Validación de entrada en el servidor
- CORS habilitado para el frontend

## 🎯 Funcionalidades del Frontend

- Formulario de login responsivo
- Validación de campos
- Manejo de estados de carga
- Persistencia de sesión con localStorage
- Interfaz de usuario moderna y atractiva
- Mensajes de éxito y error
- Función de logout

## 📝 Notas de Desarrollo

- El proyecto usa credenciales hardcoded para simplicidad
- En producción, usar una base de datos real
- Configurar variables de entorno para la clave JWT
- Implementar rate limiting para prevenir ataques de fuerza bruta

## 🐛 Solución de Problemas

Si el servidor no inicia:
1. Verifica que el puerto 3000 esté disponible
2. Reinstala las dependencias: `npm install`
3. Verifica la versión de Node.js: `node --version`

## 📄 Licencia

MIT License
"# s11-api-autentificacion" 
