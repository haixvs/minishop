const REQUIRED = ['MONGODB_URI'];

for (const key of REQUIRED) {
    if (!process.env[key]) {
        throw new Error(`Thiếu biến môi trường ${key}. Hãy kiểm tra file .env`);
    }
}

export const NODE_ENV = process.env.NODE_ENV ?? 'development';
export const PORT = Number(process.env.PORT ?? 3000);
export const MONGODB_URI = process.env.MONGODB_URI;