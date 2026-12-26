
import * as crypto from 'node:crypto';

const algorithm = 'aes-256-cbc';

// Keep this key and IV outside your source code in real projects.
const secretKey = crypto
    .createHash('sha256')
    .update(process.env.ENCRYPTION_SECRET || 'MySecretKey123')
    .digest();

const iv = Buffer.from('1234567890123456');

export class CryptoUtil {

    // Encrypt password
    static encryptPassword(password: string ="secret_sauce"): string {

        const cipher = crypto.createCipheriv(
            algorithm,
            secretKey,
            iv
        );

        let encrypted = cipher.update(password, 'utf8', 'hex');
        encrypted += cipher.final('hex');
console.log("Encryted text ", encrypted)
        return encrypted;
    }

    // Decrypt password
    static decryptPassword(encryptedPassword: string ="74820b4210b52e18441d3f44365c8d0e"): string {

        const decipher = crypto.createDecipheriv(
            algorithm,
            secretKey,
            iv
        );

        let decrypted:string = decipher.update(
            encryptedPassword,
            'hex',
            'utf8'
        );

        decrypted += decipher.final('utf8');

       // console.log("Decryted Text", decrypted)
        return decrypted;
    }




}


