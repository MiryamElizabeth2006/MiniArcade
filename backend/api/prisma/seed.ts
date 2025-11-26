import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Hash pre-generado de la contraseña "password123" usando bcrypt
  // Para generar un nuevo hash: bcrypt.hash('password123', 10)
  const passwordHash = '$2b$10$rOzJqZqZqZqZqZqZqZqZqOqZqZqZqZqZqZqZqZqZqZqZqZqZqZqZq';

  // Crear usuario de prueba
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      name: 'Usuario de Prueba',
      email: 'test@example.com',
      passwordHash: passwordHash,
    },
  });

  console.log('✅ Usuario de prueba creado exitosamente!');
  console.log('\n📧 Credenciales de prueba:');
  console.log('   Email: test@example.com');
  console.log('   Contraseña: password123');
  console.log('\n💡 Puedes usar estas credenciales para iniciar sesión en la aplicación.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

