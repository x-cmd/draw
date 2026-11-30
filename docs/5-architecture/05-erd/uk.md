---
x-title: ERD — таблиці, їхні поля і як вони пов'язані
x-desc: 'ERD у x-cmd/draw (`/draw/erd`). Один вузол на таблицю, список полів усередині вузла (рядки розділяє %0A), зв''язки на ребрах. Та сама модель URL, що й у діаграми архітектури.'
x-sidebar: ERD
x-keywords: erd, діаграма сутність-зв'язок, 实体关系图, draw, svg, схема
x-json-ld:
  '@context': https://schema.org
  '@graph':
    - '@type': TechArticle
      headline: 'ERD у draw'
      inLanguage: 'uk'
      about: 'x-cmd/draw 05-erd'
---

# ERD — таблиці, їхні поля і як вони пов'язані

Одна таблиця — один вузол. Список полів живе всередині вузла, по полю на рядок.
Зв'язки — це ребра, підпис звучить так, як ви сказали б уголос.

```text
https://x-cmd.com/draw/erd?n=charts;table;charts;hash:string%20(pk)%250Atemplate:string%250Aspec:json%250Acreated_at:timestamp;r0c0&n=repos;table;repos;owner:string%20(pk)%250Aname:string%20(pk)%250Abranch:string%250Adata_repo:string;r1c0&n=branches;table;branches;repo:string%20(fk)%250Abranch:string%20(fk)%250Asha:string;r2c0&e=repos;branches;1:N&e=repos;charts;1:N
```

[![Діаграма ER](https://x-cmd.com/draw/erd?n=charts;table;charts;hash:string%20(pk)%250Atemplate:string%250Aspec:json%250Acreated_at:timestamp;r0c0&n=repos;table;repos;owner:string%20(pk)%250Aname:string%20(pk)%250Abranch:string%250Adata_repo:string;r1c0&n=branches;table;branches;repo:string%20(fk)%250Abranch:string%20(fk)%250Asha:string;r2c0&e=repos;branches;1:N&e=repos;charts;1:N)](https://x-cmd.com/draw/explore/erd?n=charts;table;charts;hash:string%20(pk)%250Atemplate:string%250Aspec:json%250Acreated_at:timestamp;r0c0&n=repos;table;repos;owner:string%20(pk)%250Aname:string%20(pk)%250Abranch:string%250Adata_repo:string;r1c0&n=branches;table;branches;repo:string%20(fk)%250Abranch:string%20(fk)%250Asha:string;r2c0&e=repos;branches;1:N&e=repos;charts;1:N)

Це власні таблиці draw: сховище коротких посилань і репозиторії з гілками,
на які воно вказує.

## 1. Параметри

| параметр | сенс | типово |
|---|---|---|
| `n=` | таблиця: `id;type;label;fields;pos` | — |
| `e=` | зв'язок: `from;to[;cardinality]` | — |
| `b=` | група: `label;id id …` | — |
| `title=` | заголовок діаграми | — |
| `w=` / `h=` | розмір полотна | природний розмір |

## 2. Як записати список полів

Список полів — четверте поле вузла, і **його рядки розділяє `%0A`** (переведення
рядка в URL):

```
n=users;table;users;id:int (pk)%0Aname:text%0Acreated_at:timestamp;r0c0
```

Це три рядки: `id:int (pk)`, `name:text`, `created_at:timestamp`. Перше поле
вузла — ім'я таблиці, його читач бачить як заголовок.

Кожен рядок малюється як **рядок поля**: ім'я ліворуч, тип праворуч (моноширинним
шрифтом, щоб типи вирівнялись у стовпці) і значок ключа спереду.

**Ключ позначте самі** — `id:int (pk)` для первинного ключа, `user_id:int (fk)`
для зовнішнього ключа, `slug:text (uk)` для унікального ключа. draw не вгадує:
читає мітку і малює значок.

## 3. Словник

| тип | що це |
|---|---|
| `table` | таблиця |
| `view` | подання над таблицями |

## 4. Пастки

- **Список полів — четверте поле** — `id;type;name;fields;pos`. Не вкажіть
  позицію — таблиці вкладуть за вас.
- **`%0A` — це переведення рядка, не пробіл** — звичайний пробіл склеює весь
  список в один рядок.
- **Потужність пишеться на ребрі** (`e=repos;charts;1:N`) — draw не виводить її
  з імен полів. Якщо підпис — потужність, кінці ребра малюються стандартною
  нотацією: риска на боці *один*, «вороняча лапка» на боці *багато*.
- **Після потужності може йти дієслово** (`e=repos;charts;1:N placed by`) —
  потужність малює нотацію, дієслово лишається підписом.
- **`+` в URL — це пробіл.** Поле чи член, що починається з буквального плюса,
  треба записати як `%2B` — у рядку запиту голий `+` означає пробіл.

## 5. Таблиці можна не розставляти — вони лягають шарами за зв'язком

Без `r0c1` таблиці раніше падали в сітку в порядку запису — при дюжині таблиць
не було видно, хто на кого посилається. Тепер ERD **розкладає їх за зовнішнім
ключем**: таблиця, на яку ніхто не посилається, стоїть ліворуч; таблиця, яка
посилається на інші, зсувається праворуч, один стовпець на рівень зв'язку.

```text
https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760
```

[![Замовлення, запаси та платежі](https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)](https://x-cmd.com/draw/explore/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)

`users`/`products`/`warehouses` у першому стовпці, `orders`/`inventory` у
другому, `order_items`/`payments`/`shipments` у третьому — зліва направо це
напрям, у якому течуть дані.

Ручне розставлення й далі працює (`r0c1`), і таблицю, якій ви задали позицію,
автоматика не чіпає.

## 6. Справжні випадки

### Замовлення, запаси та платежі

```text
https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760
```

[![Замовлення, запаси та платежі](https://x-cmd.com/draw/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)](https://x-cmd.com/draw/explore/erd?n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=products;table;products;id:uuid%20%28pk%29%0Asku:text%20%28uk%29%0Aname:text%0Aprice_cents:int%0Aactive:bool&n=inventory;table;inventory;product_id:uuid%20%28fk%29%0Awarehouse_id:uuid%20%28fk%29%0Aon_hand:int%0Areserved:int&n=warehouses;table;warehouses;id:uuid%20%28pk%29%0Acode:text%20%28uk%29%0Acity:text&n=orders;table;orders;id:uuid%20%28pk%29%0Auser_id:uuid%20%28fk%29%0Astatus:text%0Atotal_cents:int%0Aplaced_at:timestamp&n=order_items;table;order_items;order_id:uuid%20%28fk%29%0Aproduct_id:uuid%20%28fk%29%0Aqty:int%0Aunit_price_cents:int&n=payments;table;payments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Aprovider:text%0Aamount_cents:int%0Acaptured_at:timestamp&n=shipments;table;shipments;id:uuid%20%28pk%29%0Aorder_id:uuid%20%28fk%29%0Acarrier:text%0Atracking_no:text%0Ashipped_at:timestamp&e=users;orders;1:N&e=orders;order_items;1:N&e=products;order_items;1:N&e=products;inventory;1:N&e=warehouses;inventory;1:N&e=orders;payments;1:1&e=orders;shipments;1:N&title=Orders,%20inventory%20and%20payments&w=760)


### Багатоорендний SaaS

```text
https://x-cmd.com/draw/erd?n=tenants;table;tenants;id:uuid%20%28pk%29%0Aslug:text%20%28uk%29%0Aplan:text%0Acreated_at:timestamp&n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=memberships;table;memberships;tenant_id:uuid%20%28fk%29%0Auser_id:uuid%20%28fk%29%0Arole:text%0Ajoined_at:timestamp&n=projects;table;projects;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aname:text%0Aarchived_at:timestamp&n=tasks;table;tasks;id:uuid%20%28pk%29%0Aproject_id:uuid%20%28fk%29%0Aassignee_id:uuid%20%28fk%29%0Atitle:text%0Astatus:text%0Adue_at:timestamp&n=comments;table;comments;id:uuid%20%28pk%29%0Atask_id:uuid%20%28fk%29%0Aauthor_id:uuid%20%28fk%29%0Abody:text%0Acreated_at:timestamp&n=api_keys;table;api_keys;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aprefix:text%20%28uk%29%0Asecret_hash:text%0Alast_used_at:timestamp&n=audit_log;table;audit_log;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aactor_id:uuid%20%28fk%29%0Aaction:text%0Aat:timestamp&e=tenants;memberships;1:N&e=users;memberships;1:N&e=tenants;projects;1:N&e=projects;tasks;1:N&e=users;tasks;1:N&e=tasks;comments;1:N&e=users;comments;1:N&e=tenants;api_keys;1:N&e=tenants;audit_log;1:N&title=Multi-tenant%20SaaS&w=760
```

[![Багатоорендний SaaS](https://x-cmd.com/draw/erd?n=tenants;table;tenants;id:uuid%20%28pk%29%0Aslug:text%20%28uk%29%0Aplan:text%0Acreated_at:timestamp&n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=memberships;table;memberships;tenant_id:uuid%20%28fk%29%0Auser_id:uuid%20%28fk%29%0Arole:text%0Ajoined_at:timestamp&n=projects;table;projects;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aname:text%0Aarchived_at:timestamp&n=tasks;table;tasks;id:uuid%20%28pk%29%0Aproject_id:uuid%20%28fk%29%0Aassignee_id:uuid%20%28fk%29%0Atitle:text%0Astatus:text%0Adue_at:timestamp&n=comments;table;comments;id:uuid%20%28pk%29%0Atask_id:uuid%20%28fk%29%0Aauthor_id:uuid%20%28fk%29%0Abody:text%0Acreated_at:timestamp&n=api_keys;table;api_keys;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aprefix:text%20%28uk%29%0Asecret_hash:text%0Alast_used_at:timestamp&n=audit_log;table;audit_log;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aactor_id:uuid%20%28fk%29%0Aaction:text%0Aat:timestamp&e=tenants;memberships;1:N&e=users;memberships;1:N&e=tenants;projects;1:N&e=projects;tasks;1:N&e=users;tasks;1:N&e=tasks;comments;1:N&e=users;comments;1:N&e=tenants;api_keys;1:N&e=tenants;audit_log;1:N&title=Multi-tenant%20SaaS&w=760)](https://x-cmd.com/draw/explore/erd?n=tenants;table;tenants;id:uuid%20%28pk%29%0Aslug:text%20%28uk%29%0Aplan:text%0Acreated_at:timestamp&n=users;table;users;id:uuid%20%28pk%29%0Aemail:text%20%28uk%29%0Acreated_at:timestamp&n=memberships;table;memberships;tenant_id:uuid%20%28fk%29%0Auser_id:uuid%20%28fk%29%0Arole:text%0Ajoined_at:timestamp&n=projects;table;projects;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aname:text%0Aarchived_at:timestamp&n=tasks;table;tasks;id:uuid%20%28pk%29%0Aproject_id:uuid%20%28fk%29%0Aassignee_id:uuid%20%28fk%29%0Atitle:text%0Astatus:text%0Adue_at:timestamp&n=comments;table;comments;id:uuid%20%28pk%29%0Atask_id:uuid%20%28fk%29%0Aauthor_id:uuid%20%28fk%29%0Abody:text%0Acreated_at:timestamp&n=api_keys;table;api_keys;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aprefix:text%20%28uk%29%0Asecret_hash:text%0Alast_used_at:timestamp&n=audit_log;table;audit_log;id:uuid%20%28pk%29%0Atenant_id:uuid%20%28fk%29%0Aactor_id:uuid%20%28fk%29%0Aaction:text%0Aat:timestamp&e=tenants;memberships;1:N&e=users;memberships;1:N&e=tenants;projects;1:N&e=projects;tasks;1:N&e=users;tasks;1:N&e=tasks;comments;1:N&e=users;comments;1:N&e=tenants;api_keys;1:N&e=tenants;audit_log;1:N&title=Multi-tenant%20SaaS&w=760)

Таблиця орендарів ліворуч; усе, що несе `tenant_id`, висить на ній.

### Основні таблиці WordPress (справжня схема)

```text
https://x-cmd.com/draw/erd?n=users;table;wp_users;ID:bigint%20%28pk%29%0Auser_login:varchar%20%28uk%29%0Auser_email:varchar%20%28uk%29%0Auser_registered:datetime%0Auser_status:int&n=posts;table;wp_posts;ID:bigint%20%28pk%29%0Apost_author:bigint%20%28fk%29%0Apost_parent:bigint%20%28fk%29%0Apost_title:text%0Apost_status:varchar%0Apost_type:varchar%0Apost_date:datetime&n=postmeta;table;wp_postmeta;meta_id:bigint%20%28pk%29%0Apost_id:bigint%20%28fk%29%0Ameta_key:varchar%0Ameta_value:longtext&n=comments;table;wp_comments;comment_ID:bigint%20%28pk%29%0Acomment_post_ID:bigint%20%28fk%29%0Auser_id:bigint%20%28fk%29%0Acomment_content:text%0Acomment_date:datetime&n=terms;table;wp_terms;term_id:bigint%20%28pk%29%0Aname:varchar%0Aslug:varchar%20%28uk%29&n=term_taxonomy;table;wp_term_taxonomy;term_taxonomy_id:bigint%20%28pk%29%0Aterm_id:bigint%20%28fk%29%0Ataxonomy:varchar%0Aparent:bigint%20%28fk%29%0Acount:bigint&n=term_relationships;table;wp_term_relationships;object_id:bigint%20%28fk%29%0Aterm_taxonomy_id:bigint%20%28fk%29%0Aterm_order:int&n=options;table;wp_options;option_id:bigint%20%28pk%29%0Aoption_name:varchar%20%28uk%29%0Aoption_value:longtext%0Aautoload:varchar&e=users;posts;1:N&e=users;comments;1:N&e=posts;postmeta;1:N&e=posts;comments;1:N&e=posts;term_relationships;1:N&e=terms;term_taxonomy;1:N&e=term_taxonomy;term_relationships;1:N&title=WordPress%20core%20tables&w=760
```

[![Основні таблиці WordPress](https://x-cmd.com/draw/erd?n=users;table;wp_users;ID:bigint%20%28pk%29%0Auser_login:varchar%20%28uk%29%0Auser_email:varchar%20%28uk%29%0Auser_registered:datetime%0Auser_status:int&n=posts;table;wp_posts;ID:bigint%20%28pk%29%0Apost_author:bigint%20%28fk%29%0Apost_parent:bigint%20%28fk%29%0Apost_title:text%0Apost_status:varchar%0Apost_type:varchar%0Apost_date:datetime&n=postmeta;table;wp_postmeta;meta_id:bigint%20%28pk%29%0Apost_id:bigint%20%28fk%29%0Ameta_key:varchar%0Ameta_value:longtext&n=comments;table;wp_comments;comment_ID:bigint%20%28pk%29%0Acomment_post_ID:bigint%20%28fk%29%0Auser_id:bigint%20%28fk%29%0Acomment_content:text%0Acomment_date:datetime&n=terms;table;wp_terms;term_id:bigint%20%28pk%29%0Aname:varchar%0Aslug:varchar%20%28uk%29&n=term_taxonomy;table;wp_term_taxonomy;term_taxonomy_id:bigint%20%28pk%29%0Aterm_id:bigint%20%28fk%29%0Ataxonomy:varchar%0Aparent:bigint%20%28fk%29%0Acount:bigint&n=term_relationships;table;wp_term_relationships;object_id:bigint%20%28fk%29%0Aterm_taxonomy_id:bigint%20%28fk%29%0Aterm_order:int&n=options;table;wp_options;option_id:bigint%20%28pk%29%0Aoption_name:varchar%20%28uk%29%0Aoption_value:longtext%0Aautoload:varchar&e=users;posts;1:N&e=users;comments;1:N&e=posts;postmeta;1:N&e=posts;comments;1:N&e=posts;term_relationships;1:N&e=terms;term_taxonomy;1:N&e=term_taxonomy;term_relationships;1:N&title=WordPress%20core%20tables&w=760)](https://x-cmd.com/draw/explore/erd?n=users;table;wp_users;ID:bigint%20%28pk%29%0Auser_login:varchar%20%28uk%29%0Auser_email:varchar%20%28uk%29%0Auser_registered:datetime%0Auser_status:int&n=posts;table;wp_posts;ID:bigint%20%28pk%29%0Apost_author:bigint%20%28fk%29%0Apost_parent:bigint%20%28fk%29%0Apost_title:text%0Apost_status:varchar%0Apost_type:varchar%0Apost_date:datetime&n=postmeta;table;wp_postmeta;meta_id:bigint%20%28pk%29%0Apost_id:bigint%20%28fk%29%0Ameta_key:varchar%0Ameta_value:longtext&n=comments;table;wp_comments;comment_ID:bigint%20%28pk%29%0Acomment_post_ID:bigint%20%28fk%29%0Auser_id:bigint%20%28fk%29%0Acomment_content:text%0Acomment_date:datetime&n=terms;table;wp_terms;term_id:bigint%20%28pk%29%0Aname:varchar%0Aslug:varchar%20%28uk%29&n=term_taxonomy;table;wp_term_taxonomy;term_taxonomy_id:bigint%20%28pk%29%0Aterm_id:bigint%20%28fk%29%0Ataxonomy:varchar%0Aparent:bigint%20%28fk%29%0Acount:bigint&n=term_relationships;table;wp_term_relationships;object_id:bigint%20%28fk%29%0Aterm_taxonomy_id:bigint%20%28fk%29%0Aterm_order:int&n=options;table;wp_options;option_id:bigint%20%28pk%29%0Aoption_name:varchar%20%28uk%29%0Aoption_value:longtext%0Aautoload:varchar&e=users;posts;1:N&e=users;comments;1:N&e=posts;postmeta;1:N&e=posts;comments;1:N&e=posts;term_relationships;1:N&e=terms;term_taxonomy;1:N&e=term_taxonomy;term_relationships;1:N&title=WordPress%20core%20tables&w=760)

Вісім таблиць — ті, що є у свіжій установці WordPress. `wp_posts` посилається
на `wp_users`, `wp_postmeta` висить на `wp_posts`, а категорії зв'язані через
таблицю з'єднання `wp_term_relationships`.

### Власне сховище draw

```text
https://x-cmd.com/draw/erd?n=charts;table;charts/%3Chash%3E.json;template:varchar%0Atheme:varchar%0Astack:bool%0Aspec:json%0Acreated_at:timestamp&n=meta;table;repository%20meta;branch:varchar%0Adefault_branch:varchar%0Aupdated_at:timestamp&n=events;table;draw_explore%20%28Analytics%20Engine%29;index0:varchar%0Aindex1:varchar%0Ablob0:varchar%0Ablob1:varchar%0Ablob2:varchar%0Atimestamp:timestamp&e=meta;charts;1:N&title=The%20draw%20short-link%20store&w=760
```

[![Сховище коротких посилань draw](https://x-cmd.com/draw/erd?n=charts;table;charts/%3Chash%3E.json;template:varchar%0Atheme:varchar%0Astack:bool%0Aspec:json%0Acreated_at:timestamp&n=meta;table;repository%20meta;branch:varchar%0Adefault_branch:varchar%0Aupdated_at:timestamp&n=events;table;draw_explore%20%28Analytics%20Engine%29;index0:varchar%0Aindex1:varchar%0Ablob0:varchar%0Ablob1:varchar%0Ablob2:varchar%0Atimestamp:timestamp&e=meta;charts;1:N&title=The%20draw%20short-link%20store&w=760)](https://x-cmd.com/draw/explore/erd?n=charts;table;charts/%3Chash%3E.json;template:varchar%0Atheme:varchar%0Astack:bool%0Aspec:json%0Acreated_at:timestamp&n=meta;table;repository%20meta;branch:varchar%0Adefault_branch:varchar%0Aupdated_at:timestamp&n=events;table;draw_explore%20%28Analytics%20Engine%29;index0:varchar%0Aindex1:varchar%0Ablob0:varchar%0Ablob1:varchar%0Ablob2:varchar%0Atimestamp:timestamp&e=meta;charts;1:N&title=The%20draw%20short-link%20store&w=760)

Документи репозиторію коротких посилань, метадані репозиторію і широка
аналітична таблиця.

## 7. Коли ERD не потрібен

ERD відповідає на «**як виглядають таблиці і як вони з'єднані**». В інших
питань інші діаграми:

| питання | візьміть |
|---|---|
| структура таблиці, поля, ключі, зовнішні ключі | **ERD** (`/draw/erd`) |
| звідки дані приходять і куди йдуть | **потік даних** (`/draw/dataflow`) |
| який сервіс володіє якою таблицею | **архітектура** (`/draw/arch2`, зі значками) |
| через які сервіси проходить запит | **послідовність** (`/draw/seq`) |
| лише які таблиці є і як вони зв'язані | **ERD без списків полів** (ім'я на таблицю, зв'язки все одно малюються) |

Останній рядок вартий фрази: при дюжині таблиць читач спершу хоче «які таблиці
є і як вони зв'язані», а не поля. Поля опустите — одне ім'я на таблицю,
зв'язки все одно малюються:

```text
https://x-cmd.com/draw/erd?n=users;table;users;;r0c0&n=orders;table;orders;;r1c0&n=items;table;order_items;;r2c0&e=users;orders;1:N&e=orders;items;1:N&title=Schema%20map&w=760
```
