---
x-title: ERD — as tabelas, os campos e como elas se relacionam
x-desc: 'ERD do x-cmd/draw (`/draw/erd`). Um nó por tabela, a lista de campos dentro do nó (linhas separadas por %0A), os relacionamentos nas arestas. O mesmo modelo de URL do diagrama de arquitetura.'
x-sidebar: ERD
x-keywords: erd, diagrama entidade-relacionamento, 实体关系图, draw, svg, esquema
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ERD do draw'
      inLanguage: 'pt-BR'
      about: 'x-cmd/draw 05-erd'
---

# ERD — as tabelas, os campos e como elas se relacionam

Uma tabela, um nó. A lista de campos fica dentro do nó, um campo por linha.
Os relacionamentos são arestas, rotuladas do jeito que você diria em voz alta.

```text
https://x-cmd.com/draw/erd?n=charts;table;charts;hash:string%20(pk)%250Atemplate:string%250Aspec:json%250Acreated_at:timestamp;r0c0&n=repos;table;repos;owner:string%20(pk)%250Aname:string%20(pk)%250Abranch:string%250Adata_repo:string;r1c0&n=branches;table;branches;repo:string%20(fk)%250Abranch:string%20(fk)%250Asha:string;r2c0&e=repos;branches;1:N&e=repos;charts;1:N
```

[![Diagrama ER](https://x-cmd.com/draw/erd?n=charts;table;charts;hash:string%20(pk)%250Atemplate:string%250Aspec:json%250Acreated_at:timestamp;r0c0&n=repos;table;repos;owner:string%20(pk)%250Aname:string%20(pk)%250Abranch:string%250Adata_repo:string;r1c0&n=branches;table;branches;repo:string%20(fk)%250Abranch:string%20(fk)%250Asha:string;r2c0&e=repos;branches;1:N&e=repos;charts;1:N)](https://x-cmd.com/draw/explore/erd?n=charts;table;charts;hash:string%20(pk)%250Atemplate:string%250Aspec:json%250Acreated_at:timestamp;r0c0&n=repos;table;repos;owner:string%20(pk)%250Aname:string%20(pk)%250Abranch:string%250Adata_repo:string;r1c0&n=branches;table;branches;repo:string%20(fk)%250Abranch:string%20(fk)%250Asha:string;r2c0&e=repos;branches;1:N&e=repos;charts;1:N)

São as tabelas do próprio draw: o depósito de links curtos e os repositórios
e branches para os quais ele aponta.

## 1. Parâmetros

| parâmetro | significado | padrão |
|---|---|---|
| `n=` | uma tabela: `id;type;label;fields;pos` | — |
| `e=` | um relacionamento: `from;to[;cardinality]` | — |
| `b=` | um grupo: `label;id id …` | — |
| `title=` | título do diagrama | — |
| `w=` / `h=` | tamanho da tela | tamanho natural |

## 2. Como escrever a lista de campos

A lista de campos é o quarto campo do nó, e **as linhas são separadas por
`%0A`** (uma quebra de linha na URL):

```
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
```

São três linhas: `id:int (pk)`, `name:text`, `created_at:timestamp`. O primeiro
campo do nó é o nome da tabela, então você vê esse nome como título.

Cada linha é desenhada como uma **linha de campo**: o nome à esquerda, o tipo
à direita (numa fonte monoespaçada, para os tipos alinharem na coluna) e um
selo de chave na frente.

**Marque a chave você mesmo** — `id:int (pk)` para chave primária,
`user_id:int (fk)` para chave estrangeira, `slug:text (uk)` para chave única.
O draw não adivinha: lê o marcador e desenha o selo.

## 3. O vocabulário

| tipo | o que é |
|---|---|
| `table` | uma tabela |
| `view` | uma visão sobre tabelas |

## 4. Armadilhas

- **A lista de campos é o quarto campo** — `id;type;name;fields;pos`. Deixe a
  posição de fora e as tabelas são empacotadas para você.
- **`%0A` é uma quebra de linha, não um espaço** — um espaço comum coloca a
  lista inteira numa linha só.
- **A cardinalidade vai na aresta** (`e=repos;charts;1:N`) — o draw não a
  deduz dos nomes dos campos. Quando o rótulo é uma cardinalidade, as pontas
  da aresta saem na notação padrão: uma barra no lado *um*, um pé de galinha
  no lado *muitos*.
- **Um verbo pode seguir a cardinalidade** (`e=repos;charts;1:N placed by`) —
  a cardinalidade desenha a notação, o verbo fica como rótulo.
- **Um `+` na URL é um espaço.** Um campo ou membro que começa com um mais
  literal tem de ser escrito `%2B` — numa query, um `+` solto significa espaço.

## 5. Você não precisa posicionar as tabelas — elas se empilham pela relação

Sem `r0c1`, as tabelas caíam na grade na ordem em que você escrevia — com uma
dúzia de tabelas não dava para ver quem referencia quem. Agora o ERD **as
empilha pela chave estrangeira**: uma tabela que ninguém referencia fica à
esquerda; uma tabela que referencia outras anda para a direita, uma coluna por
nível da relação.

```text
https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760
```

[![Pedidos, estoque e pagamentos](https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)](https://x-cmd.com/draw/explore/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)

`users`/`products`/`warehouses` ficam na primeira coluna, `orders`/`inventory`
na segunda, `order_items`/`payments`/`shipments` na terceira — lido da esquerda
para a direita, é o sentido em que os dados fluem.

Posicionar na mão continua valendo (`r0c1`), e uma tabela que você posicionou
fica quieta.

## 6. Casos reais

### Pedidos, estoque e pagamentos

```text
https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760
```

[![Pedidos, estoque e pagamentos](https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)](https://x-cmd.com/draw/explore/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)


### Um SaaS multilocatário

```text
https://x-cmd.com/draw/erd?n=tenants;table;tenants;id:uuid%20%28pk%29%0Aslug:text%20%28uk%29%0Aplan:text%0Acreated_at:timestamp&n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=memberships;table;memberships;tenant_id:uuid%20%28fk%29%0Auser_id:uuid%20%28fk%29%0Arole:text%0Ajoined_at:timestamp&n=projects;table;projects;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aname:text%0Aarchived_at:timestamp&n=tasks;table;tasks;id:uuid%20%28pk%29%0Aproject_id:uuid%20%28fk%29%0Aassignee_id:uuid%20%28fk%29%0Atitle:text%0Astatus:text%0Adue_at:timestamp&n=comments;table;comments;id:uuid%20%28pk%29%0Atask_id:uuid%20%28fk%29%0Aauthor_id:uuid%20%28fk%29%0Abody:text%0Acreated_at:timestamp&n=api_keys;table;api_keys;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aprefix:text%20%28uk%29%0Asecret_hash:text%0Alast_used_at:timestamp&n=audit_log;table;audit_log;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aactor_id:uuid%20%28fk%29%0Aaction:text%0Aat:timestamp&e=tenants;memberships;1:N&e=users;memberships;1:N&e=tenants;projects;1:N&e=projects;tasks;1:N&e=users;tasks;1:N&e=tasks;comments;1:N&e=users;comments;1:N&e=tenants;api_keys;1:N&e=tenants;audit_log;1:N&title=Multi-tenant%20SaaS&w=760
```

[![SaaS multilocatário](https://x-cmd.com/draw/erd?n=tenants;table;tenants;id:uuid%20%28pk%29%0Aslug:text%20%28uk%29%0Aplan:text%0Acreated_at:timestamp&n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=memberships;table;memberships;tenant_id:uuid%20%28fk%29%0Auser_id:uuid%20%28fk%29%0Arole:text%0Ajoined_at:timestamp&n=projects;table;projects;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aname:text%0Aarchived_at:timestamp&n=tasks;table;tasks;id:uuid%20%28pk%29%0Aproject_id:uuid%20%28fk%29%0Aassignee_id:uuid%20%28fk%29%0Atitle:text%0Astatus:text%0Adue_at:timestamp&n=comments;table;comments;id:uuid%20%28pk%29%0Atask_id:uuid%20%28fk%29%0Aauthor_id:uuid%20%28fk%29%0Abody:text%0Acreated_at:timestamp&n=api_keys;table;api_keys;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aprefix:text%20%28uk%29%0Asecret_hash:text%0Alast_used_at:timestamp&n=audit_log;table;audit_log;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aactor_id:uuid%20%28fk%29%0Aaction:text%0Aat:timestamp&e=tenants;memberships;1:N&e=users;memberships;1:N&e=tenants;projects;1:N&e=projects;tasks;1:N&e=users;tasks;1:N&e=tasks;comments;1:N&e=users;comments;1:N&e=tenants;api_keys;1:N&e=tenants;audit_log;1:N&title=Multi-tenant%20SaaS&w=760)](https://x-cmd.com/draw/explore/erd?n=tenants;table;tenants;id:uuid%20%28pk%29%0Aslug:text%20%28uk%29%0Aplan:text%0Acreated_at:timestamp&n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=memberships;table;memberships;tenant_id:uuid%20%28fk%29%0Auser_id:uuid%20%28fk%29%0Arole:text%0Ajoined_at:timestamp&n=projects;table;projects;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aname:text%0Aarchived_at:timestamp&n=tasks;table;tasks;id:uuid%20%28pk%29%0Aproject_id:uuid%20%28fk%29%0Aassignee_id:uuid%20%28fk%29%0Atitle:text%0Astatus:text%0Adue_at:timestamp&n=comments;table;comments;id:uuid%20%28pk%29%0Atask_id:uuid%20%28fk%29%0Aauthor_id:uuid%20%28fk%29%0Abody:text%0Acreated_at:timestamp&n=api_keys;table;api_keys;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aprefix:text%20%28uk%29%0Asecret_hash:text%0Alast_used_at:timestamp&n=audit_log;table;audit_log;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aactor_id:uuid%20%28fk%29%0Aaction:text%0Aat:timestamp&e=tenants;memberships;1:N&e=users;memberships;1:N&e=tenants;projects;1:N&e=projects;tasks;1:N&e=users;tasks;1:N&e=tasks;comments;1:N&e=users;comments;1:N&e=tenants;api_keys;1:N&e=tenants;audit_log;1:N&title=Multi-tenant%20SaaS&w=760)

A tabela de locatários fica à esquerda; tudo o que carrega um `tenant_id`
pendura nela.

### As tabelas centrais do WordPress (o esquema de verdade)

```text
https://x-cmd.com/draw/erd?n=users;table;wp_users;ID:bigint%20%28pk%29%0Auser_login:varchar%20%28uk%29%0Auser_email:varchar%20%28uk%29%0Auser_registered:datetime%0Auser_status:int&n=posts;table;wp_posts;ID:bigint%20%28pk%29%0Apost_author:bigint%20%28fk%29%0Apost_parent:bigint%20%28fk%29%0Apost_title:text%0Apost_status:varchar%0Apost_type:varchar%0Apost_date:datetime&n=postmeta;table;wp_postmeta;meta_id:bigint%20%28pk%29%0Apost_id:bigint%20%28fk%29%0Ameta_key:varchar%0Ameta_value:longtext&n=comments;table;wp_comments;comment_ID:bigint%20%28pk%29%0Acomment_post_ID:bigint%20%28fk%29%0Auser_id:bigint%20%28fk%29%0Acomment_content:text%0Acomment_date:datetime&n=terms;table;wp_terms;term_id:bigint%20%28pk%29%0Aname:varchar%0Aslug:varchar%20%28uk%29&n=term_taxonomy;table;wp_term_taxonomy;term_taxonomy_id:bigint%20%28pk%29%0Aterm_id:bigint%20%28fk%29%0Ataxonomy:varchar%0Aparent:bigint%20%28fk%29%0Acount:bigint&n=term_relationships;table;wp_term_relationships;object_id:bigint%20%28fk%29%0Aterm_taxonomy_id:bigint%20%28fk%29%0Aterm_order:int&n=options;table;wp_options;option_id:bigint%20%28pk%29%0Aoption_name:varchar%20%28uk%29%0Aoption_value:longtext%0Aautoload:varchar&e=users;posts;1:N&e=users;comments;1:N&e=posts;postmeta;1:N&e=posts;comments;1:N&e=posts;term_relationships;1:N&e=terms;term_taxonomy;1:N&e=term_taxonomy;term_relationships;1:N&title=WordPress%20core%20tables&w=760
```

[![Tabelas centrais do WordPress](https://x-cmd.com/draw/erd?n=users;table;wp_users;ID:bigint%20%28pk%29%0Auser_login:varchar%20%28uk%29%0Auser_email:varchar%20%28uk%29%0Auser_registered:datetime%0Auser_status:int&n=posts;table;wp_posts;ID:bigint%20%28pk%29%0Apost_author:bigint%20%28fk%29%0Apost_parent:bigint%20%28fk%29%0Apost_title:text%0Apost_status:varchar%0Apost_type:varchar%0Apost_date:datetime&n=postmeta;table;wp_postmeta;meta_id:bigint%20%28pk%29%0Apost_id:bigint%20%28fk%29%0Ameta_key:varchar%0Ameta_value:longtext&n=comments;table;wp_comments;comment_ID:bigint%20%28pk%29%0Acomment_post_ID:bigint%20%28fk%29%0Auser_id:bigint%20%28fk%29%0Acomment_content:text%0Acomment_date:datetime&n=terms;table;wp_terms;term_id:bigint%20%28pk%29%0Aname:varchar%0Aslug:varchar%20%28uk%29&n=term_taxonomy;table;wp_term_taxonomy;term_taxonomy_id:bigint%20%28pk%29%0Aterm_id:bigint%20%28fk%29%0Ataxonomy:varchar%0Aparent:bigint%20%28fk%29%0Acount:bigint&n=term_relationships;table;wp_term_relationships;object_id:bigint%20%28fk%29%0Aterm_taxonomy_id:bigint%20%28fk%29%0Aterm_order:int&n=options;table;wp_options;option_id:bigint%20%28pk%29%0Aoption_name:varchar%20%28uk%29%0Aoption_value:longtext%0Aautoload:varchar&e=users;posts;1:N&e=users;comments;1:N&e=posts;postmeta;1:N&e=posts;comments;1:N&e=posts;term_relationships;1:N&e=terms;term_taxonomy;1:N&e=term_taxonomy;term_relationships;1:N&title=WordPress%20core%20tables&w=760)](https://x-cmd.com/draw/explore/erd?n=users;table;wp_users;ID:bigint%20%28pk%29%0Auser_login:varchar%20%28uk%29%0Auser_email:varchar%20%28uk%29%0Auser_registered:datetime%0Auser_status:int&n=posts;table;wp_posts;ID:bigint%20%28pk%29%0Apost_author:bigint%20%28fk%29%0Apost_parent:bigint%20%28fk%29%0Apost_title:text%0Apost_status:varchar%0Apost_type:varchar%0Apost_date:datetime&n=postmeta;table;wp_postmeta;meta_id:bigint%20%28pk%29%0Apost_id:bigint%20%28fk%29%0Ameta_key:varchar%0Ameta_value:longtext&n=comments;table;wp_comments;comment_ID:bigint%20%28pk%29%0Acomment_post_ID:bigint%20%28fk%29%0Auser_id:bigint%20%28fk%29%0Acomment_content:text%0Acomment_date:datetime&n=terms;table;wp_terms;term_id:bigint%20%28pk%29%0Aname:varchar%0Aslug:varchar%20%28uk%29&n=term_taxonomy;table;wp_term_taxonomy;term_taxonomy_id:bigint%20%28pk%29%0Aterm_id:bigint%20%28fk%29%0Ataxonomy:varchar%0Aparent:bigint%20%28fk%29%0Acount:bigint&n=term_relationships;table;wp_term_relationships;object_id:bigint%20%28fk%29%0Aterm_taxonomy_id:bigint%20%28fk%29%0Aterm_order:int&n=options;table;wp_options;option_id:bigint%20%28pk%29%0Aoption_name:varchar%20%28uk%29%0Aoption_value:longtext%0Aautoload:varchar&e=users;posts;1:N&e=users;comments;1:N&e=posts;postmeta;1:N&e=posts;comments;1:N&e=posts;term_relationships;1:N&e=terms;term_taxonomy;1:N&e=term_taxonomy;term_relationships;1:N&title=WordPress%20core%20tables&w=760)

Oito tabelas, as de uma instalação nova do WordPress — `wp_posts` referencia
`wp_users`, `wp_postmeta` pendura em `wp_posts`, e as categorias se ligam pela
tabela de junção `wp_term_relationships`.

### O armazenamento do próprio draw

```text
https://x-cmd.com/draw/erd?n=charts;table;charts/%3Chash%3E.json;template:varchar%0Atheme:varchar%0Astack:bool%0Aspec:json%0Acreated_at:timestamp&n=meta;table;repository%20meta;branch:varchar%0Adefault_branch:varchar%0Aupdated_at:timestamp&n=events;table;draw_explore%20%28Analytics%20Engine%29;index0:varchar%0Aindex1:varchar%0Ablob0:varchar%0Ablob1:varchar%0Ablob2:varchar%0Atimestamp:timestamp&e=meta;charts;1:N&title=The%20draw%20short-link%20store&w=760
```

[![O depósito de links curtos do draw](https://x-cmd.com/draw/erd?n=charts;table;charts/%3Chash%3E.json;template:varchar%0Atheme:varchar%0Astack:bool%0Aspec:json%0Acreated_at:timestamp&n=meta;table;repository%20meta;branch:varchar%0Adefault_branch:varchar%0Aupdated_at:timestamp&n=events;table;draw_explore%20%28Analytics%20Engine%29;index0:varchar%0Aindex1:varchar%0Ablob0:varchar%0Ablob1:varchar%0Ablob2:varchar%0Atimestamp:timestamp&e=meta;charts;1:N&title=The%20draw%20short-link%20store&w=760)](https://x-cmd.com/draw/explore/erd?n=charts;table;charts/%3Chash%3E.json;template:varchar%0Atheme:varchar%0Astack:bool%0Aspec:json%0Acreated_at:timestamp&n=meta;table;repository%20meta;branch:varchar%0Adefault_branch:varchar%0Aupdated_at:timestamp&n=events;table;draw_explore%20%28Analytics%20Engine%29;index0:varchar%0Aindex1:varchar%0Ablob0:varchar%0Ablob1:varchar%0Ablob2:varchar%0Atimestamp:timestamp&e=meta;charts;1:N&title=The%20draw%20short-link%20store&w=760)

Os documentos do repositório de links curtos, o meta do repositório e a tabela
larga de monitoramento.

## 7. Quando não usar um ERD

Um ERD responde «**como as tabelas são e como estão ligadas**». Outras
perguntas têm outros diagramas:

| pergunta | use |
|---|---|
| estrutura da tabela, campos, chaves, chaves estrangeiras | **ERD** (`/draw/erd`) |
| de onde os dados vêm e para onde vão | **fluxo de dados** (`/draw/dataflow`) |
| qual serviço é dono de qual tabela | **arquitetura** (`/draw/arch2`, com ícones) |
| por quais serviços uma requisição passa | **sequência** (`/draw/seq`) |
| só quais tabelas existem e como se conectam | **um ERD sem lista de campos** (um nome por tabela, as relações continuam desenhadas) |

A última linha merece uma frase: com uma dúzia de tabelas, o que você quer ver
primeiro é «quais tabelas existem e como se conectam», não os campos. Deixe os
campos de fora — um nome por tabela, as relações continuam desenhadas:

```text
https://x-cmd.com/draw/erd?n=users;table;users;;r0c0&n=orders;table;orders;;r1c0&n=items;table;order_items;;r2c0&e=users;orders;1:N&e=orders;items;1:N&title=Schema%20map&w=760
```
