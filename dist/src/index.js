import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
const client = new PrismaClient();
async function createuser() {
    await client.users.create({
        data: {
            username: "Surya",
            password: "123",
            age: 20,
            city: "Chennai"
        }
    });
}
createuser();
//# sourceMappingURL=index.js.map