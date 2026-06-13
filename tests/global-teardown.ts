import { execSync } from 'child_process'

export default async function globalTeardown() {
  console.log('Destroying test MongoDB container...')
  execSync('docker compose -f docker-compose.test.yml down -v', {
    stdio: 'inherit',
  })
  console.log('Test DB destroyed')
}
