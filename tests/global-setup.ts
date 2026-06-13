import { execSync } from 'child_process'

export default async function globalSetup() {
  console.log('Starting test MongoDB container...')
  execSync('docker compose -f docker-compose.test.yml up -d --wait', {
    stdio: 'inherit',
  })
  console.log('Test DB ready on port 27018')
}
