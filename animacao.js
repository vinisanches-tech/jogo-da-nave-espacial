//obs: animacao.prototype repartido nas demais gera mais linhas de codigo, metodo correto conforme as demais classes
// animacao.prototype ={ novoSprite: function(..){},}

function Animacao(contexto) {
    this.contexto = contexto;
    this.sprites = [];
    this.ligado = false;
    this.processamentos = [];
    this.spritesExcluir = [];
    this.processamentosExcluir = [];
    this.ultimoCiclo = 0;
    this.decorrido = 0;
}

Animacao.prototype.novoSprite = function(sprite) {
    this.sprites.push(sprite);
    sprite.animacao = this; //referencia o objeto a animacao
};

Animacao.prototype.ligar = function() {
    this.ligado = true;
    this.proximoFrame();
};

Animacao.prototype.desligar = function() {
    this.ligado = false;
};

Animacao.prototype.proximoFrame = function() {
//continuar proximo frame?
    if (!this.ligado) return;

    var agora = new Date().getTime();
    if (this.ultimoCiclo == 0) this.ultimoCiclo = agora;
    this.decorrido = agora - this.ultimoCiclo;

    this.limparTela();

// atualizar estado do sprite
    for (var i in this.sprites) 
        this.sprites[i].atualizar();

//desenhar o sprite
    for(var i in this.sprites)
        this.sprites[i].desenhar();
    
//processamentos gerais
for (var i in this.processamentos)
    this.processamentos[i].processar();


//processamento de exclusoes
    this.processarExclusoes();

//atualizar instate do ultimo ciclo
    this.ultimoCiclo = agora;

//chamar proximo ciclo
    var animacao = this;
    requestAnimationFrame(function() {
        animacao.proximoFrame();
    });
};

Animacao.prototype.limparTela = function() {
    var ctx = this.contexto;
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
};

Animacao.prototype.novoProcessamento = function(processamento) {
    this.processamentos.push(processamento);
    processamento.animacao = this;
};

Animacao.prototype.excluirSprite = function(sprite) {
    this.spritesExcluir.push(sprite);
};

Animacao.prototype.excluirProcessamento = function(processamento) {
    this.processamentosExcluir.push(processamento);
};

Animacao.prototype.processarExclusoes = function() {
        //verificar todos elementos, menos excluidos. para apagar da memoria os não mais necessarios
        var novoSprites = [];
        var novoProcessamentos = [];
        var novoArray = [];

        //adicionar somente os elementos nao excluidos
        for (var i in this.sprites) {
            if (this.spritesExcluir.indexOf(this.sprites[i]) == -1)
                novoArray.push(this.sprites[i]);
        }
    for (var i in this.processamentos) {
        if (this.processamentosExcluir.indexOf
            (this.processamentos[i]) == -1)
            novoProcessamentos.push(this.processamentos[i]);
    }
    //limpar os arrays de exclusão
    this.spritesExcluir = [];
    this.processamentosExcluir = [];

    //substituir os arrays velhos pelos novos
    this.sprites = novoArray;
    this.processamentos = novoProcessamentos;
};
