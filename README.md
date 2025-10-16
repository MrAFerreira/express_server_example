# Server example

Exemplo de servidor para o curso de Introdução a Javascript da CFA.

Para instalar os packages necessários (só precisa de ser feito uma vez), escrever no terminal:

```bash
npm install
```

Para correr o servidor basta escrever no terminal (aberto nesta pasta):

```bash
node app.js
```

O servidor passa a estar disponível em `http://localhost:5000/` e contém 3 endpoints:

| Endpoint       | Informação                                                                                                          |
| -------------- | ------------------------------------------------------------------------------------------------------------------- |
| /              | Retorna "Hello world"                                                                                               |
| /all           | Retorna um array com todos os países                                                                                |
| /country/:cca3 | Retorna um objeto com informação de um país, sendo `:cca3` o código de 3 dígitos desse país (como PRT, ESP, FRA...) |

Utilizado em conjunto com o seguinte [Client](https://github.com/MrAFerreira/next_client_example)
