const validarSenha = require('../../src/validarSenha');

describe('Validador de Senha - Testes Automatizados', () => {
    
    describe('✅ Casos de Sucesso - Senha Válida', () => {
        test('Deve aceitar senha com 8+ caracteres, número e maiúscula', () => {
            expect(validarSenha('Abc12345')).toBe(true);
            expect(validarSenha('SenhaForte1')).toBe(true);
            expect(validarSenha('Xyz987654')).toBe(true);
        });
        
        test('Deve aceitar senha com mais de 8 caracteres', () => {
            expect(validarSenha('SuperSegura123')).toBe(true);
        });
    });
    
    describe('❌ Falha em cada regra isoladamente', () => {
        test('Deve rejeitar senha com menos de 8 caracteres', () => {
            expect(validarSenha('Ab1')).toBe(false);
            expect(validarSenha('Test1')).toBe(false);
            expect(validarSenha('A1')).toBe(false);
        });
        
        test('Deve rejeitar senha sem número', () => {
            expect(validarSenha('Abcdefgh')).toBe(false);
            expect(validarSenha('SenhaForte')).toBe(false);
            expect(validarSenha('ABCDEFGH')).toBe(false);
        });
        
        test('Deve rejeitar senha sem letra maiúscula', () => {
            expect(validarSenha('abc12345')).toBe(false);
            expect(validarSenha('senhafraca1')).toBe(false);
            expect(validarSenha('tudo minusculo99')).toBe(false);
        });
        
        test('Deve rejeitar senha que falha em múltiplas regras', () => {
            expect(validarSenha('abc')).toBe(false);
            expect(validarSenha('abcdefgh')).toBe(false);
            expect(validarSenha('12345678')).toBe(false);
            expect(validarSenha('ABCDEFGH')).toBe(false);
        });
    });
    
    describe('🔍 Casos de Borda (Edge Cases)', () => {
        test('Deve rejeitar string vazia', () => {
            expect(validarSenha('')).toBe(false);
        });
        
        test('Deve rejeitar null', () => {
            expect(validarSenha(null)).toBe(false);
        });
        
        test('Deve rejeitar undefined', () => {
            expect(validarSenha(undefined)).toBe(false);
        });
        
        test('Deve lidar com senha contendo espaços', () => {
            expect(validarSenha('   ')).toBe(false);
            expect(validarSenha('Senha Com Espaco 1')).toBe(true);
        });
        
        test('Deve rejeitar números sem letras', () => {
            expect(validarSenha('12345678')).toBe(false);
        });
        
        test('Deve aceitar caracteres especiais (não exigidos mas permitidos)', () => {
            expect(validarSenha('Abc@1234')).toBe(true);
            expect(validarSenha('Senha#Forte99')).toBe(true);
        });
        
        test('Deve lidar com números como entrada (não string)', () => {
            expect(validarSenha(12345678)).toBe(false);
        });
    });
    
    describe('🎯 Testes Combinados', () => {
        test('Deve aceitar senha no limite mínimo (8 caracteres)', () => {
            expect(validarSenha('A1b2c3d4')).toBe(true);
        });
        
        test('Deve aceitar senha com exatamente 1 número', () => {
            expect(validarSenha('ABCDEFG1')).toBe(true);
        });
    });
});
