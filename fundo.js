function Fundo(context, imagem) {
    this.context = context;
    this.imagem = imagem;
    this.velocidade = 0;
    this.posicaoEmenda = 0;
}
Fundo.prototype = {
    atualizar: function() {
//atualizar posicao de emenda
        this.posicaoEmenda += this.velocidade * this.animacao.decorrido / 1000;

//emenda passou da posição, reiniciar o loop
        if (this.posicaoEmenda >= this.context.canvas.height) {
            this.posicaoEmenda = 0;
    }
},
    desenhar: function() {
        var img = this.imagem;

        var largura = this.context.canvas.width;
        var altura = this.context.canvas.height;

    //primeira imagem
        var posicaoY = Math.round(this.posicaoEmenda % altura);

    this.context.drawImage(img, 0, posicaoY - altura, largura, altura);

    // loop
    this.context.drawImage(img, 0, posicaoY, largura, altura);

    }
}