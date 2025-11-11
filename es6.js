const alunos = [
    {nome: 'Havila', nota: 6},
    {nome: 'Ravel', nota: 9},
    {nome: 'Gabriel', nota: 6},
    {nome: 'Heitor', nota: 10},
    {nome: 'Sidiane', nota: 4},
    {nome: 'Allison', nota: 8},
    {nome: 'Hesdrer', nota: 0},
    {nome: 'Adriano', nota: 2}
]

function notaDosAlunos() {
    alunos.filter(aluno => {
        return aluno.nota >= 6;
    });

    alunos.forEach((aluno => {
        if (aluno.nota >= 6) {
            console.log(`${aluno.nome} Foi Aprovado(a) com a nota ${aluno.nota}! 😎`)
        }else{ 
            console.log(`${aluno.nome} Foi Reprovado(a) com a nota ${aluno.nota}! 😭`)
        }
    }));
};

notaDosAlunos();