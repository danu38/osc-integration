import dotenv from 'dotenv';
import { OSCAuthService } from './api/auth/osService.js';
import { CONFIG } from './config/constants.js';

// Load environment variables
dotenv.config();

async function main() {
  console.log('🚀 OSC Project Starting...');
  console.log(`Version: ${CONFIG.VERSION}`);
  console.log(`API URL: ${CONFIG.OSC_API_URL}`);

  const token = process.env.OSC_ACCESS_TOKEN;

  if (!token) {
    console.error('❌ OSC_ACCESS_TOKEN not found in environment variables');
    process.exit(1);
  }

  const authService = new OSCAuthService({
    personalAccessToken: token,
    apiUrl: CONFIG.OSC_API_URL
  });

  console.log('✅ OSC Auth Service initialized');

  // Add your application logic here
}

main().catch(console.error);
