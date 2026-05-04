function validarSenha(senha) {
    // Tratar casos nulos ou undefined
    if (senha === null || senha === undefined) {
        return false;
    }
    
    // Converter para string caso não seja
    const senhaStr = String(senha);
    
    // Regras de validação
    const temMinimoCaracteres = senhaStr.length >= 8;
    const temNumero = /\d/.test(senhaStr);
    const temMaiuscula = /[A-Z]/.test(senhaStr);
    
    // Todas as regras devem ser verdadeiras
    return temMinimoCaracteres && temNumero && temMaiuscula;
}

module.exports = validarSenha;
