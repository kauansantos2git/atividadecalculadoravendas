function calcular(){
    const preco = parseFloat(document.getElementById('preco').value);
    const taxaPorcentagem = parseFloat(document.getElementById('taxa').value);
    const descontoProduto = parseFloat(document.getElementById('desconto').value);

    const valorTaxa = preco * (taxaPorcentagem/100);
    const lucroBruto = (preco - descontoProduto) - valorTaxa;

    const lucroArredondado = Math.ceil(lucroBruto);

    document.getElementById('out-taxa').innerText = "R$" + valorTaxa.toFixed(2);

    valorFinal = document.getElementById('out-lucro');
    valorFinal.innerText = "R$" + lucroArredondado.toFixed(2);
    
    if (lucroArredondado < 50) {
        valorFinal.style.color = "red";
    } else {
        valorFinal.style.color = "green";
    }

    document.getElementById('resultado').classList.remove('hidden');
}