---
x-title: diagrama sankey — fluxo / caminho de conversão
x-desc: 'Referência rápida do `type=sankey` no x-cmd/draw. Visualização de fluxo / caminho de conversão (usuários da origem → passos do meio → destino). Parâmetros: nodes + links descrevem o fluxo.'
x-sidebar: sankey
x-keywords: sankey, diagrama sankey, draw, svg, fluxo, caminho de conversão
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama sankey do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw sankey diagram'
---

# diagrama sankey — fluxo / caminho de conversão

## Exemplos (o que se vê é o que a URL entrega; clique para explorar)

**Funil de conversão de usuários**

```text
https://x-cmd.com/draw?type=sankey&labels=Visitor,Signup,Active,Paid,Churn&links=Visitor>Signup:1000;Signup>Active:600;Active>Paid:200;Active>Churn:300&title=User%20conversion
```

[![Funil de conversão de usuários](https://x-cmd.com/draw?type=sankey&labels=Visitor,Signup,Active,Paid,Churn&links=Visitor>Signup:1000;Signup>Active:600;Active>Paid:200;Active>Churn:300&title=User%20conversion)](https://x-cmd.com/draw/explore?type=sankey&labels=Visitor,Signup,Active,Paid,Churn&links=Visitor>Signup:1000;Signup>Active:600;Active>Paid:200;Active>Churn:300&title=User%20conversion)

**Fluxo de energia**

```text
https://x-cmd.com/draw?type=sankey&labels=Solar,Wind,Nuclear,Grid,Home,Industry&links=Solar>Grid:500;Wind>Grid:800;Nuclear>Grid:300;Grid>Home:400;Grid>Industry:1200&title=Energy%20flow
```

[![Fluxo de energia](https://x-cmd.com/draw?type=sankey&labels=Solar,Wind,Nuclear,Grid,Home,Industry&links=Solar>Grid:500;Wind>Grid:800;Nuclear>Grid:300;Grid>Home:400;Grid>Industry:1200&title=Energy%20flow)](https://x-cmd.com/draw/explore?type=sankey&labels=Solar,Wind,Nuclear,Grid,Home,Industry&links=Solar>Grid:500;Wind>Grid:800;Nuclear>Grid:300;Grid>Home:400;Grid>Industry:1200&title=Energy%20flow)

**Ciclo de vida do PR (tipo→desfecho→idade)**

```text
https://x-cmd.com/draw?type=sankey&labels=feat,fix,docs,chore,merged,closed,rejected,0-1y,1-2y,2y+&links=feat>merged:38;feat>closed:12;feat>rejected:8;fix>merged:33;fix>closed:6;fix>rejected:2;docs>merged:16;docs>closed:4;chore>merged:5;chore>closed:6;chore>rejected:6;merged>0-1y:52;merged>1-2y:28;merged>2y+:12;closed>0-1y:14;closed>1-2y:9;closed>2y+:5;rejected>0-1y:9;rejected>1-2y:5;rejected>2y+:2&title=Pull%20requests%20lifecycle&unit=prs
```

[![Ciclo de vida do PR (tipo→desfecho→idade)](https://x-cmd.com/draw?type=sankey&labels=feat,fix,docs,chore,merged,closed,rejected,0-1y,1-2y,2y+&links=feat>merged:38;feat>closed:12;feat>rejected:8;fix>merged:33;fix>closed:6;fix>rejected:2;docs>merged:16;docs>closed:4;chore>merged:5;chore>closed:6;chore>rejected:6;merged>0-1y:52;merged>1-2y:28;merged>2y+:12;closed>0-1y:14;closed>1-2y:9;closed>2y+:5;rejected>0-1y:9;rejected>1-2y:5;rejected>2y+:2&title=Pull%20requests%20lifecycle&unit=prs)](https://x-cmd.com/draw/explore?type=sankey&labels=feat,fix,docs,chore,merged,closed,rejected,0-1y,1-2y,2y+&links=feat>merged:38;feat>closed:12;feat>rejected:8;fix>merged:33;fix>closed:6;fix>rejected:2;docs>merged:16;docs>closed:4;chore>merged:5;chore>closed:6;chore>rejected:6;merged>0-1y:52;merged>1-2y:28;merged>2y+:12;closed>0-1y:14;closed>1-2y:9;closed>2y+:5;rejected>0-1y:9;rejected>1-2y:5;rejected>2y+:2&title=Pull%20requests%20lifecycle&unit=prs)

**Fluxo de verba (t=fund)**

```text
https://x-cmd.com/draw?type=sankey&t=fund&labels=Fees,Grants,Core,Ops,Docs&links=Fees>Core:50;Fees>Ops:20;Grants>Docs:30;Grants>Ops:10&title=Budget
```

[![Fluxo de verba (t=fund)](https://x-cmd.com/draw?type=sankey&t=fund&labels=Fees,Grants,Core,Ops,Docs&links=Fees>Core:50;Fees>Ops:20;Grants>Docs:30;Grants>Ops:10&title=Budget)](https://x-cmd.com/draw/explore?type=sankey&t=fund&labels=Fees,Grants,Core,Ops,Docs&links=Fees>Core:50;Fees>Ops:20;Grants>Docs:30;Grants>Ops:10&title=Budget)

**Pipeline (t=pipeline)**

```text
https://x-cmd.com/draw?type=sankey&t=pipeline&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Visitors>Forks:18;Stars>Forks:17;Forks>PRs:9;Visitors>PRs:3;PRs>Merged:7&title=Contributor%20funnel&unit=users
```

[![Pipeline (t=pipeline)](https://x-cmd.com/draw?type=sankey&t=pipeline&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Visitors>Forks:18;Stars>Forks:17;Forks>PRs:9;Visitors>PRs:3;PRs>Merged:7&title=Contributor%20funnel&unit=users)](https://x-cmd.com/draw/explore?type=sankey&t=pipeline&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Visitors>Forks:18;Stars>Forks:17;Forks>PRs:9;Visitors>PRs:3;PRs>Merged:7&title=Contributor%20funnel&unit=users)

**Uso típico**: fluxo da origem → passos do meio → destino (por exemplo, usuários da busca → página de chegada → cadastro → pago).

---

## Parâmetros

| parâmetro | significado | obrigatório |
| --- | --- | --- |
| `nodes=` | lista de nós, separados por vírgula | ✓ |
| `links=source,target,value;...` | conexões: origem → destino → valor; ponto e vírgula entre elas | ✓ |
| `title=` | título do gráfico | ✗ |

---



---

## Pegadinhas

- **Referência do nome do nó**: `source`/`target` nas conexões têm de **coincidir exatamente** com as cadeias em `nodes`
- **≤ 20 nós**: o gráfico fica apertado; além disso, vale agrupar
- **Conexões de valor zero não são desenhadas**: servem para esconder caminhos menos importantes
- **JSON é melhor para dados grandes**: muitos nós / conexões complexas → use JSON em `?d=`
