function Nave(context, teclado, imagem, imagemExplosao) {
    this.context = context;
    this.teclado = teclado;
    this.imagem = imagem;
    this.x = 0;
    this.y = 0;
    this.velocidade = 0;
    this.largura = 100;
    this.altura = 80;
    this.imagemExplosao = imagemExplosao;
    this.acabaramVidas = null;
    this.vidasExtras = 3;
    
}
Nave.prototype = {
// ler teclado e mover nave. descontar tamanho da nave e nao ultrapassar borda do site
    atualizar: function() {

        //cronometrar movimento da nave
        var incremento = this.velocidade * this.animacao.decorrido / 1000;

        if(this.teclado.pressionada(SETA_ESQUERDA) && this.x > 0)
            this.x -= incremento;
    
        if(this.teclado.pressionada(SETA_DIREITA) &&
        this.x < this.context.canvas.width - this.largura)
            this.x += incremento;

        if(this.teclado.pressionada(SETA_ACIMA) && this.y > 0)
            this.y -= incremento;

        if (this.teclado.pressionada(SETA_ABAIXO) &&
        this.y < this.context.canvas.height - this.altura)
            this.y += incremento; //evitar de nascer fora da tela

            //nao utilizado else para possibilitar apertar mais de 1 tecla ao mesmo tempo
        },
    desenhar: function() {
        this.context.drawImage(this.imagem, this.x, this.y, this.largura, this.altura);
        

    },
    atirar: function() {

        var tiroEsquerda = new Tiro(this.context, this);
        tiroEsquerda.x = this.x + 30;

        var tiroDireita = new Tiro(this.context, this);
        tiroDireita.x = this.x + this.largura - 30 - tiroDireita.largura;

        animacao.novoSprite(tiroEsquerda);
        animacao.novoSprite(tiroDireita);

// adicionando colisão
        this.colisor.novoSprite(tiroEsquerda);
        this.colisor.novoSprite(tiroDireita);

    },
    retangulosColisao: function(){
     
//ajustar valores conforme formato da nave
var rets =
[
    {x:this.x+2, y: this.y+26, largura: 28, altura: 33},
    {x:this.x+30, y: this.y+3, largura: 40, altura: 74},
    {x:this.x+70, y: this.y+26, largura: 28, altura: 33}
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
        //se colidiu com Ovni
        if (outro instanceof Ovni) {
            this.animacao.excluirSprite(this);
            this.animacao.excluirSprite(outro);
            this.colisor.excluirSprite(this);
            this.colisor.excluirSprite(outro);
            
            var exp1 = new Explosao(this.context, this.imagemExplosao,  this.x + this.largura / 2 - 32, this.y + this.altura / 2 - 32)
            var exp2 = new Explosao(this.context, this.imagemExplosao, outro.x, outro.y);

            this.animacao.novoSprite(exp1);
            this.animacao.novoSprite(exp2);

               var nave = this;
               exp1.fimDaExplosao = function() {
                nave.vidasExtras--;

                if (nave.vidasExtras < 0) {
                    if (nave.acabaramVidas) nave.acabaramVidas();
                }
                else {
                    //recolocar nave
                    nave.colisor.novoSprite(nave);
                    nave.animacao.novoSprite(nave);

                    nave.posicionar();
                    };
                };
            }
        },
    posicionar: function(){
        var canvas = this.context.canvas;
        this.x = canvas.width / 2 - nave.largura / 2;
        this.y = canvas.height - nave.altura;
    }
    }
