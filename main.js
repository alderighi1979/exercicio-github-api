$(document).ready(function() {
    const nameElement = $('#name');
    const usernameElement = $('#username');
    const avatarElement = $('#avatar');
    const repositorioElement = $('#repositorios');
    const seguidoresElement = $('#seguidores');
    const seguindoElement = $('#seguindo');
    const linkElement = $('#link');

    fetch('https://api.github.com/users/alderighi1979')
        .then(function(resposta) {
            if (!resposta.ok) {
                throw new Error('Erro ao buscar dados do perfil.');
            }
            return resposta.json();
        })
        .then(function(json) {
            // Se o usuário não tiver um nome público cadastrado, exibe o login
            nameElement.text(json.name || json.login);
            usernameElement.text(`@${json.login}`);
            avatarElement.attr('src', json.avatar_url);
            seguidoresElement.text(json.followers);
            seguindoElement.text(json.following);
            repositorioElement.text(json.public_repos);
            linkElement.attr('href', json.html_url);
        })
        .catch(function(erro) {
            console.error('Ocorreu um erro ao buscar os dados do GitHub:', erro);
        });
});