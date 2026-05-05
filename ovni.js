function Ovni(context, imagem, imagemExplosao) {
    this.context = context;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
    this.largura = 130;
    this.altura = 180;
    this.imagemExplosao = imagemExplosao;
}
Ovni.prototype = {

    atualizar: function() {
       this.y += 
         this.velocidade * this.animacao.decorrido / 1000;
         
        //excluir nave ao sumir da tela
        if (this.y > this.context.canvas.height) {
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
        }
    },

    desenhar: function() {
        var ctx = this.context;
        var img = this.imagem;
        ctx.drawImage(img, this.x, this.y, this.largura, this.altura);

    },
    retangulosColisao: function(){

    //ajustar valores conforme formato da nave
var rets =
[
    {x:this.x+43, y: this.y+64, largura: 43, altura: 16},
    {x:this.x+10, y: this.y+80, largura: 112, altura: 30},
    {x:this.x+56, y: this.y+110, largura: 20, altura: 7}
];

//desenhar retangulos visiveis
/* var ctx = this.context;
    for (var i in rets) {
        ctx.save();
        ctx.strokeStyle = 'yellow';
        ctx.strokeRect(rets[i].x, rets[i].y, rets[i].largura, rets[i].altura);
        ctx.restore();
    }
*/
    return rets;

    },
    colidiuCom:function(outro){
        //se colidiu com um Tiro, os dois desaparecem
        if(outro instanceof Tiro) {
            this.animacao.excluirSprite(this);
            this.colisor.excluirSprite(this);
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(outro);

            var explosao = new Explosao(this.context, this.imagemExplosao,  this.x + this.largura / 2 - 32, this.y + this.altura / 2 - 32);
            this.animacao.novoSprite(explosao);
        }
    }
}