# Credenciales de Prueba

## Usuario de Prueba

**Email:** `test@example.com`  
**Contraseña:** `password123`

## Opciones para crear el usuario

### Opción 1: Usar el registro de la aplicación (Recomendado)

1. Abre la aplicación móvil
2. Ve a la pantalla de registro
3. Completa el formulario con:
   - **Nombre:** Usuario de Prueba
   - **Email:** test@example.com
   - **Contraseña:** password123
   - **Confirmar Contraseña:** password123
4. Presiona "Registrarse"

### Opción 2: Ejecutar el script de seed

Si el backend está implementado y funcionando:

```bash
cd backend/api
npm run seed
```

O si prefieres usar Prisma directamente:

```bash
cd backend/api
npx prisma db seed
```

### Opción 3: Crear manualmente desde la base de datos

Si necesitas crear el usuario directamente en PostgreSQL, primero necesitas generar un hash de la contraseña usando bcrypt. Puedes hacerlo ejecutando:

```javascript
const bcrypt = require('bcrypt');
bcrypt.hash('password123', 10).then(hash => console.log(hash));
```

Luego inserta el usuario con ese hash en la base de datos.

## Nota Importante

⚠️ **El backend de autenticación debe estar implementado** para que el login funcione. Si aún no está implementado, necesitarás:

1. Implementar los endpoints `/auth/login` y `/auth/register` en el backend
2. Usar bcrypt para hashear y verificar contraseñas
3. Generar y validar tokens JWT (opcional pero recomendado)

## Prueba Rápida

Una vez que tengas el usuario creado, puedes iniciar sesión con:
- **Email:** test@example.com
- **Contraseña:** password123

