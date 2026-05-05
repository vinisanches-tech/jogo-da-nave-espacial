
function Painel(context, nave) {
    this.context = context;
    this.nave = nave;

    //tamanho icone
    this.iconeLargura = 38;
    this.iconeAltura = 30;

    //espaco entre icones
    this.espacamento = 10;

    //posicao painel
    this.x = 20;
    this.y = 20;
    
    //score
    this.pontuacao = 0;

}

Painel.prototype = {
    atualizar: function() {

    },
    desenhar: function() {

        var ctx = this.context;
        var x = this.x;
        var y = this.y;

        ctx.save();
        
        for (var i = 1; i <= this.nave.vidasExtras; i++) {
           ctx.drawImage(
            this.nave.imagem, x, y, this.iconeLargura, this.iconeAltura);

            x += this.iconeLargura + this.espacamento;
        }
        ctx.restore();

        //pontuacao
        ctx.save();
        ctx.fillStyle = 'white';
        ctx.font = 'arial';
        ctx.fillText('Pontos: '+ this.pontuacao, 20, 75);
        ctx.restore();
    }
};