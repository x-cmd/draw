---
x-title: ERD — las tablas, sus campos y cómo se relacionan
x-desc: 'ERD de x-cmd/draw (`/draw/erd`). Un nodo por tabla, la lista de campos dentro del nodo (líneas separadas por %0A), las relaciones en las aristas. El mismo modelo de URL que el diagrama de arquitectura.'
x-sidebar: ERD
x-keywords: erd, diagrama entidad-relación, 实体关系图, draw, svg, esquema
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ERD de draw'
      inLanguage: 'es'
      about: 'x-cmd/draw 05-erd'
---

# ERD — las tablas, sus campos y cómo se relacionan

Una tabla, un nodo. La lista de campos vive dentro del nodo, un campo por
línea. Las relaciones son aristas, etiquetadas como las diría en voz alta.

```text
https://x-cmd.com/draw/erd?n=charts;table;charts;hash:string%20(pk)%250Atemplate:string%250Aspec:json%250Acreated_at:timestamp;r0c0&n=repos;table;repos;owner:string%20(pk)%250Aname:string%20(pk)%250Abranch:string%250Adata_repo:string;r1c0&n=branches;table;branches;repo:string%20(fk)%250Abranch:string%20(fk)%250Asha:string;r2c0&e=repos;branches;1:N&e=repos;charts;1:N
```

[![diagrama ER](https://x-cmd.com/draw/erd?n=charts;table;charts;hash:string%20(pk)%250Atemplate:string%250Aspec:json%250Acreated_at:timestamp;r0c0&n=repos;table;repos;owner:string%20(pk)%250Aname:string%20(pk)%250Abranch:string%250Adata_repo:string;r1c0&n=branches;table;branches;repo:string%20(fk)%250Abranch:string%20(fk)%250Asha:string;r2c0&e=repos;branches;1:N&e=repos;charts;1:N)](https://x-cmd.com/draw/explore/erd?n=charts;table;charts;hash:string%20(pk)%250Atemplate:string%250Aspec:json%250Acreated_at:timestamp;r0c0&n=repos;table;repos;owner:string%20(pk)%250Aname:string%20(pk)%250Abranch:string%250Adata_repo:string;r1c0&n=branches;table;branches;repo:string%20(fk)%250Abranch:string%20(fk)%250Asha:string;r2c0&e=repos;branches;1:N&e=repos;charts;1:N)

Son las tablas propias de draw: el almacén de enlaces cortos y los repos y
ramas a los que apunta.

## 1. Parámetros

| parámetro | significado | predeterminado |
|---|---|---|
| `n=` | una tabla: `id;type;label;fields;pos` | — |
| `e=` | una relación: `from;to[;cardinality]` | — |
| `b=` | un grupo: `label;id id …` | — |
| `title=` | título del diagrama | — |
| `w=` / `h=` | tamaño del lienzo | tamaño natural |

## 2. Cómo escribir la lista de campos

La lista de campos es el cuarto campo del nodo, y **sus líneas se separan con
`%0A`** (un salto de línea en la URL):

```
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
```

Son tres líneas: `id:int (pk)`, `name:text`, `created_at:timestamp`. El primer
campo del nodo es el nombre de la tabla, así que el lector lo ve como título.

Cada línea se dibuja como una **fila de campo**: el nombre a la izquierda, el
tipo a la derecha (en una fuente monoespaciada, para que los tipos se alineen
en la columna) y una insignia de clave delante.

**Marque la clave usted mismo** — `id:int (pk)` para una clave primaria,
`user_id:int (fk)` para una clave foránea, `slug:text (uk)` para una clave
única. draw no adivina: lee el marcador y dibuja la insignia.

## 3. El vocabulario

| tipo | qué es |
|---|---|
| `table` | una tabla |
| `view` | una vista sobre tablas |

## 4. Tropiezos

- **La lista de campos es el cuarto campo** — `id;type;name;fields;pos`. Si
  omite la posición, las tablas se empaquetan solas.
- **`%0A` es un salto de línea, no un espacio** — un espacio corriente mete
  toda la lista en una sola línea.
- **La cardinalidad va en la arista** (`e=repos;charts;1:N`) — draw no la
  deduce de los nombres de campo. Cuando la etiqueta es una cardinalidad, los
  extremos de la arista se dibujan con la notación estándar: una barra en el
  lado *uno*, una pata de cuervo en el lado *varios*.
- **Tras la cardinalidad puede ir un verbo** (`e=repos;charts;1:N placed by`)
  — la cardinalidad dibuja la notación y el verbo se queda como etiqueta.
- **Un `+` en la URL es un espacio.** Un campo o miembro que empiece por un
  más literal hay que escribirlo `%2B` — en una cadena de consulta un `+`
  desnudo significa espacio.

## 5. No tiene que colocar las tablas — se estratifican por la relación

Sin `r0c1`, las tablas caían antes en la cuadrícula en el orden en que las
escribió — con una docena no se veía quién referencia a quién. Ahora el ERD
**las estratifica por clave foránea**: una tabla que nadie referencia queda a
la izquierda; una tabla que referencia a otras se mueve a la derecha, una
columna por nivel de la relación.

```text
https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760
```

[![Pedidos, inventario y pagos](https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)](https://x-cmd.com/draw/explore/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)

`users`/`products`/`warehouses` van en la primera columna, `orders`/`inventory`
en la segunda, `order_items`/`payments`/`shipments` en la tercera — leído de
izquierda a derecha, es la dirección en la que fluyen los datos.

Colocarlas a mano sigue valiendo (`r0c1`), y una tabla a la que dio posición
se deja quieta.

## 6. Casos reales

### Pedidos, inventario y pagos

```text
https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760
```

[![Pedidos, inventario y pagos](https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)](https://x-cmd.com/draw/explore/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)


### Un SaaS multiinquilino

```text
https://x-cmd.com/draw/erd?n=tenants;table;tenants;id:uuid%20%28pk%29%0Aslug:text%20%28uk%29%0Aplan:text%0Acreated_at:timestamp&n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=memberships;table;memberships;tenant_id:uuid%20%28fk%29%0Auser_id:uuid%20%28fk%29%0Arole:text%0Ajoined_at:timestamp&n=projects;table;projects;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aname:text%0Aarchived_at:timestamp&n=tasks;table;tasks;id:uuid%20%28pk%29%0Aproject_id:uuid%20%28fk%29%0Aassignee_id:uuid%20%28fk%29%0Atitle:text%0Astatus:text%0Adue_at:timestamp&n=comments;table;comments;id:uuid%20%28pk%29%0Atask_id:uuid%20%28fk%29%0Aauthor_id:uuid%20%28fk%29%0Abody:text%0Acreated_at:timestamp&n=api_keys;table;api_keys;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aprefix:text%20%28uk%29%0Asecret_hash:text%0Alast_used_at:timestamp&n=audit_log;table;audit_log;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aactor_id:uuid%20%28fk%29%0Aaction:text%0Aat:timestamp&e=tenants;memberships;1:N&e=users;memberships;1:N&e=tenants;projects;1:N&e=projects;tasks;1:N&e=users;tasks;1:N&e=tasks;comments;1:N&e=users;comments;1:N&e=tenants;api_keys;1:N&e=tenants;audit_log;1:N&title=Multi-tenant%20SaaS&w=760
```

[![SaaS multiinquilino](https://x-cmd.com/draw/erd?n=tenants;table;tenants;id:uuid%20%28pk%29%0Aslug:text%20%28uk%29%0Aplan:text%0Acreated_at:timestamp&n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=memberships;table;memberships;tenant_id:uuid%20%28fk%29%0Auser_id:uuid%20%28fk%29%0Arole:text%0Ajoined_at:timestamp&n=projects;table;projects;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aname:text%0Aarchived_at:timestamp&n=tasks;table;tasks;id:uuid%20%28pk%29%0Aproject_id:uuid%20%28fk%29%0Aassignee_id:uuid%20%28fk%29%0Atitle:text%0Astatus:text%0Adue_at:timestamp&n=comments;table;comments;id:uuid%20%28pk%29%0Atask_id:uuid%20%28fk%29%0Aauthor_id:uuid%20%28fk%29%0Abody:text%0Acreated_at:timestamp&n=api_keys;table;api_keys;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aprefix:text%20%28uk%29%0Asecret_hash:text%0Alast_used_at:timestamp&n=audit_log;table;audit_log;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aactor_id:uuid%20%28fk%29%0Aaction:text%0Aat:timestamp&e=tenants;memberships;1:N&e=users;memberships;1:N&e=tenants;projects;1:N&e=projects;tasks;1:N&e=users;tasks;1:N&e=tasks;comments;1:N&e=users;comments;1:N&e=tenants;api_keys;1:N&e=tenants;audit_log;1:N&title=Multi-tenant%20SaaS&w=760)](https://x-cmd.com/draw/explore/erd?n=tenants;table;tenants;id:uuid%20%28pk%29%0Aslug:text%20%28uk%29%0Aplan:text%0Acreated_at:timestamp&n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=memberships;table;memberships;tenant_id:uuid%20%28fk%29%0Auser_id:uuid%20%28fk%29%0Arole:text%0Ajoined_at:timestamp&n=projects;table;projects;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aname:text%0Aarchived_at:timestamp&n=tasks;table;tasks;id:uuid%20%28pk%29%0Aproject_id:uuid%20%28fk%29%0Aassignee_id:uuid%20%28fk%29%0Atitle:text%0Astatus:text%0Adue_at:timestamp&n=comments;table;comments;id:uuid%20%28pk%29%0Atask_id:uuid%20%28fk%29%0Aauthor_id:uuid%20%28fk%29%0Abody:text%0Acreated_at:timestamp&n=api_keys;table;api_keys;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aprefix:text%20%28uk%29%0Asecret_hash:text%0Alast_used_at:timestamp&n=audit_log;table;audit_log;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aactor_id:uuid%20%28fk%29%0Aaction:text%0Aat:timestamp&e=tenants;memberships;1:N&e=users;memberships;1:N&e=tenants;projects;1:N&e=projects;tasks;1:N&e=users;tasks;1:N&e=tasks;comments;1:N&e=users;comments;1:N&e=tenants;api_keys;1:N&e=tenants;audit_log;1:N&title=Multi-tenant%20SaaS&w=760)

La tabla de inquilinos queda a la izquierda; todo lo que lleva un `tenant_id`
cuelga de ella.

### Las tablas centrales de WordPress (el esquema real)

```text
https://x-cmd.com/draw/erd?n=users;table;wp_users;ID:bigint%20%28pk%29%0Auser_login:varchar%20%28uk%29%0Auser_email:varchar%20%28uk%29%0Auser_registered:datetime%0Auser_status:int&n=posts;table;wp_posts;ID:bigint%20%28pk%29%0Apost_author:bigint%20%28fk%29%0Apost_parent:bigint%20%28fk%29%0Apost_title:text%0Apost_status:varchar%0Apost_type:varchar%0Apost_date:datetime&n=postmeta;table;wp_postmeta;meta_id:bigint%20%28pk%29%0Apost_id:bigint%20%28fk%29%0Ameta_key:varchar%0Ameta_value:longtext&n=comments;table;wp_comments;comment_ID:bigint%20%28pk%29%0Acomment_post_ID:bigint%20%28fk%29%0Auser_id:bigint%20%28fk%29%0Acomment_content:text%0Acomment_date:datetime&n=terms;table;wp_terms;term_id:bigint%20%28pk%29%0Aname:varchar%0Aslug:varchar%20%28uk%29&n=term_taxonomy;table;wp_term_taxonomy;term_taxonomy_id:bigint%20%28pk%29%0Aterm_id:bigint%20%28fk%29%0Ataxonomy:varchar%0Aparent:bigint%20%28fk%29%0Acount:bigint&n=term_relationships;table;wp_term_relationships;object_id:bigint%20%28fk%29%0Aterm_taxonomy_id:bigint%20%28fk%29%0Aterm_order:int&n=options;table;wp_options;option_id:bigint%20%28pk%29%0Aoption_name:varchar%20%28uk%29%0Aoption_value:longtext%0Aautoload:varchar&e=users;posts;1:N&e=users;comments;1:N&e=posts;postmeta;1:N&e=posts;comments;1:N&e=posts;term_relationships;1:N&e=terms;term_taxonomy;1:N&e=term_taxonomy;term_relationships;1:N&title=WordPress%20core%20tables&w=760
```

[![Tablas centrales de WordPress](https://x-cmd.com/draw/erd?n=users;table;wp_users;ID:bigint%20%28pk%29%0Auser_login:varchar%20%28uk%29%0Auser_email:varchar%20%28uk%29%0Auser_registered:datetime%0Auser_status:int&n=posts;table;wp_posts;ID:bigint%20%28pk%29%0Apost_author:bigint%20%28fk%29%0Apost_parent:bigint%20%28fk%29%0Apost_title:text%0Apost_status:varchar%0Apost_type:varchar%0Apost_date:datetime&n=postmeta;table;wp_postmeta;meta_id:bigint%20%28pk%29%0Apost_id:bigint%20%28fk%29%0Ameta_key:varchar%0Ameta_value:longtext&n=comments;table;wp_comments;comment_ID:bigint%20%28pk%29%0Acomment_post_ID:bigint%20%28fk%29%0Auser_id:bigint%20%28fk%29%0Acomment_content:text%0Acomment_date:datetime&n=terms;table;wp_terms;term_id:bigint%20%28pk%29%0Aname:varchar%0Aslug:varchar%20%28uk%29&n=term_taxonomy;table;wp_term_taxonomy;term_taxonomy_id:bigint%20%28pk%29%0Aterm_id:bigint%20%28fk%29%0Ataxonomy:varchar%0Aparent:bigint%20%28fk%29%0Acount:bigint&n=term_relationships;table;wp_term_relationships;object_id:bigint%20%28fk%29%0Aterm_taxonomy_id:bigint%20%28fk%29%0Aterm_order:int&n=options;table;wp_options;option_id:bigint%20%28pk%29%0Aoption_name:varchar%20%28uk%29%0Aoption_value:longtext%0Aautoload:varchar&e=users;posts;1:N&e=users;comments;1:N&e=posts;postmeta;1:N&e=posts;comments;1:N&e=posts;term_relationships;1:N&e=terms;term_taxonomy;1:N&e=term_taxonomy;term_relationships;1:N&title=WordPress%20core%20tables&w=760)](https://x-cmd.com/draw/explore/erd?n=users;table;wp_users;ID:bigint%20%28pk%29%0Auser_login:varchar%20%28uk%29%0Auser_email:varchar%20%28uk%29%0Auser_registered:datetime%0Auser_status:int&n=posts;table;wp_posts;ID:bigint%20%28pk%29%0Apost_author:bigint%20%28fk%29%0Apost_parent:bigint%20%28fk%29%0Apost_title:text%0Apost_status:varchar%0Apost_type:varchar%0Apost_date:datetime&n=postmeta;table;wp_postmeta;meta_id:bigint%20%28pk%29%0Apost_id:bigint%20%28fk%29%0Ameta_key:varchar%0Ameta_value:longtext&n=comments;table;wp_comments;comment_ID:bigint%20%28pk%29%0Acomment_post_ID:bigint%20%28fk%29%0Auser_id:bigint%20%28fk%29%0Acomment_content:text%0Acomment_date:datetime&n=terms;table;wp_terms;term_id:bigint%20%28pk%29%0Aname:varchar%0Aslug:varchar%20%28uk%29&n=term_taxonomy;table;wp_term_taxonomy;term_taxonomy_id:bigint%20%28pk%29%0Aterm_id:bigint%20%28fk%29%0Ataxonomy:varchar%0Aparent:bigint%20%28fk%29%0Acount:bigint&n=term_relationships;table;wp_term_relationships;object_id:bigint%20%28fk%29%0Aterm_taxonomy_id:bigint%20%28fk%29%0Aterm_order:int&n=options;table;wp_options;option_id:bigint%20%28pk%29%0Aoption_name:varchar%20%28uk%29%0Aoption_value:longtext%0Aautoload:varchar&e=users;posts;1:N&e=users;comments;1:N&e=posts;postmeta;1:N&e=posts;comments;1:N&e=posts;term_relationships;1:N&e=terms;term_taxonomy;1:N&e=term_taxonomy;term_relationships;1:N&title=WordPress%20core%20tables&w=760)

Ocho tablas, las de una instalación nueva de WordPress — `wp_posts` referencia
a `wp_users`, `wp_postmeta` cuelga de `wp_posts` y las categorías se conectan
por la tabla de unión `wp_term_relationships`.

### El almacenamiento propio de draw

```text
https://x-cmd.com/draw/erd?n=charts;table;charts/%3Chash%3E.json;template:varchar%0Atheme:varchar%0Astack:bool%0Aspec:json%0Acreated_at:timestamp&n=meta;table;repository%20meta;branch:varchar%0Adefault_branch:varchar%0Aupdated_at:timestamp&n=events;table;draw_explore%20%28Analytics%20Engine%29;index0:varchar%0Aindex1:varchar%0Ablob0:varchar%0Ablob1:varchar%0Ablob2:varchar%0Atimestamp:timestamp&e=meta;charts;1:N&title=The%20draw%20short-link%20store&w=760
```

[![El almacén de enlaces cortos de draw](https://x-cmd.com/draw/erd?n=charts;table;charts/%3Chash%3E.json;template:varchar%0Atheme:varchar%0Astack:bool%0Aspec:json%0Acreated_at:timestamp&n=meta;table;repository%20meta;branch:varchar%0Adefault_branch:varchar%0Aupdated_at:timestamp&n=events;table;draw_explore%20%28Analytics%20Engine%29;index0:varchar%0Aindex1:varchar%0Ablob0:varchar%0Ablob1:varchar%0Ablob2:varchar%0Atimestamp:timestamp&e=meta;charts;1:N&title=The%20draw%20short-link%20store&w=760)](https://x-cmd.com/draw/explore/erd?n=charts;table;charts/%3Chash%3E.json;template:varchar%0Atheme:varchar%0Astack:bool%0Aspec:json%0Acreated_at:timestamp&n=meta;table;repository%20meta;branch:varchar%0Adefault_branch:varchar%0Aupdated_at:timestamp&n=events;table;draw_explore%20%28Analytics%20Engine%29;index0:varchar%0Aindex1:varchar%0Ablob0:varchar%0Ablob1:varchar%0Ablob2:varchar%0Atimestamp:timestamp&e=meta;charts;1:N&title=The%20draw%20short-link%20store&w=760)

Los documentos del repositorio de enlaces cortos, los metadatos del repositorio
y la tabla ancha de analítica.

## 7. Cuándo no usar un ERD

Un ERD responde a «**cómo son las tablas y cómo están conectadas**». Otras
preguntas tienen otros diagramas:

| pregunta | use |
|---|---|
| estructura de la tabla, campos, claves, claves foráneas | **ERD** (`/draw/erd`) |
| de dónde vienen los datos y a dónde van | **flujo de datos** (`/draw/dataflow`) |
| qué servicio posee qué tabla | **arquitectura** (`/draw/arch2`, con iconos) |
| por qué servicios pasa una petición | **secuencia** (`/draw/seq`) |
| solo qué tablas existen y cómo se conectan | **un ERD sin listas de campos** (un nombre por tabla, las relaciones se siguen dibujando) |

La última merece una frase: con una docena de tablas, lo primero que quiere el
lector es «qué tablas hay y cómo se conectan», no los campos. Deje fuera los
campos — un nombre por tabla, las relaciones se siguen dibujando:

```text
https://x-cmd.com/draw/erd?n=users;table;users;;r0c0&n=orders;table;orders;;r1c0&n=items;table;order_items;;r2c0&e=users;orders;1:N&e=orders;items;1:N&title=Schema%20map&w=760
```
