/**
 * Cria ou atualiza um administrador do LFF Industries Control Panel.
 *
 * Uso:
 *   npm run db:admin -- --email "voce@exemplo.com" --nome "Seu Nome"
 *
 * A senha nao vai na linha de comando: o script gera uma senha forte e a
 * imprime uma unica vez, ou le a variavel ADMIN_PASSWORD quando ela existe.
 * Nao ha cadastro publico de administrador, e este script e o unico caminho.
 */
import { randomBytes } from 'node:crypto'
import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../src/lib/password'

const prisma = new PrismaClient()

function argumento(nome: string): string | undefined {
  const i = process.argv.indexOf(`--${nome}`)
  if (i === -1) return undefined
  return process.argv[i + 1]
}

function senhaForte(): string {
  // 24 bytes em base64url: entropia suficiente e facil de copiar.
  return randomBytes(24).toString('base64url')
}

async function main() {
  const email = (argumento('email') ?? process.env.ADMIN_EMAIL ?? '').trim().toLowerCase()
  const nome = (argumento('nome') ?? process.env.ADMIN_NOME ?? '').trim()

  if (!email || !email.includes('@')) {
    console.error('Informe o e-mail: npm run db:admin -- --email "voce@exemplo.com" --nome "Seu Nome"')
    process.exitCode = 1
    return
  }
  if (nome.length < 2) {
    console.error('Informe o nome: --nome "Seu Nome"')
    process.exitCode = 1
    return
  }

  const fornecida = process.env.ADMIN_PASSWORD
  if (fornecida && fornecida.length < 12) {
    console.error('ADMIN_PASSWORD precisa ter ao menos 12 caracteres.')
    process.exitCode = 1
    return
  }

  const senha = fornecida ?? senhaForte()
  const senhaHash = await hashPassword(senha)

  const existente = await prisma.adminUser.findUnique({ where: { email } })
  await prisma.adminUser.upsert({
    where: { email },
    create: { email, nome, senhaHash, ativo: true },
    update: { nome, senhaHash, ativo: true },
  })

  // Trocar a senha encerra as sessoes abertas daquele usuario.
  if (existente) {
    await prisma.adminSession.deleteMany({ where: { userId: existente.id } })
  }

  console.log('')
  console.log(existente ? 'Administrador atualizado.' : 'Administrador criado.')
  console.log('  e-mail: ' + email)
  if (!fornecida) {
    console.log('  senha:  ' + senha)
    console.log('')
    console.log('Guarde esta senha agora: ela nao sera exibida de novo.')
  } else {
    console.log('  senha:  a que voce passou em ADMIN_PASSWORD')
  }
  console.log('')
}

main()
  .catch((erro) => {
    console.error('Falhou:', erro instanceof Error ? erro.message : erro)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
