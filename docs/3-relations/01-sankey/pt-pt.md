---
x-title: diagrama sankey — fluxo / percurso de conversão
x-desc: 'Referência rápida de `type=sankey` no x-cmd/draw. Visualização de fluxo / percurso de conversão (utilizadores da origem → passos intermédios → destino). Parâmetros: nodes + links descrevem o fluxo.'
x-sidebar: sankey
x-keywords: sankey, diagrama sankey, draw, svg, fluxo, percurso de conversão
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'diagrama sankey do draw'
      inLanguage: 'pt-PT'
      about: 'x-cmd/draw sankey diagram'
---

# diagrama sankey — fluxo / percurso de conversão

## Exemplos (o que se vê é o que o URL dá; carregue para explorar)

**Funil de conversão de utilizadores**

```text
https://x-cmd.com/draw?type=sankey&labels=Visitor,Signup,Active,Paid,Churn&links=Visitor>Signup:1000;Signup>Active:600;Active>Paid:200;Active>Churn:300&title=User%20conversion
```

[![Funil de conversão de utilizadores](https://x-cmd.com/draw?type=sankey&labels=Visitor,Signup,Active,Paid,Churn&links=Visitor>Signup:1000;Signup>Active:600;Active>Paid:200;Active>Churn:300&title=User%20conversion)](https://x-cmd.com/draw/explore?type=sankey&labels=Visitor,Signup,Active,Paid,Churn&links=Visitor>Signup:1000;Signup>Active:600;Active>Paid:200;Active>Churn:300&title=User%20conversion)

**Fluxo de energia**

```text
https://x-cmd.com/draw?type=sankey&labels=Solar,Wind,Nuclear,Grid,Home,Industry&links=Solar>Grid:500;Wind>Grid:800;Nuclear>Grid:300;Grid>Home:400;Grid>Industry:1200&title=Energy%20flow
```

[![Fluxo de energia](https://x-cmd.com/draw?type=sankey&labels=Solar,Wind,Nuclear,Grid,Home,Industry&links=Solar>Grid:500;Wind>Grid:800;Nuclear>Grid:300;Grid>Home:400;Grid>Industry:1200&title=Energy%20flow)](https://x-cmd.com/draw/explore?type=sankey&labels=Solar,Wind,Nuclear,Grid,Home,Industry&links=Solar>Grid:500;Wind>Grid:800;Nuclear>Grid:300;Grid>Home:400;Grid>Industry:1200&title=Energy%20flow)

**Ciclo de vida do PR (tipo→resultado→idade)**

```text
https://x-cmd.com/draw?type=sankey&labels=feat,fix,docs,chore,merged,closed,rejected,0-1y,1-2y,2y+&links=feat>merged:38;feat>closed:12;feat>rejected:8;fix>merged:33;fix>closed:6;fix>rejected:2;docs>merged:16;docs>closed:4;chore>merged:5;chore>closed:6;chore>rejected:6;merged>0-1y:52;merged>1-2y:28;merged>2y+:12;closed>0-1y:14;closed>1-2y:9;closed>2y+:5;rejected>0-1y:9;rejected>1-2y:5;rejected>2y+:2&title=Pull%20requests%20lifecycle&unit=prs
```

[![Ciclo de vida do PR (tipo→resultado→idade)](https://x-cmd.com/draw?type=sankey&labels=feat,fix,docs,chore,merged,closed,rejected,0-1y,1-2y,2y+&links=feat>merged:38;feat>closed:12;feat>rejected:8;fix>merged:33;fix>closed:6;fix>rejected:2;docs>merged:16;docs>closed:4;chore>merged:5;chore>closed:6;chore>rejected:6;merged>0-1y:52;merged>1-2y:28;merged>2y+:12;closed>0-1y:14;closed>1-2y:9;closed>2y+:5;rejected>0-1y:9;rejected>1-2y:5;rejected>2y+:2&title=Pull%20requests%20lifecycle&unit=prs)](https://x-cmd.com/draw/explore?type=sankey&labels=feat,fix,docs,chore,merged,closed,rejected,0-1y,1-2y,2y+&links=feat>merged:38;feat>closed:12;feat>rejected:8;fix>merged:33;fix>closed:6;fix>rejected:2;docs>merged:16;docs>closed:4;chore>merged:5;chore>closed:6;chore>rejected:6;merged>0-1y:52;merged>1-2y:28;merged>2y+:12;closed>0-1y:14;closed>1-2y:9;closed>2y+:5;rejected>0-1y:9;rejected>1-2y:5;rejected>2y+:2&title=Pull%20requests%20lifecycle&unit=prs)

**Fluxo de financiamento (t=fund)**

```text
https://x-cmd.com/draw?type=sankey&t=fund&labels=Fees,Grants,Core,Ops,Docs&links=Fees>Core:50;Fees>Ops:20;Grants>Docs:30;Grants>Ops:10&title=Budget
```

[![Fluxo de financiamento (t=fund)](https://x-cmd.com/draw?type=sankey&t=fund&labels=Fees,Grants,Core,Ops,Docs&links=Fees>Core:50;Fees>Ops:20;Grants>Docs:30;Grants>Ops:10&title=Budget)](https://x-cmd.com/draw/explore?type=sankey&t=fund&labels=Fees,Grants,Core,Ops,Docs&links=Fees>Core:50;Fees>Ops:20;Grants>Docs:30;Grants>Ops:10&title=Budget)

**Pipeline (t=pipeline)**

```text
https://x-cmd.com/draw?type=sankey&t=pipeline&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Visitors>Forks:18;Stars>Forks:17;Forks>PRs:9;Visitors>PRs:3;PRs>Merged:7&title=Contributor%20funnel&unit=users
```

[![Pipeline (t=pipeline)](https://x-cmd.com/draw?type=sankey&t=pipeline&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Visitors>Forks:18;Stars>Forks:17;Forks>PRs:9;Visitors>PRs:3;PRs>Merged:7&title=Contributor%20funnel&unit=users)](https://x-cmd.com/draw/explore?type=sankey&t=pipeline&labels=Visitors,Stars,Forks,PRs,Merged&links=Visitors>Stars:84;Visitors>Forks:18;Stars>Forks:17;Forks>PRs:9;Visitors>PRs:3;PRs>Merged:7&title=Contributor%20funnel&unit=users)

**Uso típico**: fluxo da origem → passos intermédios → destino (por exemplo, utilizadores da pesquisa → página de chegada → registo → pago).

---

## Parâmetros

| parâmetro | significado | obrigatório |
| --- | --- | --- |
| `nodes=` | lista de nós, separados por vírgula | ✓ |
| `links=source,target,value;...` | ligações: origem → destino → valor; ponto e vírgula entre elas | ✓ |
| `title=` | título do gráfico | ✗ |

---



---

## Armadilhas

- **Referência do nome do nó**: `source`/`target` nas ligações têm de **coincidir exatamente** com as cadeias em `nodes`
- **≤ 20 nós**: o gráfico fica apertado; para além disso, convém agrupar
- **Ligações de valor zero não são desenhadas**: servem para esconder percursos menos importantes
- **O formato JSON é melhor para dados grandes**: muitos nós / ligações complexas → use JSON com `?d=`
