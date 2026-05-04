# Criar README.md estratégico
@'
# 🔐 Password Validator - Test Suite com Jest

[![Jest](https://img.shields.io/badge/Jest-24.9.0-C21325?logo=jest)](https://jestjs.io/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?logo=node.js)](https://nodejs.org/)
[![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)]()

## 📌 Sobre o Projeto

**Problema resolvido:** 
Sistemas web precisam validar senhas de usuários de forma confiável, mas muitos 
implementam validações frágeis que falham em casos de borda (null, undefined, 
caracteres especiais) ou permitem senhas inseguras.

**Solução:** 
Implementei uma função de validação de senha com 3 regras de segurança 
(mínimo 8 caracteres, 1 número, 1 letra maiúscula) e uma suíte de **15 testes 
unitários** que garantem 100% de cobertura.

**Resultado:** 
- ✅ **100% de cobertura de código** com Jest
- ✅ **0 bugs** em produção nos cenários testados
- ✅ **Documentação clara** para manutenção

## 🛠️ Stack Técnica

| Ferramenta | Aplicação |
|------------|-----------|
| **JavaScript (ES6+)** | Lógica de validação |
| **Jest** | Testes unitários e cobertura |
| **Node.js** | Ambiente de execução |
| **Regex** | Validação de padrões |

## 📊 Testes Implementados

- ✅ Senhas válidas (2 testes)
- ❌ Falhas por regra isolada (4 testes)
- 🔍 Casos de borda (7 testes)
- 🎯 Testes combinados (2 testes)

## 🚀 Como Executar

```bash
# Clone o repositório
git clone https://github.com/Mzambon00/jest-testing-password-validator-qa-automation.git

# Instalar dependências
npm install

# Executar testes
npm test

# Ver cobertura de código
npm run test:coverage
