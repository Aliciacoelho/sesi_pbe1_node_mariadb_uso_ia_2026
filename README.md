# Backend - Usos de Inteligência Artificial

## Descrição
Este projeto consiste no desenvolvimento de um Back-end para o gerenciamento de registros de utilização de Inteligência Artificial por empresas, escolas e pessoas.

O sistema permite cadastrar usuários, realizar login e gerenciar informações sobre os usos de IA, incluindo sistema utilizado, tipo de aplicação, finalidade, tecnologia empregada, nível de risco e necessidade de revisão humana.

O objetivo é organizar essas informações em um banco de dados para facilitar pesquisas e análises sobre a utilização da Inteligência Artificial.

## Diagrama de Classes
![Diagrama](docs/diagrama_classes.png)
![Diagrama](docs/der_uso_ia.png)

## Tecnologias Utilizadas
- Node.js
- JavaScript
- Express
- MariaDB / MySQL
- VsCode
- Draw.io

## Passo a passo para testar
1. Abra o terminal e a pasta do projeto
2. Instale as dependências:
```npm install```
3. Certifique-se de que o MySQL esteja em execução e que o banco gestao_residuos tenha sido criado utilizando o script db/script.sql.
4. Confira as configurações de conexão com o banco no arquivo src/db.js.
5. Inicie o servidor Node.js:
```node server.js```
Caso o arquivo server.js esteja dentro da pasta src, utilize node src/server.js.
6.Acesse http://localhost:3000 para verificar se o servidor está funcionando.
7.Abrir o Thunder Client e realizar as requisições para testar as rotas da API.

## Print dos testes

Listar todos os usuários :
<br>
![GET](docs/get-usuario.png)

Cadastrar usuário : 
<br>
![POST](docs/post-usuario.png)

Atualizar os dados do usuário :
<br>
![PUT](docs/put-usuario.png)

Excluir usuário : 
<br>
![DELETE](docs/delete-usuario.png)


Listar os registros de uso de IA :
<br>
![GET](docs/get-IA.png)

Cadastrar um uso de IA : 
<br>
![POST](docs/post-IA.png)

Atualização de um registro : 
<br>
![PUT](docs/put-IA.png)

Excluir registro : 
<br>
![DELETE](docs/delete-IA.png)



# sesi_pbe1_node_mariadb_uso_ia_2026
