let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")

function escolherPersonagem(nomePersonagem, imagemPersonagem, cor){
    nome.innerHTML = nomePersonagem
    personagem.src = imagemPersonagem
    nome.style.color = cor
}

function lerFoto(foto){
    let leitor = new FileReader()
    leitor.readAsDataURL(foto.files[0])
    leitor.onload = async function(){
        let desenho = await puter.ai.txt2img("transforme a pessoa desta foto em um personagem de videogame: contorno preto grosso, cores vivas, meio corpo, mantendo o rosto parecido. fundo totalmente transparente: sem cenario, sem chao e sem sombra.", leitor.result)
        escolherPersonagem('Você', desenho, '#cadd22')
    }
}