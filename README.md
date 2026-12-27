# Aurora Salgados — Modelo de catálogo digital para lojas de salgados

Modelo de vitrine online **estática** (HTML + CSS + JavaScript puro, sem build e sem dependências) para uma loja de salgados, lanchonete ou padaria que vende pelo WhatsApp. O cliente navega pelo cardápio, escolhe a quantidade de cada item direto no card, monta a sacola e finaliza o pedido pelo WhatsApp.

> ⚠️ **Conteúdo de demonstração.** Marca, produtos, preços, prazos, e-mail e o número de WhatsApp são fictícios. Troque tudo antes de usar de verdade.

## O que vem pronto

- **30 itens** distribuídos em 5 categorias: **Quentes (7)** — pastel de carne, pastel de frango com catupiry, coxinha de frango com catupiry, risole de carne, esfiha de carne, pão de queijo mineiro e kibe frito recheado; **Frios (4)** — kibe assado, bolinho de queijo, enroladinho de salsicha e panna cotta com frutas vermelhas; **Doces (5)** — sonho de brigadeiro, mini tortinha de frutas vermelhas, pastel de banana com canela, pastel floresta de frutas vermelhas e fatia de bolo red velvet; **Bebidas (4)** — refrigerante lata 350 ml, suco de laranja natural 400 ml, água com gás 310 ml e café quente 120 ml; **Combos (10)** — lanches com bebida, trios de salgados, combo doce e combo degustação.
- **Fotos locais** em `assets/`: 1 foto de destaque (`hero.jpg`, 1200×1500) e 20 fotos de produtos (800×1000). Os 10 combos reutilizam fotos de itens do cardápio (a descrição alternativa de cada card avisa que a imagem é ilustrativa). O site não depende de imagens externas.
- **Preço por unidade** em todos os cards (de **R$ 5,90 a R$ 16,90**) e **desconto por quantidade**: a partir de **5 unidades do mesmo item**, cada unidade sai com **10% de desconto** (`CONFIG.bulkMin = 5`, `CONFIG.bulkPct = 10`). O card já mostra o preço com desconto e um selo "-10%".
- **Chips de quantidade no card** (1 un, 3 un e 5 un): a escolha muda o rótulo do botão "Adicionar" para, por exemplo, "Adicionar 5 un · R$ 35,55", e é essa quantidade que entra na sacola.
- **Abas de categoria** com contagem de itens e **busca** que ignora acentos e maiúsculas (ex.: "pao de queijo" acha "Pão de Queijo", "acucar" acha o pastel de banana com açúcar, "kibe" acha o kibe frito, o assado e os combos que os citam).
- **Ordenação** por destaques, menor preço ou maior preço.
- **Preço promocional** com valor antigo riscado (coxinha e sonho de brigadeiro) e selos ("Mais pedido", "Queridinho", "Novo", "Mais vendido", "Novo" e "-X%").
- **Sacola lateral (drawer)** com quantidade (+/−), remover item, preço unitário com e sem desconto, total de cada linha, resumo de economia, subtotal e dois campos opcionais: nome e preferência de entrega ou retirada.
- **Frete grátis a partir de R$ 199,00** (`CONFIG.freeShippingFrom = 19900`): a barra de progresso considera **todos os itens** (salgados, doces, bebidas e combos). Ao atingir a meta, o aviso muda para "Frete grátis garantido!".
- **Checkout pelo WhatsApp**: o botão abre `wa.me` com a mensagem do pedido já formatada — cada item com quantidade, preço unitário (e o aviso de desconto quando se aplica), total da linha; subtotal; desconto por quantidade; frete grátis (sim ou quanto falta); nome; e preferência de entrega ou retirada.
- **Persistência**: a sacola fica no `localStorage`; aba, busca, ordenação e rolagem ficam no `sessionStorage`.
- **Barra inferior no celular** com atalho para o WhatsApp e botão "Ver sacola" (some quando a sacola está vazia).
- **Grade responsiva**: 5 colunas no desktop, 4 até 1120 px, 3 até 980 px, 2 no celular e 1 em telas com até 360 px.
- **Acessibilidade**: link "pular para o cardápio", drawer com `aria-modal`, foco preso no drawer, fechar com `Esc`, avisos com `aria-live`, botões com `aria-pressed` e `aria-label` descritivos e respeito a `prefers-reduced-motion`.
- **Atualização automática**: a cada 15 s o script busca o HTML e o JS publicados; se o conteúdo mudou (ex.: você editou preços e fez novo deploy), a página recarrega sozinha mantendo rolagem, aba, busca e ordenação. Só roda em `http(s)`.

## Estrutura

```text
modelo-salgados/
├─ index.html          # página única (estrutura, textos e créditos)
├─ css/style.css       # tema creme/dourado/terracota, responsivo
├─ js/app.js           # CONFIG, lista de 30 produtos e toda a lógica
├─ assets/
│  ├─ hero.jpg         # 1200×1500
│  └─ produtos/*.jpg   # 20 fotos 800×1000
├─ netlify.toml        # configuração de publicação e cabeçalhos (Netlify)
└─ README.md
```

## Personalizar

### 1. Número de WhatsApp (obrigatório)

Abra `js/app.js` e troque o valor de `CONFIG.whatsapp` (formato internacional, só dígitos: `55` + DDD + número). O número de exemplo é `5511999990000`.

No `index.html`, os links com `data-wa` (topo, hero, seção final, rodapé, botão flutuante e barra inferior) são preenchidos automaticamente pelo JavaScript, então não precisa editá-los um por um. Os textos visíveis "(11) 99999-0000" e o e-mail `ola@aurorasalgados.com.br` estão no HTML e podem ser ajustados com localizar/substituir.

### 2. Nome, textos, horários e e-mail

Tudo fica no `index.html`. Se mudar o nome da marca, ajuste `CONFIG.brand` em `js/app.js` (usado nas mensagens do WhatsApp) e a meta tag `og:title`. Os horários aparecem no selo do hero ("Fritando agora · das 10h às 22h"), no card do hero ("Seg. a sáb. · das 10h às 22h") e no rodapé — mantenha os três coerentes. Valores como "R$ 199" e "10% off" aparecem na topbar, nas vantagens, no rodapé, nos textos da sacola e no `index.html`; se mudar as regras no `CONFIG`, atualize também esses textos.

### 3. Produtos, preços e fotos

No `js/app.js`, edite a lista `PRODUCTS`. Cada item tem o formato:

```js
{
  id: 'pastel-carne',                      // único, sem acentos/espaços
  name: 'Pastel de Carne',
  cat: 'quentes',                          // quentes | frios | doces | bebidas | combos
  desc: 'Descrição curta que aparece no card.',
  specs: ['Frito na hora', 'Massa fininha'],  // até 2 chips informativos (opcional)
  price: 790,                              // preço por unidade em CENTAVOS: 790 = R$ 7,90
  oldPrice: null,                          // preço antigo riscado (ou null)
  badge: { text: 'Mais pedido', tone: 'hot' },  // tone: new (verde) | hot (terracota escuro) | sale; ou null
  img: 'assets/produtos/pastel-carne.jpg',
  alt: 'Descrição da foto para leitores de tela'
}
```

- **Preço e desconto por quantidade**: `price` é sempre o valor de **1 unidade**, em centavos. Com `CONFIG.bulkMin = 5` e `CONFIG.bulkPct = 10`, qualquer item com 5 ou mais unidades na mesma linha da sacola passa a custar 10% menos por unidade (`Math.round(price * 0.9)`). Para mudar a regra, ajuste `bulkMin` e `bulkPct` no `CONFIG` e os textos "5 un", "10% off" e o array `QTY_OPTIONS` (hoje `[1, 3, 5]`, exibido nos chips de cada card).
- **Frete grátis**: ajuste `CONFIG.freeShippingFrom` (em centavos; hoje `19900` = R$ 199,00) e os textos "R$ 199" no HTML (topbar, vantagens, rodapé, passo a passo e aviso inicial da sacola).
- **Categorias**: para criar/renomear abas, edite `CATEGORIES` e os links `data-jump-cat` do rodapé usando o mesmo `id` no campo `cat`.
- **Fotos**: coloque os arquivos em `assets/produtos/` (proporção recomendada 4:5, ex.: 800×1000 px, JPEG) e atualize `img` e `alt`. A foto de destaque é `assets/hero.jpg` (1200×1500). Nos combos, a mesma foto pode ser repetida em vários itens — escreva no `alt` que é "foto ilustrativa do combo" ou troque por fotos montadas de cada combo.
- **Selos**: o selo de desconto percentual (`-X%`) aparece automaticamente quando há `oldPrice` maior que `price` e nenhum `badge`; se houver `badge`, ele tem prioridade.
- **Tamanho da lista**: hoje são 30 itens. Se adicionar ou remover produtos, as contagens das abas e o texto "30 itens" do `index.html` são atualizados pelo JavaScript — o número fixo no HTML só aparece antes do script rodar.

### 4. Cores e fontes

As cores são variáveis CSS no topo de `css/style.css`: `--accent` (dourado), `--accent-dark` (dourado escuro), `--terracota` e `--terracota-dark` (botões, selos e destaques), `--gold` (detalhes), `--cream` (fundo suave do hero), `--bg` (creme claro), `--ink` (café) e `--surface` (creme quase branco). As fontes são **Lora** (títulos, com itálico nos destaques) e **DM Sans** (texto), carregadas pelo Google Fonts no `<head>` — se quiser um site 100% sem serviços externos, baixe as fontes e troque o `<link>`.

## Rodar localmente

Basta abrir `index.html` no navegador. Para testar a atualização automática e o `fetch`, sirva por HTTP:

```powershell
# com Python
python -m http.server 8080
# ou com Node
npx serve .
```

Depois acesse `http://localhost:8080`. (A atualização automática não roda em `file://`.)

## Publicar no Netlify

**Opção A — arrastar e soltar (mais rápido):** entre em <https://app.netlify.com/drop>, arraste a pasta `modelo-salgados/` para a página e pronto. O `netlify.toml` já define `publish = "."` e os cabeçalhos de segurança/cache.

**Opção B — repositório Git:** suba o conteúdo desta pasta para um repositório. No Netlify, em *Add new site → Import an existing project*, escolha o repositório e deixe *Base directory* vazio, *Build command* vazio e *Publish directory* como `.`. O `netlify.toml` cuida do resto.

**Opção C — CLI:** dentro da pasta, `npx netlify-cli deploy --prod --dir=.`.

Após publicar, troque o número de WhatsApp de exemplo pelo real e refaça o deploy. Sempre que o deploy mudar o HTML/JS, quem estiver com a página aberta verá a atualização em até 15 segundos (ou ao voltar para a aba), sem perder a sacola nem a posição de rolagem.

## Publicar no GitHub Pages (hospedagem gratuita)

O GitHub Pages publica sites estáticos de graça em contas gratuitas, desde que o repositório seja **público**. O `netlify.toml` é ignorado (não há cabeçalhos personalizados nem redirects), mas o site funciona normalmente — incluindo a atualização automática.

1. Crie um repositório público (ex.: `aurora-salgados`) na sua conta do GitHub.
2. Envie **o conteúdo desta pasta** para a branch `main`:

   ```powershell
   cd modelo-salgados
   git init -b main
   git add .
   git commit -m "Publica o modelo Aurora Salgados"
   git remote add origin https://github.com/<usuario>/aurora-salgados.git
   git push -u origin main
   ```

3. No repositório, abra **Settings → Pages**, em *Build and deployment* escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`. Salve.
4. Em poucos minutos o site fica em `https://<usuario>.github.io/aurora-salgados/`. A cada `git push` na `main` o Pages republica sozinho.
5. Como o site fica em um subcaminho (`/aurora-salgados/`), use **sempre caminhos relativos** (como os que já estão no projeto: `css/style.css`, `js/app.js`, `assets/...`) ao adicionar imagens ou páginas novas.

## Checklist antes de vender

- [ ] `CONFIG.whatsapp` com o número real
- [ ] Nome, textos, e-mail, horários e links revisados no `index.html`
- [ ] Produtos, preços por unidade, regra de desconto (`bulkMin`/`bulkPct`), frete grátis (`freeShippingFrom`) e fotos reais em `js/app.js` e `assets/produtos/`
- [ ] Textos de "5 unidades", "10% off" e "R$ 199" coerentes com o `CONFIG` (topbar, hero, vantagens, passos, rodapé e sacola)
- [ ] Remover a frase de "modelo de demonstração" do rodapé e os créditos das fotos de banco de imagens (se substituí-las pelas suas)
- [ ] Testar no celular: filtro, busca, chips de quantidade, sacola com desconto, frete grátis e o link do WhatsApp
- [ ] Conferir as regras locais de vigilância sanitária e rotulagem dos seus produtos antes de vender

## Créditos das fotografias

Todas as fotos deste modelo vêm do **Unsplash** e são usadas sob a [Unsplash License](https://unsplash.com/license) (uso gratuito, comercial ou não; atribuição não obrigatória, mas recomendada). Os arquivos locais são cópias redimensionadas das imagens originais — nenhum fotógrafo endossa este modelo.

**Sobre a autoria:** ao montar este modelo, as páginas de foto do Unsplash bloquearam o acesso automatizado (HTTP 401/403), então **os nomes dos fotógrafos não puderam ser recuperados**. Na coluna "Página no Unsplash", quando a página específica da foto foi identificada, o link leva até ela (onde a autoria aparece); nos demais casos, o link leva à página de busca/origem de onde a imagem foi selecionada. A coluna "Arquivo original" aponta para a imagem no CDN do Unsplash (`images.unsplash.com`). Ao trocar pelas suas próprias fotos, remova o bloco `<details class="credits">` do rodapé.

| Arquivo local | Arquivo original (images.unsplash.com) | Página no Unsplash |
| --- | --- | --- |
| `hero.jpg` (destaque; também no Combo Degustação) | [`photo-1772457677641-394bbc0c20f6`](https://images.unsplash.com/photo-1772457677641-394bbc0c20f6) | [página da foto](https://unsplash.com/photos/a-black-plate-filled-with-assorted-fried-snacks-and-dates-s1oeDawprxI) |
| `produtos/pastel-carne.jpg` (também no Combo Quentinhos) | [`photo-1767065625953-e45e73416f37`](https://images.unsplash.com/photo-1767065625953-e45e73416f37) | [página da foto](https://unsplash.com/photos/empanadas-with-french-fries-and-coleslaw-on-table-WZZoAVAahT0) |
| `produtos/pastel-frango.jpg` (também no Combo Pastel + Suco) | [`photo-1769254870299-338bfd99aabd`](https://images.unsplash.com/photo-1769254870299-338bfd99aabd) | [página da foto](https://unsplash.com/photos/golden-brown-empanadas-arranged-on-a-white-plate-7ntwSjz8HZE) |
| `produtos/coxinha.jpg` (também no Combo Coxinha + Refrigerante) | [`photo-1641848462432-22e177bf42d3`](https://images.unsplash.com/photo-1641848462432-22e177bf42d3) | [página da foto](https://unsplash.com/es/fotos/un-plato-negro-cubierto-con-comida-frita-encima-de-una-mesa-de-madera-5-ExAR5L2aM) |
| `produtos/risole-carne.jpg` | [`photo-1619926096619-5956ab4dfb1b`](https://images.unsplash.com/photo-1619926096619-5956ab4dfb1b) | [busca "empanadas"](https://unsplash.com/es/s/fotos/empanadas) |
| `produtos/esfiha-carne.jpg` (também no Combo Esfiha + Água) | [`photo-1545668855-b923f0176935`](https://images.unsplash.com/photo-1545668855-b923f0176935) | [busca "meat pie"](https://unsplash.com/s/photos/meat-pie) |
| `produtos/kibe-frito.jpg` | [`photo-1786174044931-d395bf77e58e`](https://images.unsplash.com/photo-1786174044931-d395bf77e58e) | [busca "kibbeh"](https://unsplash.com/es/s/fotos/kibbeh) |
| `produtos/kibe-assado.jpg` (também no Combo Assados) | [`photo-1666878506892-8559cb1efb26`](https://images.unsplash.com/photo-1666878506892-8559cb1efb26) | [página da foto](https://unsplash.com/photos/a-tray-of-baked-goods-MrBs6pffXw8) |
| `produtos/bolinho-de-queijo.jpg` | [`photo-1772795491387-fd6d7327a626`](https://images.unsplash.com/photo-1772795491387-fd6d7327a626) | [página da foto](https://unsplash.com/photos/fried-cheese-balls-with-a-side-salad-aGlUsmnSRds) |
| `produtos/enroladinho-salsicha.jpg` | [`photo-1743012492397-c6680eaa2c5d`](https://images.unsplash.com/photo-1743012492397-c6680eaa2c5d) | [busca "sausage roll"](https://unsplash.com/s/photos/sausage-roll) |
| `produtos/panna-cotta.jpg` | [`photo-1717677737586-99affb851595`](https://images.unsplash.com/photo-1717677737586-99affb851595) | [busca "fruit dessert"](https://unsplash.com/es/s/fotos/fruit-dessert) |
| `produtos/pao-de-queijo.jpg` | [`photo-1710793231486-e83b6a5da35c`](https://images.unsplash.com/photo-1710793231486-e83b6a5da35c) | [busca "pão de queijo"](https://unsplash.com/pt-br/s/fotografias/p%C3%A3o-de-queijo) |
| `produtos/sonho-brigadeiro.jpg` (também no Combo Doce) | [`photo-1551106652-a5bcf4b29ab6`](https://images.unsplash.com/photo-1551106652-a5bcf4b29ab6) | [busca "doce"](https://unsplash.com/pt-br/s/fotografias/doce) |
| `produtos/tortinha-frutas-vermelhas.jpg` | [`photo-1561339367-f1b5744acb72`](https://images.unsplash.com/photo-1561339367-f1b5744acb72) | [página da foto](https://unsplash.com/photos/berry-pies-Nwb9LRfG0zQ) |
| `produtos/pastel-de-banana.jpg` | [`photo-1710143608680-6ed21d27fd82`](https://images.unsplash.com/photo-1710143608680-6ed21d27fd82) | [busca "banana-da-terra frita"](https://unsplash.com/pt-br/s/fotografias/banana-da-terra-frita) |
| `produtos/pastel-floresta.jpg` | [`photo-1664815535143-764e91d2182c`](https://images.unsplash.com/photo-1664815535143-764e91d2182c) | [página da foto](https://unsplash.com/photos/a-display-of-pastries-mA0w6PZEsYw) |
| `produtos/bolo-red-velvet.jpg` (também no Combo Bolo + Café) | [`photo-1590563214626-c7ed81ca45ea`](https://images.unsplash.com/photo-1590563214626-c7ed81ca45ea) | [busca "pastel de frutos rojos"](https://unsplash.com/es/s/fotos/pastel-de-frutos-rojos) |
| `produtos/refrigerante-lata.jpg` (também no Combo Kibe + Refrigerante) | [`photo-1654781639392-af182d6e4417`](https://images.unsplash.com/photo-1654781639392-af182d6e4417) | [busca "latas de refrigerante"](https://unsplash.com/pt-br/s/fotografias/latas-de-refrigerante) |
| `produtos/suco-laranja.jpg` | [`photo-1641659735894-45046caad624`](https://images.unsplash.com/photo-1641659735894-45046caad624) | [busca "suco de laranja"](https://unsplash.com/pt-br/s/fotografias/suco-de-laranja) |
| `produtos/agua-gas.jpg` | [`photo-1553564552-02656d6a2390`](https://images.unsplash.com/photo-1553564552-02656d6a2390) | [busca "copo de água"](https://unsplash.com/pt-br/s/fotografias/copo-de-%C3%A1gua) |
| `produtos/cafe-quente.jpg` (também no Combo Lanche da Tarde) | [`photo-1641315317400-46cb6218abf7`](https://images.unsplash.com/photo-1641315317400-46cb6218abf7) | [página da foto](https://unsplash.com/pt-br/fotografias/uma-xicara-de-cafe-fumegante-em-uma-mesa-RfKThOxhuqs) |

> Dica: ao trocar pelas fotos dos seus próprios produtos, remova também o bloco `<details class="credits">` do rodapé do `index.html`.
