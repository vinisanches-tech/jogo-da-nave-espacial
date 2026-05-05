function Colisor () {
    this.sprites = []; 
    this.aoColidir = null;  
    this.spritesExcluir = [];
}

Colisor.prototype = {
    novoSprite: function(sprite) {
        this.sprites.push(sprite);
        sprite.colisor = this;
    },
    processar: function(){
        //verificacao de colisao
        for (var i in this.sprites) {
            for(var j in this.sprites) {
                //nao colidir um sprite nele mesmo
                if (i ==j) continue;

                //abstrair colisão
                this.testarColisao(this.sprites[i], this.sprites[j]);
            }
        }
    },
    testarColisao: function(sprite1, sprite2) {
        //obter os retangulos de colisão de cada sprite
        var rets1 = sprite1.retangulosColisao();
        var rets2 = sprite2.retangulosColisao();

        //testar colisoes entre eles
        colisoes:
        for (var i in rets1) {
            for (var j in rets2) {
                if (this.retangulosColidem(rets1[i], rets2[j])) {
                    //eles colidem! notificar
                    sprite1.colidiuCom(sprite2);
                    sprite2.colidiuCom(sprite1);

                //tratador geral
                if (this.aoColidir) this.aoColidir(sprite1, sprite2);
                
                    //parar de identificar os retangulos sprite, para não ver todos
                    break colisoes;
                }
            }
        }
    },
    retangulosColidem: function(ret1, ret2) {
        return (ret1.x + ret1.largura) > ret2.x &&
            ret1.x < (ret2.x + ret2.largura) &&
            (ret1.y + ret1.altura) > ret2.y &&
            ret1.y < (ret2.y + ret2.altura);

    }, // para evitar os pop ups infinitos de colisao
    stringUnica: function(sprite) {
        var str = '';
        var retangulos = sprite.retangulosColisao();
        for (var i in retangulos) {
            str += 'x:' + retangulos[i].x + ',' +
                    'y:' + retangulos[i].y + ',' +
                    'l:' + retangulos[i].largura + ',' +
                    'a:' + retangulos[i].altura + '\n';
        }
        return str;
    },
    processar: function() {
         //inicio com objeto vazio
        var jaTestados = new Object ();
           for (var i in this.sprites) {
            for (var j in this.sprites) {
                //nao colidir o sprite com ele mesmo
                if (i ==j) continue;

                // gerar strings unicas para objetos
                var id1 = this.stringUnica(this.sprites[i]);
                var id2 = this.stringUnica(this.sprites[j]);

                //criar os arrays se não existirem
                if (! jaTestados[id1]) jaTestados[id1] = [];
                if (! jaTestados[id2]) jaTestados[id2] = [];

                // teste de repetição
                if (! (jaTestados[id1].indexOf(id2) >=0 ||
                        jaTestados[id2].indexOf(id1) >=0) ) {

                            //abstrair colisão
                            this.testarColisao(this.sprites[i], this.sprites[j]);
                //registrando o teste
                jaTestados[id1].push(id2);
                jaTestados[id2].push(id1);

                }
            }
        }
        //deletar sprites
            this.processarExclusoes();

    },

    excluirSprite: function(sprite) {
        //deletar os sprites
        this.spritesExcluir.push(sprite); 
    },

    processarExclusoes: function() {
        //verificar todos elementos, menos excluidos. para apagar da memoria os não mais necessarios
        var novoArray = [];

        //adicionar somente os elementos nao excluidos
        for (var i in this.sprites) {
            if (this.spritesExcluir.indexOf(this.sprites[i]) == -1)
                novoArray.push(this.sprites[i]);
        }

        //limpar array de exclusoes
        this.spritesExcluir = [];

        //substituir array velho pelo novo
        this.sprites = novoArray;
    }
}
